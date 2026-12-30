export function parseCurrencyCents(text: string): number {
  const match = text.match(/\$(\d+)\.(\d{2})/);

  if (!match) {
    throw new Error(`Could not parse a dollar amount from "${text}"`);
  }

  return Number(match[1]) * 100 + Number(match[2]);
}
