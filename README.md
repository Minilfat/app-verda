## How to Run

### Development

```bash
npm install
npm run dev
```

### Build

```bash
npm run build
```

### Test

```bash
npm run test
```

## Summary

### Assumptions and trade-off

I decided to use native HTML table elements (table, thead, tbody, th, td) because they are the most reliable way to display structured data. Browsers understand how tables work, and they handle things like column relationships, row grouping, and data alignment automatically. This makes the data easier to read, and the layout behaves more predictably across different browsers and devices. The trade-off is that tables are harder to style compared to using simple div elements. Custom layouts, responsive behavior, and more complex designs often require workarounds or extra CSS. In the end, the table approach felt more reliable and future-proof, even if the styling takes more effort.

### Next steps

If I had more time I would:

- Explore a fully responsive “card” alternative using ARIA table roles to improve usability on narrow screens while retaining semantics.
- Add sticky header and sticky first column for improved readability in wide tables
- more tests

### Time spent

Approximately 5.5h.
