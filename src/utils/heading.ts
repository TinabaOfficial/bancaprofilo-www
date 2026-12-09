/** Remove sentence periods while retaining amounts, URLs and numbered steps. */
export function withoutHeadingPeriods(text: string | undefined): string | undefined {
  if (text === undefined) return text;
  const protectedPositions = new Set<number>();
  const protectedTokens = /(?:https?:\/\/|www\.)\S+|\b(?:[\w-]+\.)+(?:it|com|org|net|eu|io)\b(?:[\\/]\S*)?|^\s*\d+\.(?=\s)/gi;
  for (const match of text.matchAll(protectedTokens)) {
    for (let i = match.index; i < match.index + match[0].length; i++) {
      protectedPositions.add(i);
    }
  }
  return text.replace(/\./g, (period, index: number) => protectedPositions.has(index)
    || (/\d/.test(text[index - 1] ?? '') && /\d/.test(text[index + 1] ?? '')) ? period : '');
}
