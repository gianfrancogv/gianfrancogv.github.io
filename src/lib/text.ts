const NAMES = /App Store|Google Play|Element Plus|React Native|Tailwind CSS|REST APIs|API REST|Claude API|Vue \d|\d[\d.,+]* \p{L}+/gu;

/** Keeps names, compounds and counted numbers on one line. */
export const bind = (text: string) => text.replace(NAMES, (match) => match.replaceAll(' ', '\u00a0')).replace(/(?<=\p{L})-(?=\p{L})/gu, '-\u2060');
