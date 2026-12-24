// The input month belongs to New York. Other zones may roll into the next day.
function plan(month, count = 60) {
  if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(month)) throw Error('Choose a month in 2000–2099.')
  const [year, m] = month.split('-').map(Number)
  const days = new Date(Date.UTC(year, m, 0)).getUTCDate()
  if (!Number.isInteger(count) || count < 1 || count > days * 3)
    throw Error('Choose between 1 and ' + days * 3 + ' slots for this month.')

  const zones = ['America/New_York', 'America/Los_Angeles', 'Asia/Kolkata']
  const formats = zones.map(timeZone => new Intl.DateTimeFormat('sv-SE', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }))
  const rows = []
  for (let day = 1; day <= days; day++) {
    // The cumulative difference distributes the remainder across the month.
    const n = Math.floor(day * count / days) - Math.floor((day - 1) * count / days)
    for (const hour of [18, 23, 12].slice(0, n)) {
      // All choices are after the US clock change and outside the repeated hour.
      let utc = Date.UTC(year, m - 1, day, hour + 4, 55)
      const actual = formats[0].formatToParts(utc).find(p => p.type === 'hour')
      if (Number(actual.value) !== hour) utc += 3600000
      rows.push([...formats.map(f => f.format(utc)), new Date(utc).toISOString()])
    }
  }
  return rows.sort((a, b) => a[3].localeCompare(b[3]))
}
if (typeof module !== 'undefined') module.exports = plan
