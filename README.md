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

### Structure (4 Focused Features)
1. **BIOS Boot** — Skippable 3s max sequence with CRT power-on flash.
2. **404 Hero & Compact Hold-to-Recover** — Surviving routes drawer + 16-segment recovery bar.
3. **DEFRAG PANIC** — 16x10 canvas game directly under the hero (`Normal → Easy → Zen` mode toggle, `COOLANT` and `BOOST` power-ups, auto-assist after 2 losses, `skip game` link).
4. **Win Reward Card** — Unified card with Rank (`S/A/B/C/Z`), Time, Score, 12s equalizer strip, `notes found 1/3..3/3`, and `Copy certificate`.

### Controls
- **Move:** `Arrows` or `WASD` (while game is active), swipe on canvas, or touch D-pad (appears on first touch).
- **Scan Pulse:** `F` or **Scan Pulse [F]** button.
- **Pause:** `P`, `Esc`, clicking outside the game panel, or switching tabs.
- **Other:** `R` (hold to recover), `M` (mute), `?` (help).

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
