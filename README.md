# Free Nurse Shift Kit

Free, printable, fillable tools for nurses: a shift planner, a CE-hours log, an SBAR-style report sheet, and a rest checklist. No account, no email required, nothing to buy. Credit Asdale Dynamics, LLC.

## What's inside

| Tool | File | What it does |
| --- | --- | --- |
| Shift planner | `templates/shift-planner.html` | Plan a week of shifts: date, shift type, hours, unit, notes |
| CE-hours log | `templates/ce-hours-log.html` | Track continuing-education hours toward license renewal |
| Report sheet | `templates/report-sheet.html` | SBAR-style patient handoff notes for shift change |
| Rest checklist | `templates/rest-checklist.html` | Pre/post-shift rest and fatigue check |

Each tool exists as fillable HTML (open in any browser, type in, print) and as Markdown (print or fill by hand).

## Usage

Copy and paste these commands:

Open every template in your default browser:

```bash
open templates/shift-planner.html templates/ce-hours-log.html templates/report-sheet.html templates/rest-checklist.html
```

(On Linux use `xdg-open` instead of `open`; on Windows use `start`.)

Print one template:

```bash
open templates/report-sheet.html
```

Then press `Ctrl+P` (or `Cmd+P` on Mac) in the browser and choose "Print". The print layout hides buttons and fits each sheet to one page.

Fill in Markdown instead:

```bash
ls templates/*.md
```

Open any `.md` file in a text editor, type over the blanks, and print or save as PDF.

## Files

- `idea.md` — product decision record for this kit
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — test script (`npm test` runs `node --test`)
- `test/kit.test.js` — offline tests verifying every template exists and is fillable
- `templates/` — the four tools, each as `.html` and `.md`

## Credit

Built and published by Asdale Dynamics, LLC (Dylan Asdale, registered nurse turned AI author, Indiana). Learn more at dylanasdale.github.io. This kit is general life-admin support for healthcare workers; it is not medical advice.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
