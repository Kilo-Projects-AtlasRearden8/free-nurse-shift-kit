# Free Nurse Shift Kit

Free, printable, fillable tools for nurses: a shift planner, a CE-hours log, an SBAR-style report sheet, and a rest checklist. No account, no email required, nothing to buy. Credit Asdale Dynamics, LLC.

Built by Dylan Asdale, a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana). Plain English, step by step, never condescending — just like his book *The Massive AI Manual* and hub site dylanasdale.github.io.

This kit is general life-admin support for healthcare workers. It is education only, not medical advice.

## What's inside

| Tool | File | What it does |
| --- | --- | --- |
| Shift planner | `templates/shift-planner.html` | Plan a week of shifts: date, shift type, hours, unit, notes |
| CE-hours log | `templates/ce-hours-log.html` | Track continuing-education hours toward license renewal |
| Report sheet | `templates/report-sheet.html` | SBAR-style patient handoff notes for shift change |
| Rest checklist | `templates/rest-checklist.html` | Pre/post-shift rest and fatigue check |

Every tool comes in two forms:

- **Fillable HTML** — open in any browser, type into the fields, then print or save as PDF.
- **Markdown** — print the `.md` file and fill it in by hand, or edit it in any text editor.

## Usage

Copy and paste these commands. Everything runs locally — no install, no sign-up.

Open every template in your default browser:

```bash
open templates/shift-planner.html templates/ce-hours-log.html templates/report-sheet.html templates/rest-checklist.html
```

On Linux use `xdg-open` instead of `open`; on Windows use `start`.

Print one template:

```bash
open templates/report-sheet.html
```

Then press `Ctrl+P` (or `Cmd+P` on Mac) in the browser and choose "Print". The print layout hides the buttons and fits each sheet to one page. Choose "Save as PDF" in the print dialog if you'd rather keep a digital copy.

Fill in Markdown instead:

```bash
ls templates/*.md
```

Open any `.md` file in a text editor, type over the blanks, and print or save as PDF.

## Run the tests

This kit is tested offline with plain Node — no dependencies to install:

```bash
npm test
```

All tests verify that every template exists, is fillable, has print styles, a print button, an Asdale Dynamics credit, and the not-medical-advice disclaimer.

## Credit

Built and published by Asdale Dynamics, LLC (Dylan Asdale, registered nurse turned AI author, Indiana). Learn more at dylanasdale.github.io.

This kit is general life-admin support for healthcare workers; it is not medical advice.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
