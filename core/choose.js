/**
 * @template T
 * @param {T[]} all
 * @param {(item: T) => string} kindOf
 * @param {string[]} kinds
 * @param {string[]} [mix]
 * @returns {T[]}
 */
export function inTurn(all, kindOf, kinds, mix = []) {
  const turns = [...mix, ...kinds.filter((kind) => !mix.includes(kind))];
  const left = new Map(turns.map((kind) => [kind, all.filter((item) => kindOf(item) === kind)]));
  const mixed = all.filter((item) => !left.has(kindOf(item)));
  while (mixed.length < all.length) for (const kind of turns) mixed.push(...left.get(kind).splice(0, 1));
  return mixed;
}

/**
 * @template {{ id: string }} T
 * @param {T[]} all
 * @param {number} count
 * @param {string[]} [wanted]
 * @returns {T[]}
 */
export function choose(all, count, wanted = []) {
  const found = new Set(wanted.flatMap((id) => all.filter((item) => item.id === id)));
  return [...new Set([...found, ...all])].slice(0, Math.max(count, found.size));
}
