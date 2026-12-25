import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("require-ui-skill.sh", import.meta.url));
const temp = mkdtempSync(join(tmpdir(), "require-ui-skill-"));
const root = "/work/mystudio";
const button = "public-packages/ui/src/components/button/Button.tsx";
const page = "apps/devstudio/src/app/studio/sites/new/page.tsx";
let sessions = 0;

after(() => rmSync(temp, { force: true, recursive: true }));

/** Starts a session and returns a function that gives the hook's reason, or "" when it allows the call. */
function session() {
  sessions += 1;
  const id = `session-${sessions}`;
  return (tool_name, tool_input, extra = {}) => {
    const result = spawnSync("/bin/sh", [script], {
      encoding: "utf8",
      env: { ...process.env, CLAUDE_PROJECT_DIR: root, TMPDIR: temp },
      input: JSON.stringify({
        cwd: root,
        hook_event_name: "PreToolUse",
        session_id: id,
        tool_input,
        tool_name,
        ...extra,
      }),
    });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, "");
    if (!result.stdout) return "";
    const output = JSON.parse(result.stdout).hookSpecificOutput;
    assert.equal(output.permissionDecision, "deny");
    return output.permissionDecisionReason;
  };
}

const edit = (path) => ["Edit", { file_path: `${root}/${path}` }];
const bash = (command) => ["Bash", { command }];
const skill = (name) => ["Skill", { skill: name }];

describe("require-ui-skill", () => {
  test("blocks a UI edit until a UI skill is open", () => {
    const call = session();
    assert.match(call(...edit(button)), /repo-ui/);
    assert.match(call(...edit(button)), /repo-ui/);
    assert.equal(call(...skill("repo-ui")), "");
    assert.equal(call(...edit(button)), "");
  });

  for (const name of ["using-mystudio-ui", "design-implementation"]) {
    test(`accepts ${name} for a UI edit`, () => {
      const call = session();
      call(...skill(name));
      assert.equal(call(...edit(button)), "");
    });
  }

  test("does not accept an unrelated skill", () => {
    const call = session();
    call(...skill("repo-pr"));
    assert.match(call(...edit(button)), /repo-ui/);
  });

  test("a page needs developing-page", () => {
    const call = session();
    call(...skill("repo-ui"));
    assert.match(call(...edit(page)), /developing-page/);
    call(...skill("developing-page"));
    assert.equal(call(...edit(page)), "");
  });

  test("reading SKILL.md opens the skill", () => {
    for (const read of [
      ["Read", { file_path: `${root}/.agents/skills/repo-ui/SKILL.md` }],
      bash("cat .claude/skills/repo-ui/SKILL.md"),
      bash("sed -n 1,80p .agents/skills/repo-ui/SKILL.md"),
    ]) {
      const call = session();
      assert.equal(call(...read), "");
      assert.equal(call(...edit(button)), "");
    }
  });

  test("listing or searching skills does not open one", () => {
    const call = session();
    call(...bash("ls .agents/skills/repo-ui/SKILL.md"));
    call(...bash("rg -n --glob SKILL.md button .agents/skills"));
    assert.match(call(...edit(button)), /repo-ui/);
  });

  for (const [name, command] of [
    ["a heredoc", `cat > ${button} <<'EOF'\nexport const a = 1;\nEOF`],
    ["an absolute path", `cat > ${root}/${button} <<'EOF'\nEOF`],
    ["tee", `echo a | tee -a ${button}`],
    ["sed -i", `sed -i '' 's/a/b/' ${button}`],
    ["perl -i", `perl -0pi -e 's/a/b/' ${button}`],
    ["cd first", "cd public-packages/ui/src/styles && printf a >> theme.css"],
    ["python", `python3 - <<'EOF'\np='${button}'\ns=open(p).read()\nopen(p,'w').write(s)\nEOF`],
    ["node", `node -e "require('fs').writeFileSync('${button}', '')"`],
    [
      "a second cd later",
      `cd ${root}/public-packages/ui/src/layout\ncat > Page.tsx <<'EOF'\nEOF\ncd ../../../.. && pnpm lint`,
    ],
    [
      "python before a later cd",
      `cd ${root}/public-packages/ui/src && python3 -c 'p="button/styles.ts"; s=open(p).read(); open(p,"w").write(s)'; cd ../../.. && pnpm lint`,
    ],
    [
      "a base folder in python",
      `python3 - <<'EOF'\nD='public-packages/ui/src/'\np=D+'button/Button.tsx'\ns=open(p).read()\nopen(p,'w').write(s)\nEOF`,
    ],
    [
      "a component and a doc in python",
      `python3 - <<'EOF'\np='${button}'\nd='docs/a.md'\nfor f in (p, d):\n    s=open(f).read()\n    open(f,'w').write(s)\nEOF`,
    ],
  ]) {
    test(`blocks a shell edit with ${name}`, () => {
      const call = session();
      assert.match(call(...bash(command)), /repo-ui/);
      call(...skill("repo-ui"));
      assert.equal(call(...bash(command)), "");
    });
  }

  test("reading the skill and editing in one command is still blocked", () => {
    const call = session();
    const command = `cat .agents/skills/repo-ui/SKILL.md; sed -i '' 's/a/b/' ${button}`;
    assert.match(call(...bash(command)), /repo-ui/);
    assert.match(call(...edit(button)), /repo-ui/);
  });

  test("leaves other files and commands alone", () => {
    const call = session();
    for (const args of [
      edit("public-packages/ui/src/components/button/Button.test.tsx"),
      edit("public-packages/ui/src/components/button/Button.stories.tsx"),
      edit("packages/pageforge/src/model/document.ts"),
      edit("docs/conventions.md"),
      ["Read", { file_path: `${root}/${button}` }],
      bash(`cat ${button}`),
      bash(`rg "=> <Button" ${button}`),
      bash(`git diff ${button} > /tmp/button.diff`),
      bash(`git mv ${button} public-packages/ui/src/components/button/Other.tsx`),
      bash(`sed -i '' 's/a/b/' docs/conventions.md && cat ${button}`),
      bash("cat > /tmp/other/page.tsx <<'EOF'\nEOF"),
      bash(
        `cd public-packages/ui/src && python3 -c 'e=(".ts",".tsx"); open("/tmp/list","w").write(str(e))'`,
      ),
      bash("cd public-packages/ui/src && ls; cd ../../../docs && printf a > notes.css"),
      bash(
        `python3 - <<'EOF'\np='docs/a.md'\ns=open(p).read().replace('x','[Button](${button})')\nopen(p,'w').write(s)\nEOF\ncat ${button}`,
      ),
    ]) {
      assert.equal(call(...args), "", JSON.stringify(args));
    }
  });

  test("leaves a script that rewrites links in docs alone", () => {
    const script = [
      'A = "apps/devstudio/src/"',
      'pairs = [(A + "components/layout/Old.tsx", A + "providers/page/New.tsx")]',
      'doc = "docs/a.md"',
      "text = open(doc).read()",
      "for old, new in pairs:",
      "    text = text.replace(old, new)",
      'open(doc, "w").write(text)',
    ].join("\n");
    const command = `python3 - <<'EOF'\n${script}\nEOF`;
    assert.equal(session()(...bash(command)), "");
  });

  test("a subagent opens the skill for itself", () => {
    const call = session();
    call(...skill("repo-ui"));
    const agent = { agent_id: "agent-1" };
    assert.match(call(...edit(button), agent), /repo-ui/);
    call(...skill("repo-ui"), agent);
    assert.equal(call(...edit(button), agent), "");
  });
});
