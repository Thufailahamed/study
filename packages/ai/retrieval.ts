const stop = new Set(
  "about after also and are because between can could do difference does explain find for from give has have how in into is learn list main many much number of please should show some student tell that the their them there these this those through use used want was were what when where which who why will with would you your".split(" "),
);

const localStop = {
  en: new Set<string>(),
  si: new Set("යනු කුමක් කුමක්ද කොපමණ මොනවාද ගැන සඳහා සහ හෝ ඇති වේ කරන්න පහදන්න".split(" ")),
  ta: new Set("என்ன என்றால் என்பது எப்படி எத்தனை மற்றும் பற்றி உள்ள இதில் உள்ளது இருந்து கூறுக விளக்குக".split(" ")),
};

export function searchTerms(question: string, limit = 12, locale: keyof typeof localStop = "en") {
  return [...new Set((question.normalize("NFKC").toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [])
    .filter((term) => term.length >= 2 && !stop.has(term) && !localStop[locale].has(term)))].slice(0,limit);
}

export function wantsOutline(question: string) {
  return /\b(syllabus|periods?|curriculum|units?|grades?|term|competenc(?:y|ies)|lesson hours)\b/i.test(question)
    || /ඒකකය|නිපුණතා|විෂය නිර්දේශ|කාලච්ඡේද|වාරය|அலகு|தேர்ச்சி|பாடத்திட்ட|பாடவேளை|தவணை/u.test(question);
}

export function ftsQuery(terms: string[]) {
  // Term tokens contain Unicode letters, marks and numbers only. Quotes keep FTS operators literal.
  return terms.filter((term) => /^[\p{L}\p{M}\p{N}]+$/u.test(term)).map((term) => `"${term}"`).join(" OR ");
}
