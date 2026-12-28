const NAMES = /App Store|Google Play|Element Plus|React Native|Tailwind CSS|REST APIs|API REST|Claude API|Vue \d|\d[\d.,+]* \p{L}+/gu;

/** Keeps names, compounds and counted numbers on one line. */
export const bind = (text: string) => text.replace(NAMES, (match) => match.replaceAll(' ', '\u00a0')).replace(/(?<=\p{L})-(?=\p{L})/gu, '-\u2060');

/** Joins the last words until they are long enough to fill out a line of their own. */
export const keepEnd = (text: string) => {
  const cut = text.lastIndexOf(' ', text.length - 14) + 1;
  return text.slice(0, cut) + text.slice(cut).replaceAll(' ', '\u00a0');
};
