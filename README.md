# AskTopin Query Resolution Bot

Clickable prototype of the query resolution screens (HTML, CSS, JavaScript, no build step).

## Run
Open `index.html` in a browser.

## Jump to a state
Add `?state=<name>`, for example `index.html?state=welcome`.

States: `default`, `nudge`, `hover`, `indicator`, `welcome`, `tstip`, `typing`, `answered`, `sheet`, `picked`, `badid`, `notests`, `result`, `lastfix`, `fixed`, `escalated`, `nologs`, `askfb`, `liked`, `disliked`, `thanks`, `fberror`, `failed`, `ended`, `offline`, `expired`, `server`

## Notes
- Bot answers, candidates and assessments are sample data.
- Colours, type and shadows copy the TF Design System values into CSS variables. Some layout sizes are still fixed pixels.

Open `index.html?page=detail` or `?page=exit` to jump to the assessment details or exit password page.
