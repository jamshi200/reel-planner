# Reel Planner · Instagram Reels calendar generator

Plan a month of Instagram Reels for US audiences from India. Compare Eastern, Pacific, India and UTC times and download a CSV. Everything runs in your browser without a login, tracking, external libraries or API keys.

## Try it in 30 seconds

1. Download the repository ZIP and extract it.
2. Open [docs/index.html](docs/index.html) in a modern browser. Keep planner.js next to it.
3. Choose the month, enter a target such as 60, and select **Download CSV**.

## What time is 6:55 PM in New York for a creator in India?

| New York | Los Angeles | India | UTC |
| --- | --- | --- | --- |
| Jan 1, 2027 18:55 | Jan 1 15:55 | Jan 2 05:25 | Jan 1 23:55 |
| Jul 1, 2027 18:55 | Jul 1 15:55 | Jul 2 04:25 | Jul 1 22:55 |

The US switches between standard and daylight time. India keeps the same offset. A fixed hour difference would give the wrong answer for part of the year.

## How does the calendar distribute 60 Reels?

The month follows New York dates. Each day gets the difference between today's and yesterday's cumulative target, rounded down separately. A 30-day month gets two slots per day. In a 28-day February, four days get three. The three possible slots are 18:55, 23:55 and 12:55 Eastern. These are illustrative test windows. Check audience analytics before choosing real posting times.

## Learn from the code

- [Calendar logic](docs/planner.js) uses [Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat) to check each proposed UTC instant against its New York wall time. The shortcut only applies to these modern US dates and daytime or evening hours.
- [Browser interface](docs/index.html) renders the table and creates a CSV with a local Blob.
- [Tests](planner.test.js) cover daylight saving, leap years, duplicate timestamps and invalid inputs. Run `node --test planner.test.js` with Node.js 22 or later.

## Does it connect to Instagram?

No. This standalone planning tool has no access to your social accounts. It cannot publish posts, detect calendar conflicts in other tools or guarantee reach.

## Contributing

To propose a time zone, include a sample local date and expected UTC timestamp. For bug reports, include the browser, month, target count and expected result. Never include private account data.

Built with AI assistance. Independent project, unaffiliated with Instagram or Meta.
