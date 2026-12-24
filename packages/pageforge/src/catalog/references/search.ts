import { type DesignReference, designReferences } from "./design-references";

// Subject tags say what the site is about, so they count most. Mood and use tags break ties.
const weights = { goodUses: 2, mood: 1, subject: 3 } as const;
const minimum = 3;
const maximum = 5;

function words(value: string) {
  return (
    value
      .normalize("NFC")
      .toLocaleLowerCase("tr")
      .match(/[\p{L}\p{N}]+/gu) ?? []
  );
}

// Turkish adds suffixes, so a word of four or more letters matches by its opening letters.
function wordMatches(briefWord: string, tagWord: string) {
  if (briefWord === tagWord) return true;
  return tagWord.length >= 4 && briefWord.startsWith(tagWord);
}

function tagScore(tags: readonly string[], briefWords: string[]) {
  return tags.reduce((sum, tag) => {
    const tagWords = words(tag);
    const matched =
      tagWords.length > 0 &&
      tagWords.every((tagWord) => briefWords.some((word) => wordMatches(word, tagWord)));
    return matched ? sum + 1 : sum;
  }, 0);
}

function score(reference: DesignReference, briefWords: string[]) {
  return (
    tagScore(reference.subject, briefWords) * weights.subject +
    tagScore(reference.goodUses, briefWords) * weights.goodUses +
    tagScore(reference.mood, briefWords) * weights.mood
  );
}

// Returns three to five references for a brief. Ties keep the catalog order, so the result is stable.
// When fewer than three tags match, the first catalog entries fill the gap.
export function findDesignReferences(brief: string, references = designReferences) {
  const briefWords = words(brief);
  const ranked = references
    .map((reference, index) => ({ index, reference, score: score(reference, briefWords) }))
    .sort((a, b) => b.score - a.score || a.index - b.index);
  const matched = ranked.filter(({ score }) => score > 0);
  const chosen = matched.slice(0, maximum);
  if (chosen.length < minimum) {
    for (const entry of ranked) {
      if (chosen.length >= minimum) break;
      if (!chosen.includes(entry)) chosen.push(entry);
    }
  }
  return chosen.map(({ reference }) => reference);
}
