/**
 * Splits a comma-separated action input, dropping surrounding whitespace and
 * empty entries. GitHub does not reject values like `critical, high`; it
 * silently matches fewer alerts, so inputs must be cleaned before use.
 */
export const parseList = (input: string): string[] =>
  input
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
