const separators =
  /[\s\p{Dash_Punctuation}\p{Connector_Punctuation},;:!?/\\|&()[\]{}<>"“”‘’'、。；：！？（）【】《》〈〉「」『』·‧]+/gu;
const scriptBoundary =
  /([\p{Script=Han}])(?=[\p{Script=Latin}\p{N}])|([\p{Script=Latin}\p{N}])(?=\p{Script=Han})/gu;
const letterOrNumber = /[\p{L}\p{N}]/u;
const han = /\p{Script=Han}/u;
const latinWordCharacter = /[\p{Script=Latin}\p{N}]/u;
const abbreviation = /^[a-z]{1,2}$/;

export const normalizeSearch = (value: string) =>
  value.normalize("NFKC").toLowerCase().replaceAll("♯", "#");

// The gallery and both global indexes must agree on a game's engine. An
// audit mentioning a dependency it checked for is not an engine declaration.
export const gameEngineOptions = {
  threejs: {
    label: "Three.js",
    pattern: /\b(?:three[. ]?js|react three fiber|r3f)\b/i,
  },
  godot: { label: "Godot", pattern: /\bgodot\b/i },
  unity: { label: "Unity", pattern: /\bunity\b/i },
  unreal: { label: "Unreal Engine", pattern: /\b(?:unreal|ue[45])\b/i },
  cocos: { label: "Cocos Creator", pattern: /\bcocos(?: creator)?\b/i },
  canvas: { label: "Canvas", pattern: /\bcanvas\b/i },
  phaser: { label: "Phaser", pattern: /\bphaser\b/i },
  bevy: { label: "Bevy", pattern: /\bbevy\b/i },
} as const;

export function gameEngineQuery(phrase: string) {
  if (!phrase) return;
  return Object.entries(gameEngineOptions).find(
    ([id, { label }]) => id === phrase || normalizeSearch(label) === phrase,
  )?.[1];
}

function tokenize(normalized: string) {
  return normalized
    .replace(scriptBoundary, "$1$2 ")
    .replace(/([\p{L}\p{N}])\+(?=[\p{L}\p{N}])/gu, "$1 ")
    .replace(/([\p{L}\p{N}])\.(?![\p{L}\p{N}])/gu, "$1 ")
    .split(separators)
    .filter((token) => letterOrNumber.test(token));
}

export function parseSearchQuery(value: string) {
  const normalized = normalizeSearch(value).trim();
  const words = tokenize(normalized);
  return {
    empty: !normalized,
    tokens: [...new Set(words)],
    phrase: words.join(" "),
    compact: words.join(""),
  };
}

type SearchQuery = ReturnType<typeof parseSearchQuery>;
export const searchTokens = (query: string) => parseSearchQuery(query).tokens;

export function matchesSearch(text: string, value: string | SearchQuery) {
  const query = typeof value === "string" ? parseSearchQuery(value) : value;
  if (!query.tokens.length) return query.empty;
  const normalized = normalizeSearch(text);
  return query.tokens.every((token) => normalized.includes(token));
}

export interface SearchDocument {
  key: string;
  kind: string;
  title: string;
  url: string;
  description?: string;
  alternateDescription?: string;
  aliases?: string[];
  gameEngine?: string;
  text?: string;
  alternateText?: string;
  alternateTitle?: string;
}
export interface SearchIndex {
  version: 2;
  documents: SearchDocument[];
}

function prepareTitle(value: string) {
  const normalized = normalizeSearch(value);
  const words = tokenize(normalized);
  return {
    phrase: words.join(" "),
    compact: words.join(""),
    // A product can appear after a qualifier, as in "Unreal Engine · Gauntlet".
    qualifiedNames: normalized
      .split(/[·:|–—]/u)
      .slice(1)
      .map((part) => tokenize(part).join(" ")),
  };
}

type SearchTitle = ReturnType<typeof prepareTitle>;

export function includesSearchWord(
  text: string,
  word: string,
  allowPrefix = false,
) {
  if (han.test(word)) return text.includes(word);
  for (
    let start = text.indexOf(word);
    start >= 0;
    start = text.indexOf(word, start + 1)
  ) {
    const before = text[start - 1] || "";
    const after = text[start + word.length] || "";
    if (
      !latinWordCharacter.test(before) &&
      (allowPrefix || !latinWordCharacter.test(after))
    )
      return true;
  }
  return false;
}

function titleScore(title: SearchTitle, query: SearchQuery) {
  if (!query.tokens.length) return 0;
  if (title.phrase === query.phrase) return 100;
  if (title.compact === query.compact) return 95;
  if (title.qualifiedNames.includes(query.phrase)) return 90;
  if (
    title.phrase.startsWith(query.phrase + " ") ||
    (han.test(query.phrase) && title.phrase.startsWith(query.phrase))
  )
    return 85;
  if (includesSearchWord(title.phrase, query.phrase)) return 80;
  if (query.tokens.every((token) => includesSearchWord(title.phrase, token)))
    return 70;
  if (
    query.tokens.some(
      (token) =>
        abbreviation.test(token) && !includesSearchWord(title.phrase, token),
    )
  )
    return 0;
  if (title.phrase.startsWith(query.phrase)) return 60;
  if (title.phrase.includes(query.phrase)) return 55;
  if (query.tokens.every((token) => title.phrase.includes(token))) return 50;
  return 0;
}

export function searchTitleScore(title: string, query: SearchQuery) {
  return titleScore(prepareTitle(title), query);
}

// The same immutable records are reused across queries and result scopes.
const prepared = new WeakMap<
  SearchDocument,
  {
    title: SearchTitle;
    alternate?: SearchTitle;
    aliases: SearchQuery[];
    description: string;
    otherDescription: string;
    text?: string;
    otherText?: string;
  }
>();

function getPreparedDocument(document: SearchDocument) {
  const cached = prepared.get(document);
  if (cached) return cached;
  const entry = {
    title: prepareTitle(document.title),
    alternate: document.alternateTitle
      ? prepareTitle(document.alternateTitle)
      : undefined,
    aliases: (document.aliases ?? []).map(parseSearchQuery),
    description: normalizeSearch(document.description ?? ""),
    otherDescription: normalizeSearch(document.alternateDescription ?? ""),
    text: document.text && normalizeSearch(document.text),
    otherText:
      document.alternateText && normalizeSearch(document.alternateText),
  };
  prepared.set(document, entry);
  return entry;
}

function matchesTerms(text: string, query: SearchQuery) {
  return query.tokens.every((token) => includesSearchWord(text, token));
}

function summaryScore(text: string, query: SearchQuery) {
  if (!text) return 0;
  if (includesSearchWord(text, query.phrase)) return 112;
  return matchesTerms(text, query) ? 92 : 0;
}

type SearchPassage = { score: number; excerpt: string };

function strongerPassage(candidate: SearchPassage, incumbent?: SearchPassage) {
  return (
    !incumbent ||
    candidate.score > incumbent.score ||
    (candidate.score === incumbent.score &&
      candidate.excerpt.length < incumbent.excerpt.length)
  );
}

function bestPassage(text: string, normalizedText: string, query: SearchQuery) {
  if (!query.tokens.every((token) => normalizedText.includes(token))) return;
  let best: SearchPassage | undefined;
  for (const line of text.split("\n")) {
    const excerpt = line.replace(/https?:\/\/\S+/gi, "").trim();
    if (!excerpt) continue;
    const normalized = normalizeSearch(excerpt);
    if (!matchesTerms(normalized, query)) continue;
    const score = includesSearchWord(normalized, query.phrase) ? 24 : 12;
    const candidate = { score, excerpt };
    if (strongerPassage(candidate, best)) best = candidate;
  }
  return best;
}

export interface SearchMatch {
  document: SearchDocument;
  score: number;
  textMatch?: boolean;
  excerpt?: string;
}

export function rankSearchMatches(
  documents: readonly SearchDocument[],
  value: string,
  { includeText = false } = {},
) {
  const query = parseSearchQuery(value);
  if (!query.tokens.length) return [];
  const mixedLanguage =
    query.tokens.some((token) => han.test(token)) &&
    query.tokens.some((token) => latinWordCharacter.test(token));
  const ranked: (SearchMatch & { titleLength: number })[] = [];
  const engine = gameEngineQuery(query.phrase);
  for (const document of documents) {
    let engineScore = 0;
    if (engine && document.gameEngine !== undefined) {
      if (!engine.pattern.test(document.gameEngine)) continue;
      engineScore = 60;
    }
    const {
      title,
      alternate,
      aliases,
      description,
      otherDescription,
      text,
      otherText,
    } = getPreparedDocument(document);
    const primaryScore = titleScore(title, query) * 2;
    const alternateScore = alternate ? titleScore(alternate, query) * 2 - 1 : 0;
    const aliasScore = aliases.some(({ phrase }) => phrase === query.phrase)
      ? 186
      : aliases.some(({ compact }) => compact === query.compact)
        ? 184
        : 0;
    let score = Math.max(primaryScore, alternateScore, aliasScore, engineScore);
    let textMatch = false;
    let excerpt: string | undefined;
    if (score < 112) {
      score = Math.max(
        score,
        summaryScore(description, query),
        summaryScore(otherDescription, query),
      );
      if (
        !score &&
        mixedLanguage &&
        description &&
        otherDescription &&
        matchesTerms(`${description} ${otherDescription}`, query)
      )
        score = 88;
    }
    if (!score && includeText) {
      let passage: SearchPassage | undefined;
      if (text && document.text)
        passage = bestPassage(document.text, text, query);
      if (!passage && otherText && document.alternateText)
        passage = bestPassage(document.alternateText, otherText, query);
      if (passage) {
        score = passage.score;
        excerpt = passage.excerpt;
      } else if (
        mixedLanguage &&
        text &&
        otherText &&
        query.tokens.every(
          (token) =>
            includesSearchWord(text, token) ||
            includesSearchWord(otherText, token),
        )
      ) {
        score = 8;
      }
      textMatch = score > 0;
    }
    if (!score) continue;
    ranked.push({
      document,
      score,
      textMatch,
      excerpt,
      titleLength:
        (alternateScore > primaryScore ? alternate : title)?.phrase.length ?? 0,
    });
  }
  return ranked.sort(
    (a, b) =>
      b.score - a.score ||
      a.titleLength - b.titleLength ||
      a.document.title.localeCompare(b.document.title),
  );
}

export function rankDocuments(
  documents: readonly SearchDocument[],
  value: string,
) {
  return rankSearchMatches(documents, value, { includeText: true }).map(
    ({ document }) => document,
  );
}
