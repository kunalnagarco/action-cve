/**
 * Splits items, in order, into as few consecutive parts as possible so that
 * each part satisfies `fits`. An item that does not fit even on its own still
 * gets its own part, so nothing is dropped.
 */
export const splitIntoParts = <T>(
  items: T[],
  fits: (part: T[]) => boolean,
): T[][] => {
  const parts: T[][] = []
  let current: T[] = []
  items.forEach((item) => {
    if (current.length > 0 && !fits([...current, item])) {
      parts.push(current)
      current = []
    }
    current.push(item)
  })
  if (current.length > 0) parts.push(current)
  return parts
}
