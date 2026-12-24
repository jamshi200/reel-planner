const test = require('node:test')
const assert = require('node:assert/strict')
const plan = require('./docs/planner.js')

test('60 unique chronological slots across every month, including leap years', () => {
  for (let year = 2026; year <= 2029; year++) {
    for (let m = 1; m <= 12; m++) {
      const month = year + '-' + String(m).padStart(2,'0')
      const rows = plan(month)
      assert.equal(rows.length, 60)
      assert.equal(new Set(rows.map(r=>r[3])).size, 60)
      rows.forEach(([east,,,utc],i) => {
        assert.ok(east.startsWith(month))
        assert.ok(!i || rows[i-1][3] < utc)
      })
    }
  }
})
test('winter rolls into India the next day', () => {
  assert.deepEqual(plan('2027-01',31)[0],['2027-01-01 18:55','2027-01-01 15:55','2027-01-02 05:25','2027-01-01T23:55:00.000Z'])
})
test('spring daylight saving change preserves the Eastern hour', () => {
  const rows = plan('2027-03',31)
  assert.equal(rows[12][2],'2027-03-14 05:25')
  assert.equal(rows[13][2],'2027-03-15 04:25')
})
test('reject impossible dates and overbooking', () => {
  assert.throws(()=>plan('2027-13'))
  assert.throws(()=>plan('2027-02',85))
  assert.equal(plan('2028-02',87).length,87)
})
