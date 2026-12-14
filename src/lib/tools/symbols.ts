import type {
  SymbolCategory,
  SymbolCategoryFilter,
  SymbolItem,
} from "@/types/tools";

export const SYMBOL_CATEGORIES: SymbolCategory[] = [
  "Aesthetic symbols",
  "Stars and sparkles",
  "Hearts",
  "Arrows",
  "Decorative separators",
  "Mathematical symbols",
  "Music symbols",
  "Kaomoji",
  "Emoticons",
];

export const SYMBOL_LIBRARY: SymbolItem[] = [
  // Aesthetic symbols
  { id: "aes-diamond-inlaid", symbol: "◈", name: "Inlaid Diamond", category: "Aesthetic symbols", keywords: ["diamond", "geometric", "badge"] },
  { id: "aes-lozenge", symbol: "◊", name: "Open Lozenge", category: "Aesthetic symbols", keywords: ["diamond", "minimal", "outline"] },
  { id: "aes-crescent", symbol: "☾", name: "Crescent Moon", category: "Aesthetic symbols", keywords: ["moon", "night", "lunar"] },
  { id: "aes-sun-rays", symbol: "☼", name: "Sun with Rays", category: "Aesthetic symbols", keywords: ["sun", "day", "light"] },
  { id: "aes-floral-heart", symbol: "❦", name: "Aldus Leaf", category: "Aesthetic symbols", keywords: ["fleuron", "editorial", "book"] },
  { id: "aes-rotated-leaf", symbol: "❧", name: "Rotated Fleuron", category: "Aesthetic symbols", keywords: ["fleuron", "print", "ornament"] },
  { id: "aes-section", symbol: "§", name: "Section Mark", category: "Aesthetic symbols", keywords: ["editorial", "legal", "typography"] },
  { id: "aes-pilcrow", symbol: "¶", name: "Pilcrow", category: "Aesthetic symbols", keywords: ["paragraph", "editorial", "print"] },
  { id: "aes-reference", symbol: "※", name: "Reference Mark", category: "Aesthetic symbols", keywords: ["kome", "note", "editorial"] },
  { id: "aes-infinity", symbol: "∞", name: "Infinity Loop", category: "Aesthetic symbols", keywords: ["loop", "eternity", "minimal"] },

  // Stars and sparkles
  { id: "star-four-solid", symbol: "✦", name: "Four-Point Solid Star", category: "Stars and sparkles", keywords: ["sparkle", "star", "editorial"] },
  { id: "star-four-open", symbol: "✧", name: "Four-Point Open Star", category: "Stars and sparkles", keywords: ["sparkle", "star", "outline"] },
  { id: "star-sparkles", symbol: "✨", name: "Sparkles", category: "Stars and sparkles", keywords: ["shine", "magic", "bright"] },
  { id: "star-black", symbol: "★", name: "Solid Five-Point Star", category: "Stars and sparkles", keywords: ["rating", "favorite", "star"] },
  { id: "star-white", symbol: "☆", name: "Outline Five-Point Star", category: "Stars and sparkles", keywords: ["outline", "favorite", "star"] },
  { id: "star-eight", symbol: "✴", name: "Eight-Point Pinwheel", category: "Stars and sparkles", keywords: ["burst", "asterisk", "star"] },
  { id: "star-six-petal", symbol: "✽", name: "Six-Petal Asterisk", category: "Stars and sparkles", keywords: ["flower", "spark", "ornament"] },
  { id: "star-snowflake", symbol: "❄", name: "Snowflake", category: "Stars and sparkles", keywords: ["winter", "crystal", "star"] },
  { id: "star-circled", symbol: "✪", name: "Circled Star", category: "Stars and sparkles", keywords: ["badge", "star", "emblem"] },
  { id: "star-dizzy", symbol: "💫", name: "Dizzy Star", category: "Stars and sparkles", keywords: ["orbit", "spark", "comet"] },

  // Hearts
  { id: "heart-suit-solid", symbol: "♥", name: "Classic Heart Suit", category: "Hearts", keywords: ["love", "suit", "editorial"] },
  { id: "heart-suit-open", symbol: "♡", name: "Outline Heart Suit", category: "Hearts", keywords: ["minimal", "outline", "love"] },
  { id: "heart-heavy", symbol: "❤", name: "Heavy Heart", category: "Hearts", keywords: ["love", "bold", "classic"] },
  { id: "heart-exclamation", symbol: "❣", name: "Heart Exclamation", category: "Hearts", keywords: ["ornament", "punctuation", "love"] },
  { id: "heart-sparkling", symbol: "💖", name: "Sparkling Heart", category: "Hearts", keywords: ["shine", "love", "emoji"] },
  { id: "heart-white-emoji", symbol: "🤍", name: "White Heart", category: "Hearts", keywords: ["minimal", "clean", "white"] },
  { id: "heart-brown-emoji", symbol: "🤎", name: "Warm Brown Heart", category: "Hearts", keywords: ["warm", "earth", "neutral"] },
  { id: "heart-black-emoji", symbol: "🖤", name: "Black Heart", category: "Hearts", keywords: ["dark", "mono", "minimal"] },

  // Arrows
  { id: "arr-right", symbol: "→", name: "Right Arrow", category: "Arrows", keywords: ["next", "link", "direction"] },
  { id: "arr-left", symbol: "←", name: "Left Arrow", category: "Arrows", keywords: ["back", "return", "direction"] },
  { id: "arr-up", symbol: "↑", name: "Up Arrow", category: "Arrows", keywords: ["top", "up", "direction"] },
  { id: "arr-down", symbol: "↓", name: "Down Arrow", category: "Arrows", keywords: ["below", "scroll", "direction"] },
  { id: "arr-ne", symbol: "↗", name: "North-East Arrow", category: "Arrows", keywords: ["external", "diagonal", "link"] },
  { id: "arr-sw", symbol: "↙", name: "South-West Arrow", category: "Arrows", keywords: ["diagonal", "return"] },
  { id: "arr-return", symbol: "↵", name: "Carriage Return", category: "Arrows", keywords: ["enter", "hook", "code"] },
  { id: "arr-double-right", symbol: "⇒", name: "Double Right Arrow", category: "Arrows", keywords: ["implies", "strong", "arrow"] },
  { id: "arr-swap", symbol: "⇄", name: "Swap Arrows", category: "Arrows", keywords: ["exchange", "compare", "toggle"] },
  { id: "arr-loop", symbol: "↻", name: "Clockwise Reload", category: "Arrows", keywords: ["refresh", "cycle", "repeat"] },

  // Decorative separators
  { id: "sep-em-dash", symbol: "—", name: "Em Dash", category: "Decorative separators", keywords: ["dash", "line", "editorial"] },
  { id: "sep-rule-thin", symbol: "───", name: "Light Horizontal Rule", category: "Decorative separators", keywords: ["divider", "line", "clean"] },
  { id: "sep-rule-ornate", symbol: "─ ✦ ─", name: "Star Divider", category: "Decorative separators", keywords: ["divider", "star", "bio"] },
  { id: "sep-interpunct", symbol: "·", name: "Interpunct", category: "Decorative separators", keywords: ["dot", "middle", "minimal"] },
  { id: "sep-bullet", symbol: "•", name: "Bullet Separator", category: "Decorative separators", keywords: ["dot", "list", "divider"] },
  { id: "sep-brackets-corner", symbol: "「 」", name: "Corner Brackets", category: "Decorative separators", keywords: ["frame", "quote", "japanese"] },
  { id: "sep-brackets-double", symbol: "『 』", name: "White Corner Brackets", category: "Decorative separators", keywords: ["frame", "title", "clean"] },
  { id: "sep-brackets-lenticular", symbol: "【 】", name: "Lenticular Brackets", category: "Decorative separators", keywords: ["bold", "frame", "header"] },
  { id: "sep-guillemets", symbol: "« »", name: "Editorial Guillemets", category: "Decorative separators", keywords: ["quotes", "french", "frame"] },
  { id: "sep-wave-divider", symbol: "〰", name: "Wavy Dash", category: "Decorative separators", keywords: ["wave", "divider", "soft"] },

  // Mathematical symbols
  { id: "math-plus-minus", symbol: "±", name: "Plus-Minus", category: "Mathematical symbols", keywords: ["tolerance", "math", "sign"] },
  { id: "math-approx", symbol: "≈", name: "Approximately Equal", category: "Mathematical symbols", keywords: ["approx", "tilde", "math"] },
  { id: "math-not-equal", symbol: "≠", name: "Not Equal", category: "Mathematical symbols", keywords: ["inequality", "logic", "math"] },
  { id: "math-multiply", symbol: "×", name: "Multiplication Sign", category: "Mathematical symbols", keywords: ["times", "dimension", "grid"] },
  { id: "math-divide", symbol: "÷", name: "Division Sign", category: "Mathematical symbols", keywords: ["obelus", "divide", "math"] },
  { id: "math-summation", symbol: "∑", name: "N-Ary Summation", category: "Mathematical symbols", keywords: ["sigma", "sum", "math"] },
  { id: "math-integral", symbol: "∫", name: "Integral", category: "Mathematical symbols", keywords: ["calculus", "integral", "math"] },
  { id: "math-sqrt", symbol: "√", name: "Square Root", category: "Mathematical symbols", keywords: ["radical", "root", "math"] },
  { id: "math-delta", symbol: "∆", name: "Increment Delta", category: "Mathematical symbols", keywords: ["change", "triangle", "math"] },
  { id: "math-therefore", symbol: "∴", name: "Therefore", category: "Mathematical symbols", keywords: ["logic", "proof", "dots"] },

  // Music symbols
  { id: "mus-eighth", symbol: "♪", name: "Eighth Note", category: "Music symbols", keywords: ["note", "melody", "audio"] },
  { id: "mus-beamed-eighth", symbol: "♫", name: "Beamed Eighth Notes", category: "Music symbols", keywords: ["song", "music", "notes"] },
  { id: "mus-beamed-sixteenth", symbol: "♬", name: "Beamed Sixteenth Notes", category: "Music symbols", keywords: ["rhythm", "music", "notes"] },
  { id: "mus-quarter", symbol: "♩", name: "Quarter Note", category: "Music symbols", keywords: ["beat", "tempo", "music"] },
  { id: "mus-flat", symbol: "♭", name: "Music Flat Sign", category: "Music symbols", keywords: ["pitch", "flat", "scale"] },
  { id: "mus-natural", symbol: "♮", name: "Music Natural Sign", category: "Music symbols", keywords: ["pitch", "natural", "scale"] },
  { id: "mus-sharp", symbol: "♯", name: "Music Sharp Sign", category: "Music symbols", keywords: ["pitch", "sharp", "scale"] },
  { id: "mus-treble", symbol: "𝄞", name: "Treble Clef", category: "Music symbols", keywords: ["g-clef", "score", "music"] },

  // Kaomoji
  { id: "kao-happy-smile", symbol: "( ˘ ³˘)♥", name: "Warm Kiss", category: "Kaomoji", keywords: ["cute", "affection", "face"] },
  { id: "kao-calm-content", symbol: "( ˙꒳​˙ )", name: "Quietly Curious", category: "Kaomoji", keywords: ["calm", "cute", "face"] },
  { id: "kao-shrug", symbol: "¯\\_(ツ)_/¯", name: "Classic Shrug", category: "Kaomoji", keywords: ["shrug", "whatever", "classic"] },
  { id: "kao-sparkle-joy", symbol: "(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧", name: "Sparkle Joy", category: "Kaomoji", keywords: ["excited", "sparkles", "happy"] },
  { id: "kao-tea-cozy", symbol: "(っ˘ڡ˘ς)", name: "Savoring", category: "Kaomoji", keywords: ["cozy", "food", "happy"] },
  { id: "kao-wave", symbol: "( ´ ▽ ` )ﾉ", name: "Friendly Wave", category: "Kaomoji", keywords: ["hello", "wave", "greet"] },
  { id: "kao-focus", symbol: "(ง •̀_•́)ง", name: "Determined Focus", category: "Kaomoji", keywords: ["motivated", "work", "fight"] },
  { id: "kao-music", symbol: "♪(´ε｀ )", name: "Whistling", category: "Kaomoji", keywords: ["music", "chill", "tune"] },
  { id: "kao-sleepy", symbol: "(ᴗ_ ᴗ。)", name: "Sleepy Calm", category: "Kaomoji", keywords: ["tired", "rest", "quiet"] },
  { id: "kao-bow", symbol: "m(_ _)m", name: "Polite Bow", category: "Kaomoji", keywords: ["thanks", "sorry", "respect"] },

  // Emoticons
  { id: "emo-smile", symbol: ":)", name: "Classic Smile", category: "Emoticons", keywords: ["happy", "ascii", "simple"] },
  { id: "emo-grin", symbol: ":D", name: "Big Grin", category: "Emoticons", keywords: ["joy", "ascii", "laugh"] },
  { id: "emo-wink", symbol: ";)", name: "Wink", category: "Emoticons", keywords: ["playful", "ascii", "wink"] },
  { id: "emo-neutral", symbol: ":-|", name: "Deadpan", category: "Emoticons", keywords: ["neutral", "ascii", "straight"] },
  { id: "emo-sad", symbol: ":(", name: "Frown", category: "Emoticons", keywords: ["sad", "ascii", "unhappy"] },
  { id: "emo-surprised", symbol: ":O", name: "Surprised", category: "Emoticons", keywords: ["wow", "ascii", "shock"] },
  { id: "emo-cat", symbol: ":3", name: "Cat Face", category: "Emoticons", keywords: ["cute", "ascii", "cat"] },
  { id: "emo-heart-text", symbol: "<3", name: "Text Heart", category: "Emoticons", keywords: ["love", "ascii", "classic"] },
  { id: "emo-glasses", symbol: "B)", name: "Sunglasses", category: "Emoticons", keywords: ["cool", "ascii", "shades"] },
  { id: "emo-tongue", symbol: ":P", name: "Playful Tongue", category: "Emoticons", keywords: ["silly", "ascii", "tease"] },
];

export function filterSymbols(
  symbols: SymbolItem[],
  query: string,
  category: SymbolCategoryFilter,
  favoriteIds: Set<string>,
  recentIds: string[]
): SymbolItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  let baseList = symbols;

  if (category === "Favorites") {
    baseList = symbols.filter((item) => favoriteIds.has(item.id));
  } else if (category === "Recent") {
    const byId = new Map(symbols.map((item) => [item.id, item]));
    baseList = recentIds
      .map((id) => byId.get(id))
      .filter((item): item is SymbolItem => item !== undefined);
  } else if (category !== "All") {
    baseList = symbols.filter((item) => item.category === category);
  }

  if (normalizedQuery.length === 0) {
    return baseList;
  }

  return baseList.filter((item) => {
    const haystack = [item.symbol, item.name, item.category, ...item.keywords]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function getSymbolCategoryCounts(
  symbols: SymbolItem[]
): Record<SymbolCategory, number> {
  const counts = Object.fromEntries(
    SYMBOL_CATEGORIES.map((category) => [category, 0])
  ) as Record<SymbolCategory, number>;

  for (const item of symbols) {
    counts[item.category] += 1;
  }

  return counts;
}
