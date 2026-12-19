// One night, one room category. Run with node capacity.mjs
import assert from 'node:assert/strict'

function lostSales({ rooms, unavailable, works, demand }) {
  // Count only additional closures in works. Remove overlaps upstream.
  if (![rooms, unavailable, works, demand].every(n => Number.isSafeInteger(n) && n >= 0)) {
    throw new TypeError('Provide four non-negative integer counts')
  }
  const capacity = rooms - unavailable
  if (works > capacity) throw new RangeError('Check closures and overlapping rooms')
  return Math.min(demand, capacity) - Math.min(demand, capacity - works)
}

const night = { rooms: 10, unavailable: 1, works: 2 }
for (const [demand, expected] of [[7, 0], [8, 1], [12, 2]]) {
  const exposed = lostSales({ ...night, demand })
  assert.equal(exposed, expected)
  console.log({ demand, exposed })
}
assert.throws(() => lostSales(night), TypeError)
assert.throws(() => lostSales({ ...night, works: 10, demand: 8 }), RangeError)
