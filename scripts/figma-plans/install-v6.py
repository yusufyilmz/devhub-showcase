#!/usr/bin/env python3
"""Conservative installer for the MyDevStudio v6 planning bundle (stdlib only).

Dry run by default. Replace known snapshots or exact unchanged checkbox rows;
never overwrite other local edits. No Git writes or network access.
"""
import argparse
import collections
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import shutil
import tempfile

BUNDLE = Path(__file__).resolve().parents[2]
MANIFEST = 'BUNDLE-MANIFEST.json'
BASELINE = 'references/figma-next/v6-baseline.json'
CHECK = re.compile(rb'(?m)^([ \t]*[-*] \[)[xX](\])')
ROW = re.compile(r'^([ \t]*[-*] \[)([ xX])(\].*)$')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def normalized(data):
    return CHECK.sub(rb'\1 \2', data)


def row_key(match):
    return match.group(1) + ' ' + match.group(3)


def merge_checkbox_changes(local, incoming, prior):
    """Return merged bytes only when all local status changes map unambiguously.

    If a task was reworded, moved to an indistinguishable duplicate, or edited in
    any way beyond status, require manual review rather than silently accepting it.
    """
    if not prior.get('normalizedCheckboxSha256') or digest(normalized(local)) != prior['normalizedCheckboxSha256']:
        return None
    old_rows = prior['checkboxRows']
    local_rows = [m for line in local.decode('utf-8').splitlines() if (m := ROW.match(line))]
    if len(old_rows) != len(local_rows):
        return None
    if any(row_key(m) != old['row'] for old, m in zip(old_rows, local_rows)):
        return None
    changes = [(old['row'], m.group(2)) for old, m in zip(old_rows, local_rows)
               if old['checked'] != (m.group(2).lower() == 'x')]
    if not changes:
        return incoming
    lines = incoming.decode('utf-8').splitlines(keepends=True)
    indexed = collections.defaultdict(list)
    for i, line in enumerate(lines):
        m = ROW.match(line.rstrip('\r\n'))
        if m:
            indexed[row_key(m)].append((i, m))
    old_count = collections.Counter(old['row'] for old in old_rows)
    for key, status in changes:
        if old_count[key] != 1 or len(indexed[key]) != 1:
            return None
        i, m = indexed[key][0]
        end = lines[i][len(lines[i].rstrip('\r\n')):]
        lines[i] = m.group(1) + status + m.group(3) + end
    return ''.join(lines).encode('utf-8')


def target_path(repo, name):
    path = PurePosixPath(name)
    if path.is_absolute() or '..' in path.parts or not path.parts:
        raise ValueError(f'Unsafe manifest path: {name}')
    if any(part in ('.git', '.env') for part in path.parts):
        raise ValueError(f'Forbidden manifest path: {name}')
    dst = repo.joinpath(*path.parts)
    for p in (dst, *dst.parents):
        if p == repo:
            break
        if p.is_symlink():
            raise ValueError(f'Symlink destination: {name}')
    return dst


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', required=True, type=Path)
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    repo = args.repo.resolve()
    if repo == BUNDLE or BUNDLE in repo.parents or not (repo / 'AGENTS.md').is_file():
        parser.error('Choose the existing repository root containing AGENTS.md, not the extracted bundle.')
    manifest = json.loads((BUNDLE / MANIFEST).read_text())
    baseline = json.loads((BUNDLE / BASELINE).read_text())['baseline']
    if manifest.get('version') != 6:
        parser.error('Wrong bundle version')
    entries = manifest['files']
    # Verify everything before writing anything.
    for name, sha in entries.items():
        if digest((BUNDLE / name).read_bytes()) != sha:
            parser.error(f'Bundle checksum mismatch: {name}')
    backup = None
    counts = collections.Counter()

    def save_backup(category, name, data):
        nonlocal backup
        if backup is None:
            backup = Path(tempfile.mkdtemp(prefix='mydevstudio-figma-v6-backup-'))
        dst = backup / category / name
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(data)

    for name in sorted(entries):
        # The nested standalone upload and package baseline/validation metadata are
        # distribution artifacts. They remain in the extracted ZIP; not repo files.
        if name in ('skill.zip', BASELINE):
            counts['package-only'] += 1
            continue
        incoming = (BUNDLE / name).read_bytes()
        prior = baseline.get(name, {})
        try:
            dst = target_path(repo, name)
            if dst.exists() and not dst.is_file():
                raise ValueError(f'Not a regular file: {name}')
            local = dst.read_bytes() if dst.exists() else None
        except (OSError, ValueError) as err:
            counts['conflict'] += 1
            print(f'CONFLICT {name}: {err}')
            if args.apply:
                save_backup('incoming', name, incoming)
            continue
        if local is None:
            mode, new = 'add', incoming
        elif local == incoming:
            mode, new = 'unchanged', local
        elif digest(local) == prior.get('sha256'):
            mode, new = 'update', incoming
        elif name.startswith('.agents/plans/') and name.endswith('.md'):
            if normalized(local) == normalized(incoming):
                mode, new = 'preserve-v6-progress', local
            else:
                merged = merge_checkbox_changes(local, incoming, prior)
                mode, new = ('merge-checkboxes', merged) if merged is not None else ('conflict', None)
        else:
            mode, new = 'conflict', None
        counts[mode] += 1
        if mode not in ('unchanged', 'preserve-v6-progress'):
            print(f'{mode.upper()} {name}')
        if not args.apply:
            continue
        if mode == 'conflict':
            save_backup('incoming', name, incoming)
            if local is not None:
                save_backup('local', name, local)
        elif new != local:
            if local is not None:
                save_backup('replaced', name, local)
            dst.parent.mkdir(parents=True, exist_ok=True)
            dst.write_bytes(new)
            shutil.copymode(BUNDLE / name, dst)
    print(('APPLIED' if args.apply else 'DRY RUN') + ': ' + ', '.join(f'{key}={value}' for key, value in sorted(counts.items())))
    if backup is not None:
        print(f'Backup and incoming conflict candidates: {backup}')
    if counts['conflict']:
        print('Resolve conflicts before starting agents. Local versions were preserved.')
        return 2
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
