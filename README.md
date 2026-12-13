# Xgo Data Visualiser

Turn messy spreadsheets into interactive dashboards — in your browser, nothing uploaded anywhere.

## What it does

- Paste CSV or upload a CSV file (local only)
- Parses CSV, including quoted fields with commas inside quotes
- Shows totals, averages, row counts
- Groups by any column, metric on any numeric column
- Bar / line / pie charts drawn on canvas (no external chart library)
- Top 5 and worst 5 groups
- Search / filter rows
- Full data table
- Export report (.txt) and export filtered CSV

## Demo data

Fictional sales data: Coffee Beans, Tea Bags, Choc Bars, Muesli, Honey across Jan–Mar. Tap "Load demo sales data".

## How to use

1. Open `index.html` in a browser.
2. Paste CSV (first row = headers) or upload a `.csv` file, or load the demo.
3. Tap "Build dashboard".
4. Change Group by / Metric, search, switch chart type.
5. Export the report or filtered CSV.

## Limits

- Honest demo / starter tool, not a full BI platform. No server, no accounts, no cloud storage.
- Large files (tens of thousands of rows) may be slow on a phone — keep to a few thousand rows.
- Charts are canvas-drawn, simple and clear, not a full charting library.

## Tests

`test.js` runs in Node with jsdom. Run:

```
node test.js
```

Expected: all checks pass, 0 JS errors.

---
© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.
