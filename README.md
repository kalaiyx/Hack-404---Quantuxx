# INSERT DISK 404 — THE LOST DISK

A retro 1990s CRT interactive file recovery experience featuring a simulated virtual file system, interactive command terminal, disk diagnostic scanner, recovery report generator, system event logs, and genuine HTTP 404 server handling.

> **Disclaimer:** This is a simulated virtual file recovery application. It never accesses, scans, or recovers real operating-system files or physical disk data.

---

## Project Structure

```text
404 hack/
├── index.html      # Semantic HTML5 layout, boot screen, explorer, terminal, diagnostics, modal
├── style.css       # Retro CRT charcoal/amber/green phosphor styling, responsive & print styles
├── script.js       # Modular vanilla JS: VFS, boot, explorer, terminal, scanner, reports, logs
├── server.py       # Python HTTP server returning real HTTP 404 status for unknown URLs
├── 404.html        # Custom retro HTTP 404 error page
└── README.md       # Documentation, architecture, commands, and testing checklist
```

---

## Setup & Running Locally

Requires **Python 3** (no external packages or Node dependencies needed).

1. Open a terminal in the project folder:
   ```bash
   python server.py 8404
   ```
2. Open your browser and navigate to:
   ```text
   http://127.0.0.1:8404/
   ```

---

## Real HTTP 404 Verification

This project distinguishes between:
1. **Simulated 404 inside the Virtual File System** (e.g., `/ROOT/LOST/MISSING_FILE.DAT`).
2. **Real HTTP 404 from the web server** when requesting an unknown URL.

Test the real HTTP 404 response with `curl`:

```bash
curl -i http://127.0.0.1:8404/does-not-exist
```

Expected response header:
```text
HTTP/1.0 404 Not Found
Content-Type: text/html; charset=utf-8
```

> **Static Hosting Note:** If deployed to static hosts without custom 404 routing, unknown routes may fall back to `index.html` with `200 OK` (SPA fallback) unless configured with a `404.html` rule (e.g., GitHub Pages, Netlify, or Nginx `error_page 404 /404.html;`).

---

## Architecture & Key JavaScript Functions

`script.js` is organized into clear, self-contained sections inside an IIFE:

1. **Virtual File System (`VFS_ROOT`)**: Single read-only hierarchical data structure containing `ROOT/`, `HOME/`, `SYSTEM/`, `ARCHIVE/`, and `LOST/` with metadata (`name`, `extension`, `type`, `size`, `modified`, `status`, `content`).
2. **Application State (`state`)**: Tracks boot status, theme (`amber`/`green`), SFX mute state, CRT FX toggle, current path, navigation history, filters, terminal history, scan state, and system logs.
3. **Boot Sequence (`runBootSequence`, `completeBoot`)**: Displays BIOS initialization, memory check, disk detection, 404 error detection, and progress bar; supports skipping and `prefers-reduced-motion`.
4. **File Explorer & Preview (`renderFileList`, `renderPreview`, `navigateToPath`)**: Separates folders and files, handles search/type/status filters and sorting, renders text previews, unsupported binary notices, and missing-file 404 error panels.
5. **Interactive Terminal (`processTerminalCommand`, `renderTreeLines`)**: Validates commands, maintains Arrow Up/Down history, and synchronizes directory navigation with the File Explorer.
6. **Diagnostic Scanner & Report (`startDiskScan`, `cancelDiskScan`, `buildReportText`, `downloadReportTxt`)**: Runs a cancellable simulated scan over all VFS nodes and generates downloadable/printable reports from actual scan counts.
7. **Event Logger (`addLog`, `renderLogs`)**: Records timestamped system events.
8. **Web Audio Synthesizer (`playSfx`)**: Generates optional retro PC speaker tones without external audio files (muted by default).

---

## Supported Terminal Commands

| Command | Description |
| :--- | :--- |
| `HELP` | Display available commands |
| `DIR` / `LS` | List directories and files in current path |
| `PWD` | Print current working directory |
| `CD HOME` | Navigate to `/ROOT/HOME` |
| `CD ROOT` | Navigate to `/ROOT` |
| `CD ..` | Navigate to parent directory |
| `CD <DIR>` | Open a subdirectory |
| `TREE` | Display full virtual directory hierarchy |
| `STATUS` | Display disk and recovery system status |
| `SCAN` | Start simulated disk diagnostic scan |
| `HISTORY` | Show previously entered commands |
| `CLEAR` | Clear terminal output |
| `EXIT` | Return to File Explorer |

---

## Keyboard Shortcuts

- `Space` / `Enter` / `Esc` (during boot): Skip boot sequence
- `Arrow Up` / `Arrow Down`: Navigate file list (or terminal command history when in terminal)
- `Enter`: Open selected folder or preview file
- `Backspace`: Navigate to parent directory (when not typing in an input)
- `Home`: Jump to `/ROOT/HOME` (when not typing in an input)
- `Esc`: Close report modal or clear file preview
- `Ctrl + L`: Switch to Terminal tab and focus input

---

## Functional Testing Checklist

- [x] Boot sequence & skip boot
- [x] File listing, selection, folder navigation, breadcrumbs, Home/Root/Up
- [x] File preview (TXT/SYS/LOG content, DAT unsupported notice, 404 missing error)
- [x] Search, type filter, availability filter, and sorting
- [x] Interactive terminal commands, validation, and Arrow Up/Down history
- [x] Diagnostic scanner start, progress, cancel, and completion metrics
- [x] Recovery report modal, `.TXT` download, and print layout
- [x] System event logs & clear logs
- [x] Amber/Green theme toggle, SFX toggle, CRT FX toggle
- [x] Real HTTP 404 status verified via `curl`

---

## DEFRAG PANIC Mini-Game (Controls, Modes & Tuning)

### Structure (Minimal Main Screen + Phone LCD Snake)
1. **BIOS Boot** — Under 3.5s skippable POST check (`CPU`, `MEM 0K–640K`, `DRIVE A:/B:`, `VIDEO`) with synced HDD LED and inverted `FILE NOT FOUND` banner.
2. **Main Screen** — Centered single panel with aligned ASCII `404`, `File not found`, `Abort, Retry, Fail?` (`A`/`R`/`F`), `C:\SIDE_B>` prompt, optional `did you mean`, and `[ H ] hold to recover sector`.
3. **Snake LCD Mini-Game** — Late-90s `84x48` (`21x10` grid) monochrome LCD Snake directly on the main screen (Dino-style). Starts from any tap, swipe, or key (`Space`, `Enter`, `Arrows`, `W/S/D`, numpad `2/4/6/8`, `P`).
4. **`RECOVER.EXE` Window** — Hold-to-recover 16-segment bar unlocking `NOTE2` (with `Tab`/`Shift+Tab` focus trap).

### Snake Rules & Tuning (`SNAKE_CFG`)
- `COLS: 21`, `ROWS: 10` (wrap-around edges, 1-tick grace before body crash).
- `STEP_MS_START: 190`, `STEP_MS_MIN: 95`, `LEVEL_EVERY: 5` (`-12ms` per 5 fragments).
- `GOAL: 12` (unlocks `NOTE3` + Rank `S/A/B/C` Reward Card, then continues in endless mode).
- `BONUS_EVERY: 7`, `BONUS_SECONDS: 5` (`+5` points).

### Responsive Layout & LCD Scaling
- **Viewport Foundation:** `100dvh` (`100vh` fallback) with `viewport-fit=cover` and `env(safe-area-inset-*)`; `.monitor-shell` scales up to `1600px` wide (`flex: 1; min-height: 0` on `.bezel-frame`), with `.screen-body` `overflow-y: auto` as a safety net and normal page scroll restored below `480px` height (WCAG reflow).
- **Fluid Scale System:** `--u: min(1vw, 1.7vh)` drives `html { font-size: clamp(13px, calc(var(--u) * 1.25), 24px) }` and ASCII `404` (`clamp(10px, calc(var(--u) * 2.4), 40px)`). Buttons stay at `min-height: max(44px, 2.8rem)`.
- **Shape Breakpoints:**
  - `min-width: 900px` + `min-aspect-ratio: 5/4`: 2-column grid (`.col-left` + `.col-right`), max-width `1400px`.
  - `max-height: 500px` + `orientation: landscape`: compact 2-column layout for `667x375` and `844x390` phones.
  - `max-width: 520px`: hides decorative `.chin-text`, `.clock`, and `.ascii-ghost`.
- **Pixel-Perfect Snake LCD:** `ResizeObserver` computes `scale = max(2, min(floor(availW / 84), floor(availH / 48)))` and sets `#snake-canvas` to exact integer multiples (`scale * 84px` × `scale * 48px`) with `image-rendering: pixelated`.

### Keyboard Decision Table (in order)
1. Boot not finished → any key skips boot.
2. `Ctrl` / `Meta` / `Alt` held → ignored (browser shortcuts pass through).
3. Konami or `HAX` matched → unlocks secret note and returns early.
4. Window open → `Esc` closes, `Tab` trapped, `R` holds inside `RECOVER.EXE`.
5. Snake `PLAYING` → `Arrows`/`WASD`/`2/4/6/8` steer, `P`/`Esc`/`Space` pause, `M`/`?` work (`A/R/F/H` disabled).
6. Idle → start keys start Snake; `A` (Abort/Home), `R` (Retry/Reload), `F` (Fail/Back), `H` (`RECOVER.EXE`), `M` (sound), `?` (`HELP.TXT`).

### Sound Map (3-Bus Web Audio + DTMF Keypad, OFF by Default)
| Event | Sound |
| :--- | :--- |
| Keypad (`A/R/F`, `H`, `M`, `?`, `[X]`, Reboot, Copy) | Real DTMF dual-sine (`1, 2, 3, 4, 5, 6, 0, *, #`) + 12ms click + 20ms release |
| Snake Steering (Up/Left/Right/Down) | DTMF `2 / 4 / 6 / 8` on game bus |
| Snake Events | 25% pulse-wave blips: Start (`A4-C#5-E5`), Eat (`A5-E6`), Bonus (`E6-G6-E6-C7`), Level Up (`440→1320Hz`), Grace (`200Hz`), Game Over (`E5-C5-A4-E4`), New HI (6-note), Win (5-note fanfare) |
| Ambient (`LOW` / `ON`) | 60Hz+120Hz hum + 2kHz shimmer + 6–15s HDD chirps (ducks 50% on UI/game) |

### `GAME_CONFIG` Tuning Table

| Key | Default | Easier | Harder |
| :--- | :--- | :--- | :--- |
| `STEPS_PER_SEC` | `6` | `5` | `8` |
| `ROUND_TIME` | `75` | `90` | `55` |
| `FRAG_TIME_BONUS` | `4` | `6` | `2` |
| `MAX_HP` | `5` | `6` | `3` |
| `TELEGRAPH_SEC` | `2.0` | `2.5` | `1.2` |
| `INVULN_SEC` | `1.8` | `2.2` | `1.2` |
| `BAD_HEAL_SEC` | `10.0` | `7.0` | `14.0` |
| `MAX_BAD_SECTORS` | `8` | `5` | `12` |
| `PULSE_DURATION` | `3.0` | `4.0` | `2.0` |
| `PULSE_COOLDOWN` | `4.0` | `3.0` | `6.0` |
| `WALL_DENSITY` | `0.08` | `0.05` | `0.14` |
| `CRAWLER_CHASE_BIAS` | `0.35` | `0.20` | `0.65` |
| `ROUNDS` | `1/2/3 crawlers, 7.0/5.5/4.5s spread` | Fewer crawlers / slower spread | More crawlers / faster spread |

---

## Known Limitations

- Reference screenshots were not attached to the workspace; layout was built directly from the specification's visual and functional requirements.
- Google Fonts (`IBM Plex Mono`) requires internet access; offline environments automatically fall back to system monospace fonts (`Courier New`, `Consolas`, `monospace`).
- Virtual file system is read-only by design; no files are written to or read from the user's real filesystem.
