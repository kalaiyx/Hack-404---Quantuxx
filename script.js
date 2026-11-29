/* ==========================================================================
   INSERT DISK 404 — THE LOST DISK
   Modular Vanilla JavaScript Application
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. VIRTUAL FILE SYSTEM (Single Source of Truth - Read-Only Simulation)
     ------------------------------------------------------------------------ */
  const VFS_ROOT = {
    id: 'root',
    name: 'ROOT',
    extension: '',
    type: 'DIR',
    size: 0,
    modified: '1994-11-04 09:12',
    status: 'AVAILABLE',
    children: [
      {
        id: 'home',
        name: 'HOME',
        extension: '',
        type: 'DIR',
        size: 0,
        modified: '1994-11-04 09:15',
        status: 'AVAILABLE',
        children: [
          {
            id: 'readme-txt',
            name: 'README.TXT',
            extension: 'TXT',
            type: 'TXT',
            size: 1024,
            modified: '1994-10-28 14:22',
            status: 'AVAILABLE',
            content:
              'INSERT DISK 404 - SIDE B RECOVERY ARCHIVE\n' +
              '========================================\n\n' +
              'If you are reading this, the Amber-BIOS Recovery Utility\n' +
              'successfully mounted the surviving sectors of DISK B.\n\n' +
              'INCIDENT NOTE:\n' +
              'On 1994-11-04 at 23:41, a power brownout interrupted a\n' +
              'write operation to /LOST/MISSING_FILE.DAT.\n\n' +
              'Use the File Explorer or Terminal (CTRL+L) to inspect\n' +
              'surviving records and run a diagnostic scan.'
          },
          {
            id: 'profile-dat',
            name: 'PROFILE.DAT',
            extension: 'DAT',
            type: 'DAT',
            size: 4096,
            modified: '1994-09-12 18:05',
            status: 'AVAILABLE',
            content: null // Binary format - triggers unsupported preview notice
          },
          {
            id: 'notes-txt',
            name: 'NOTES.TXT',
            extension: 'TXT',
            type: 'TXT',
            size: 640,
            modified: '1994-11-03 21:40',
            status: 'AVAILABLE',
            content:
              'LAB NOTES - PROJECT 404\n' +
              '-----------------------\n' +
              '- Verified backup checksums on Side A.\n' +
              '- Side B sector 0x404 showing intermittent read errors.\n' +
              '- Reminder: Copy LAST_TRACK.TXT before reformatting.'
          },
          {
            id: 'backup-key-dat',
            name: 'BACKUP_KEY.DAT',
            extension: 'DAT',
            type: 'DAT',
            size: 512,
            modified: '1994-11-04 23:40',
            status: 'MISSING',
            content: null
          }
        ]
      },
      {
        id: 'system',
        name: 'SYSTEM',
        extension: '',
        type: 'DIR',
        size: 0,
        modified: '1994-08-19 08:00',
        status: 'AVAILABLE',
        children: [
          {
            id: 'config-sys',
            name: 'CONFIG.SYS',
            extension: 'SYS',
            type: 'SYS',
            size: 512,
            modified: '1994-08-19 08:01',
            status: 'AVAILABLE',
            content:
              'DEVICE=C:\\DOS\\HIMEM.SYS\n' +
              'DOS=HIGH,UMB\n' +
              'FILES=40\n' +
              'BUFFERS=20\n' +
              'SHELL=B:\\SYSTEM\\VFS_RECOVERY.EXE /RO'
          },
          {
            id: 'system-dat',
            name: 'SYSTEM.DAT',
            extension: 'DAT',
            type: 'DAT',
            size: 16384,
            modified: '1994-08-19 08:02',
            status: 'AVAILABLE',
            content: null
          }
        ]
      },
      {
        id: 'archive',
        name: 'ARCHIVE',
        extension: '',
        type: 'DIR',
        size: 0,
        modified: '1994-10-15 11:30',
        status: 'AVAILABLE',
        children: [
          {
            id: 'last-track-txt',
            name: 'LAST_TRACK.TXT',
            extension: 'TXT',
            type: 'TXT',
            size: 896,
            modified: '1994-11-04 23:39',
            status: 'AVAILABLE',
            content:
              'TRACK 79 / SECTOR 18 - FINAL WRITE LOG\n' +
              '--------------------------------------\n' +
              'Archiving session telemetry...\n' +
              'Signal nominal. Awaiting sector flush.\n' +
              '[EOF]'
          },
          {
            id: 'memory-log',
            name: 'MEMORY.LOG',
            extension: 'LOG',
            type: 'LOG',
            size: 2048,
            modified: '1994-11-04 23:41',
            status: 'AVAILABLE',
            content:
              '[23:38:10] MEM_ALLOC 640K OK\n' +
              '[23:39:55] MOUNT DISK_B: LOST_DISK_1994\n' +
              '[23:41:02] WARN: VOLTAGE DROP DETECTED\n' +
              '[23:41:03] ERR: WRITE INTERRUPT AT SECTOR 0x404\n' +
              '[23:41:05] SYSTEM HALTED -> RECOVERY FLAG SET'
          },
          {
            id: 'empty-sector',
            name: 'EMPTY_SECTOR',
            extension: '',
            type: 'DIR',
            size: 0,
            modified: '1994-11-04 23:41',
            status: 'AVAILABLE',
            children: []
          }
        ]
      },
      {
        id: 'lost',
        name: 'LOST',
        extension: '',
        type: 'DIR',
        size: 0,
        modified: '1994-11-04 23:41',
        status: 'AVAILABLE',
        children: [
          {
            id: 'missing-file-dat',
            name: 'MISSING_FILE.DAT',
            extension: 'DAT',
            type: 'DAT',
            size: 8192,
            modified: '1994-11-04 23:41',
            status: 'MISSING',
            content: null
          },
          {
            id: 'corrupt-log',
            name: 'CORRUPT_LOG.LOG',
            extension: 'LOG',
            type: 'LOG',
            size: 1280,
            modified: '1994-11-04 23:41',
            status: 'MISSING',
            content: null
          }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------------
     2. APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    bootCompleted: false,
    bootSkipped: false,
    theme: 'amber',
    sfxEnabled: false,
    fxEnabled: true,
    activeTab: 'explorer',
    currentPath: ['ROOT'],
    navHistory: [['ROOT']],
    selectedItemId: null,
    searchQuery: '',
    filterType: 'ALL',
    filterStatus: 'ALL',
    sortBy: 'name-asc',
    terminalHistory: [],
    terminalHistoryIndex: -1,
    scan: {
      running: false,
      cancelled: false,
      timerId: null,
      lastResult: null
    },
    logs: []
  };

  /* ------------------------------------------------------------------------
     3. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const dom = {
    srAnnouncer: document.getElementById('sr-announcer'),
    bootScreen: document.getElementById('boot-screen'),
    bootLog: document.getElementById('boot-log'),
    bootStatusText: document.getElementById('boot-status-text'),
    bootPercent: document.getElementById('boot-percent'),
    bootProgressbar: document.getElementById('boot-progressbar'),
    bootProgressFill: document.getElementById('boot-progress-fill'),
    skipBootBtn: document.getElementById('skip-boot-btn'),

    mainInterface: document.getElementById('main-interface'),
    systemStatusText: document.getElementById('system-status-text'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    soundToggleBtn: document.getElementById('sound-toggle-btn'),
    fxToggleBtn: document.getElementById('fx-toggle-btn'),
    rebootBtn: document.getElementById('reboot-btn'),

    heroPwd: document.getElementById('hero-pwd'),
    navPwdCode: document.getElementById('nav-pwd-code'),
    btnListFiles: document.getElementById('btn-list-files'),
    btnStartScanHero: document.getElementById('btn-start-scan-hero'),
    btnOpenHome: document.getElementById('btn-open-home'),
    btnOpenTerminal: document.getElementById('btn-open-terminal'),

    tabs: document.querySelectorAll('.tab-btn'),
    panels: document.querySelectorAll('.workspace-panel'),

    breadcrumbList: document.getElementById('breadcrumb-list'),
    btnNavUp: document.getElementById('btn-nav-up'),
    btnNavRoot: document.getElementById('btn-nav-root'),
    btnNavHome: document.getElementById('btn-nav-home'),
    fileSearchInput: document.getElementById('file-search-input'),
    filterTypeSelect: document.getElementById('filter-type-select'),
    filterStatusSelect: document.getElementById('filter-status-select'),
    sortBySelect: document.getElementById('sort-by-select'),
    dirItemCount: document.getElementById('dir-item-count'),
    fileListContainer: document.getElementById('file-list-container'),
    filePreviewContent: document.getElementById('file-preview-content'),
    btnClosePreview: document.getElementById('btn-close-preview'),

    terminalOutput: document.getElementById('terminal-output'),
    terminalForm: document.getElementById('terminal-form'),
    terminalPromptLabel: document.getElementById('terminal-prompt-label'),
    terminalInput: document.getElementById('terminal-input'),
    btnTermHelp: document.getElementById('btn-term-help'),
    btnTermClear: document.getElementById('btn-term-clear'),

    scanStateBadge: document.getElementById('scan-state-badge'),
    scanCurrentTarget: document.getElementById('scan-current-target'),
    scanPercent: document.getElementById('scan-percent'),
    scanProgressbar: document.getElementById('scan-progressbar'),
    scanProgressFill: document.getElementById('scan-progress-fill'),
    metricTotalFiles: document.getElementById('metric-total-files'),
    metricAvailableFiles: document.getElementById('metric-available-files'),
    metricMissingFiles: document.getElementById('metric-missing-files'),
    metricDirsVerified: document.getElementById('metric-dirs-verified'),
    btnStartScan: document.getElementById('btn-start-scan'),
    btnCancelScan: document.getElementById('btn-cancel-scan'),
    scanResultBanner: document.getElementById('scan-result-banner'),

    reportStatusBadge: document.getElementById('report-status-badge'),
    reportPlaceholder: document.getElementById('report-placeholder'),
    reportReadyArea: document.getElementById('report-ready-area'),
    reportSummaryPreview: document.getElementById('report-summary-preview'),
    btnViewReport: document.getElementById('btn-view-report'),
    btnDownloadReport: document.getElementById('btn-download-report'),
    btnPrintReport: document.getElementById('btn-print-report'),

    logCountBadge: document.getElementById('log-count-badge'),
    systemLogList: document.getElementById('system-log-list'),
    btnClearLogs: document.getElementById('btn-clear-logs'),

    reportModal: document.getElementById('report-modal'),
    reportModalBody: document.getElementById('report-modal-body'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnModalCloseBottom: document.getElementById('btn-modal-close-bottom'),
    btnModalDownload: document.getElementById('btn-modal-download'),
    btnModalPrint: document.getElementById('btn-modal-print')
  };

  /* ------------------------------------------------------------------------
     4. RETRO SOUND SYNTHESIZER (Web Audio API, User-Triggered Only)
     ------------------------------------------------------------------------ */
  let audioCtx = null;

  function playTone(freq, durationMs, type = 'square', volume = 0.04) {
    if (!state.sfxEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(volume, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + durationMs / 1000);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + durationMs / 1000);
    } catch (_) {
      // Ignore audio context restrictions gracefully
    }
  }

  function playSfx(kind) {
    if (!state.sfxEnabled) return;
    if (kind === 'click') playTone(660, 28, 'square', 0.03);
    else if (kind === 'error') playTone(180, 140, 'sawtooth', 0.05);
    else if (kind === 'success') playTone(880, 90, 'square', 0.04);
    else if (kind === 'scan') playTone(520, 22, 'triangle', 0.025);
  }

  /* ------------------------------------------------------------------------
     5. EVENT LOGGER & ACCESSIBILITY ANNOUNCER
     ------------------------------------------------------------------------ */
  function formatTime(date = new Date()) {
    return date.toTimeString().slice(0, 8);
  }

  function announce(message) {
    dom.srAnnouncer.textContent = '';
    setTimeout(() => {
      dom.srAnnouncer.textContent = message;
    }, 20);
  }

  function addLog(level, message) {
    const entry = {
      time: formatTime(),
      level,
      message
    };
    state.logs.unshift(entry);
    renderLogs();
  }

  function renderLogs() {
    dom.logCountBadge.textContent = String(state.logs.length);
    dom.systemLogList.replaceChildren();

    if (state.logs.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'muted-text';
      empty.textContent = '[ NO SYSTEM LOGS RECORDED ]';
      dom.systemLogList.appendChild(empty);
      return;
    }

    state.logs.forEach((entry) => {
      const row = document.createElement('div');
      row.className = 'log-entry';

      const timeEl = document.createElement('span');
      timeEl.className = 'log-time';
      timeEl.textContent = `[${entry.time}]`;

      const levelEl = document.createElement('span');
      levelEl.className = `log-level ${entry.level}`;
      levelEl.textContent = `[${entry.level}]`;

      const msgEl = document.createElement('span');
      msgEl.textContent = entry.message;

      row.append(timeEl, levelEl, msgEl);
      dom.systemLogList.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     6. VFS HELPERS
     ------------------------------------------------------------------------ */
  function getNodeAtPath(pathArray) {
    let current = VFS_ROOT;
    for (let i = 1; i < pathArray.length; i += 1) {
      if (!current.children) return null;
      const next = current.children.find(
        (child) => child.type === 'DIR' && child.name === pathArray[i]
      );
      if (!next) return null;
      current = next;
    }
    return current;
  }

  function getCurrentDirNode() {
    return getNodeAtPath(state.currentPath) || VFS_ROOT;
  }

  function getPathString(pathArray = state.currentPath) {
    return `/${pathArray.join('/')}`;
  }

  function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function collectAllVfsNodes(node = VFS_ROOT, path = ['ROOT'], acc = { files: [], dirs: [] }) {
    if (node.type === 'DIR') {
      acc.dirs.push({ node, path: [...path] });
      (node.children || []).forEach((child) => {
        collectAllVfsNodes(child, [...path, child.name], acc);
      });
    } else {
      acc.files.push({ node, path: [...path] });
    }
    return acc;
  }

  /* ------------------------------------------------------------------------
     7. BOOT SEQUENCE
     ------------------------------------------------------------------------ */
  const BOOT_STEPS = [
    { text: 'INITIALIZING SYSTEM...', pct: 15, cls: '' },
    { text: 'CHECKING MEMORY... 640K BASE + 15360K EXTENDED OK', pct: 32, cls: '' },
    { text: 'DETECTING DISK B... 3.5" HD [LOST_DISK_1994]', pct: 52, cls: '' },
    { text: 'VERIFYING FILE SYSTEM... VFS-16 MOUNTED', pct: 70, cls: '' },
    { text: 'ERROR: FILE NOT FOUND (SECTOR 0x404 / MISSING_FILE.DAT)', pct: 86, cls: 'is-error' },
    { text: 'RECOVERY MODE ACTIVATED', pct: 100, cls: 'is-success' }
  ];

  let bootTimeouts = [];

  function clearBootTimers() {
    bootTimeouts.forEach((id) => clearTimeout(id));
    bootTimeouts = [];
  }

  function completeBoot(skipped = false) {
    if (state.bootCompleted) return;
    clearBootTimers();
    state.bootCompleted = true;
    state.bootSkipped = skipped;

    dom.bootScreen.classList.add('hidden');
    dom.mainInterface.classList.remove('hidden');

    addLog('INFO', 'System boot sequence completed' + (skipped ? ' (skipped by user).' : '.'));
    addLog('INFO', 'Disk B detected: LOST_DISK_1994 (VFS-16).');
    addLog('ERR', 'Missing file detected at /ROOT/LOST/MISSING_FILE.DAT (404).');
    addLog('OK', 'Recovery mode activated. Read-only virtual shell ready.');

    initTerminalWelcome();
    renderAll();
    announce('Recovery mode activated. Main interface ready.');
  }

  function runBootSequence() {
    clearBootTimers();
    state.bootCompleted = false;
    state.bootSkipped = false;
    dom.bootLog.replaceChildren();
    dom.bootProgressFill.style.width = '0%';
    dom.bootPercent.textContent = '0%';
    dom.bootProgressbar.setAttribute('aria-valuenow', '0');
    dom.bootStatusText.textContent = 'INITIALIZING SYSTEM...';
    dom.bootScreen.classList.remove('hidden');
    dom.mainInterface.classList.add('hidden');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stepDelay = prefersReducedMotion ? 40 : 340;

    BOOT_STEPS.forEach((step, idx) => {
      const t = setTimeout(() => {
        const line = document.createElement('div');
        line.className = `boot-line ${step.cls}`.trim();
        line.textContent = `> ${step.text}`;
        dom.bootLog.appendChild(line);

        dom.bootStatusText.textContent = step.text;
        dom.bootPercent.textContent = `${step.pct}%`;
        dom.bootProgressFill.style.width = `${step.pct}%`;
        dom.bootProgressbar.setAttribute('aria-valuenow', String(step.pct));

        if (idx === BOOT_STEPS.length - 1) {
          const doneTimer = setTimeout(() => completeBoot(false), prefersReducedMotion ? 80 : 420);
          bootTimeouts.push(doneTimer);
        }
      }, idx * stepDelay);
      bootTimeouts.push(t);
    });
  }

  /* ------------------------------------------------------------------------
     8. TAB & NAVIGATION MANAGEMENT
     ------------------------------------------------------------------------ */
  function switchTab(tabName) {
    state.activeTab = tabName;
    dom.tabs.forEach((btn) => {
      const isMatch = btn.id === `tab-${tabName}`;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    dom.panels.forEach((panel) => {
      const isMatch = panel.id === `panel-${tabName}`;
      panel.classList.toggle('active', isMatch);
      panel.classList.toggle('hidden', !isMatch);
    });

    if (tabName === 'terminal') {
      setTimeout(() => dom.terminalInput.focus(), 30);
    }
    playSfx('click');
  }

  function navigateToPath(newPathArray, source = 'explorer') {
    const targetNode = getNodeAtPath(newPathArray);
    if (!targetNode) {
      addLog('ERR', `Invalid directory path: ${getPathString(newPathArray)}`);
      playSfx('error');
      return false;
    }

    state.currentPath = [...newPathArray];
    state.navHistory.push([...newPathArray]);
    state.selectedItemId = null;

    const pathStr = getPathString();
    addLog('INFO', `Navigated to ${pathStr} (${source}).`);
    renderAll();
    clearPreview();
    announce(`Current directory: ${pathStr}`);
    playSfx('click');
    return true;
  }

  function navigateUp() {
    if (state.currentPath.length <= 1) {
      playSfx('error');
      return false;
    }
    return navigateToPath(state.currentPath.slice(0, -1));
  }

  function navigateRoot() {
    return navigateToPath(['ROOT']);
  }

  function navigateHome() {
    return navigateToPath(['ROOT', 'HOME']);
  }

  /* ------------------------------------------------------------------------
     9. FILE EXPLORER & PREVIEW
     ------------------------------------------------------------------------ */
  function getFilteredSortedChildren() {
    const dir = getCurrentDirNode();
    const rawItems = dir.children ? [...dir.children] : [];

    const query = state.searchQuery.trim().toLowerCase();
    const filtered = rawItems.filter((item) => {
      if (query && !item.name.toLowerCase().includes(query)) return false;
      if (state.filterType !== 'ALL' && item.type !== state.filterType) return false;
      if (state.filterStatus !== 'ALL' && item.status !== state.filterStatus) return false;
      return true;
    });

    // Separate folders first, then sort within each group
    const folders = filtered.filter((i) => i.type === 'DIR');
    const files = filtered.filter((i) => i.type !== 'DIR');

    const sortFn = (a, b) => {
      switch (state.sortBy) {
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'type-asc':
          return a.type.localeCompare(b.type) || a.name.localeCompare(b.name);
        case 'size-desc':
          return b.size - a.size || a.name.localeCompare(b.name);
        case 'size-asc':
          return a.size - b.size || a.name.localeCompare(b.name);
        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    };

    folders.sort(sortFn);
    files.sort(sortFn);
    return { folders, files, all: [...folders, ...files] };
  }

  function renderBreadcrumbs() {
    dom.breadcrumbList.replaceChildren();
    state.currentPath.forEach((segment, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.className = 'crumb-sep';
        sep.textContent = '/';
        dom.breadcrumbList.appendChild(sep);
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'crumb-btn';
      btn.textContent = segment;
      btn.addEventListener('click', () => {
        navigateToPath(state.currentPath.slice(0, idx + 1), 'breadcrumb');
      });
      dom.breadcrumbList.appendChild(btn);
    });

    const pathStr = getPathString();
    dom.heroPwd.textContent = pathStr;
    dom.navPwdCode.textContent = pathStr;
    dom.terminalPromptLabel.textContent = `B:\\${state.currentPath.join('\\')}>`;
    dom.btnNavUp.disabled = state.currentPath.length <= 1;
  }

  function createFileRowElement(item) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'file-row';
    row.setAttribute('role', 'option');
    row.dataset.id = item.id;

    const isSelected = state.selectedItemId === item.id;
    row.setAttribute('aria-selected', String(isSelected));
    if (isSelected) row.classList.add('selected');
    if (item.status === 'MISSING') row.classList.add('is-missing');

    const tag = document.createElement('span');
    tag.className = 'file-tag';
    tag.textContent = item.type === 'DIR' ? '[DIR]' : `[${item.type}]`;

    const name = document.createElement('span');
    name.className = 'file-name';
    name.textContent = item.name;

    const size = document.createElement('span');
    size.className = 'file-size';
    size.textContent = item.type === 'DIR' ? '<DIR>' : formatBytes(item.size);

    const status = document.createElement('span');
    status.className = 'file-status-badge';
    status.textContent = item.status === 'MISSING' ? '404 MISSING' : 'OK';

    row.append(tag, name, size, status);

    row.addEventListener('click', () => {
      selectItem(item);
    });
    row.addEventListener('dblclick', () => {
      openItem(item);
    });

    return row;
  }

  function renderFileList() {
    const dir = getCurrentDirNode();
    const { folders, files, all } = getFilteredSortedChildren();
    dom.fileListContainer.replaceChildren();
    dom.dirItemCount.textContent = `${all.length} ITEM${all.length === 1 ? '' : 'S'}`;

    if (!dir.children || dir.children.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const title = document.createElement('p');
      title.className = 'empty-icon';
      title.textContent = '[ EMPTY DIRECTORY ]';
      const msg = document.createElement('p');
      msg.textContent = 'No files or subdirectories exist in this sector.';
      empty.append(title, msg);
      dom.fileListContainer.appendChild(empty);
      return;
    }

    if (all.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const title = document.createElement('p');
      title.className = 'empty-icon';
      title.textContent = '[ NO MATCHING FILES ]';
      const msg = document.createElement('p');
      msg.textContent = 'Adjust your search query or filters to view directory entries.';
      empty.append(title, msg);
      dom.fileListContainer.appendChild(empty);
      return;
    }

    if (folders.length > 0) {
      const label = document.createElement('div');
      label.className = 'file-list-section-label';
      label.textContent = `DIRECTORIES (${folders.length})`;
      dom.fileListContainer.appendChild(label);
      folders.forEach((folder) => {
        dom.fileListContainer.appendChild(createFileRowElement(folder));
      });
    }

    if (files.length > 0) {
      const label = document.createElement('div');
      label.className = 'file-list-section-label';
      label.textContent = `FILES (${files.length})`;
      dom.fileListContainer.appendChild(label);
      files.forEach((file) => {
        dom.fileListContainer.appendChild(createFileRowElement(file));
      });
    }
  }

  function selectItem(item) {
    state.selectedItemId = item.id;
    renderFileList();
    renderPreview(item);
    addLog(
      item.status === 'MISSING' ? 'ERR' : 'INFO',
      `Selected ${item.type === 'DIR' ? 'directory' : 'file'}: ${getPathString()}/${item.name}`
    );
    playSfx(item.status === 'MISSING' ? 'error' : 'click');
  }

  function openItem(item) {
    if (item.type === 'DIR') {
      navigateToPath([...state.currentPath, item.name], 'open');
    } else {
      selectItem(item);
    }
  }

  function clearPreview() {
    state.selectedItemId = null;
    dom.btnClosePreview.classList.add('hidden');
    dom.filePreviewContent.replaceChildren();

    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const icon = document.createElement('p');
    icon.className = 'empty-icon';
    icon.textContent = '[ NO FILE SELECTED ]';
    const desc = document.createElement('p');
    desc.textContent = 'Select a file from the directory listing to inspect metadata and preview contents.';
    empty.append(icon, desc);
    dom.filePreviewContent.appendChild(empty);
    renderFileList();
  }

  function renderPreview(item) {
    dom.btnClosePreview.classList.remove('hidden');
    dom.filePreviewContent.replaceChildren();

    const metaGrid = document.createElement('div');
    metaGrid.className = 'preview-meta-grid';

    const metaEntries = [
      ['FILE NAME', item.name],
      ['TYPE / EXT', item.type === 'DIR' ? 'DIRECTORY' : `${item.type} (.${item.extension})`],
      ['SIZE', item.type === 'DIR' ? '<DIR>' : `${formatBytes(item.size)} (${item.size} bytes)`],
      ['MODIFIED', item.modified],
      ['AVAILABILITY', item.status === 'MISSING' ? 'MISSING (404)' : 'AVAILABLE (OK)']
    ];

    metaEntries.forEach(([label, value]) => {
      const box = document.createElement('div');
      box.className = 'preview-meta-item';
      const lbl = document.createElement('span');
      lbl.className = 'preview-meta-label';
      lbl.textContent = label;
      const val = document.createElement('span');
      val.textContent = value;
      if (label === 'AVAILABILITY') {
        val.className = item.status === 'MISSING' ? 'text-error' : 'text-success';
      }
      box.append(lbl, val);
      metaGrid.appendChild(box);
    });

    dom.filePreviewContent.appendChild(metaGrid);

    if (item.type === 'DIR') {
      const info = document.createElement('div');
      info.className = 'preview-info-box';
      const p = document.createElement('p');
      p.textContent = `Directory "${item.name}" contains ${(item.children || []).length} item(s).`;
      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'btn btn-sm btn-primary';
      openBtn.textContent = `OPEN ${item.name} >`;
      openBtn.addEventListener('click', () => openItem(item));
      info.append(p, openBtn);
      dom.filePreviewContent.appendChild(info);
      return;
    }

    if (item.status === 'MISSING') {
      const errBox = document.createElement('div');
      errBox.className = 'preview-error-box';
      const h3 = document.createElement('h3');
      h3.textContent = 'ERROR 404 — SECTOR DATA MISSING';
      const p = document.createElement('p');
      p.textContent =
        `The file "${item.name}" is listed in the directory allocation table, ` +
        'but its data sectors could not be recovered from DISK B.';
      errBox.append(h3, p);
      dom.filePreviewContent.appendChild(errBox);
      return;
    }

    if (item.content !== null && item.content !== undefined) {
      const pre = document.createElement('pre');
      pre.className = 'preview-content-box';
      pre.textContent = item.content;
      dom.filePreviewContent.appendChild(pre);
    } else {
      const info = document.createElement('div');
      info.className = 'preview-info-box';
      const p = document.createElement('p');
      p.textContent =
        `Preview unavailable for binary/unsupported file type (.${item.extension}). ` +
        'File header and size metadata remain intact.';
      info.appendChild(p);
      dom.filePreviewContent.appendChild(info);
    }
  }

  /* ------------------------------------------------------------------------
     10. INTERACTIVE COMMAND TERMINAL
     ------------------------------------------------------------------------ */
  function appendTerminalLine(text, cls = '') {
    const line = document.createElement('div');
    line.className = `term-line ${cls}`.trim();
    line.textContent = text;
    dom.terminalOutput.appendChild(line);
    dom.terminalOutput.scrollTop = dom.terminalOutput.scrollHeight;
  }

  function initTerminalWelcome() {
    dom.terminalOutput.replaceChildren();
    appendTerminalLine('VFS-SHELL v1.94 — INSERT DISK 404 RECOVERY TERMINAL', 'is-muted');
    appendTerminalLine('Type HELP to list supported commands.', 'is-muted');
    appendTerminalLine('');
  }

  function renderTreeLines(node = VFS_ROOT, prefix = '', isLast = true, isRoot = true) {
    const statusTag = node.status === 'MISSING' ? ' [404 MISSING]' : '';
    const typeTag = node.type === 'DIR' ? '/' : '';
    if (isRoot) {
      appendTerminalLine(`${node.name}/`);
    } else {
      const connector = isLast ? '└── ' : '├── ';
      appendTerminalLine(
        `${prefix}${connector}${node.name}${typeTag}${statusTag}`,
        node.status === 'MISSING' ? 'is-error' : ''
      );
    }

    if (node.children && node.children.length > 0) {
      const nextPrefix = isRoot ? '' : prefix + (isLast ? '    ' : '│   ');
      node.children.forEach((child, index) => {
        const childIsLast = index === node.children.length - 1;
        renderTreeLines(child, nextPrefix, childIsLast, false);
      });
    }
  }

  function processTerminalCommand(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    appendTerminalLine(`B:\\${state.currentPath.join('\\')}> ${trimmed}`, 'is-cmd');
    state.terminalHistory.unshift(trimmed);
    state.terminalHistoryIndex = -1;
    addLog('INFO', `Terminal command executed: ${trimmed}`);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toUpperCase();
    const arg = parts.slice(1).join(' ');

    switch (cmd) {
      case 'HELP':
        appendTerminalLine('SUPPORTED COMMANDS:', 'is-success');
        appendTerminalLine('  HELP       - Display available commands');
        appendTerminalLine('  DIR / LS   - List files and directories in current path');
        appendTerminalLine('  PWD        - Print current working directory');
        appendTerminalLine('  CD HOME    - Navigate to /ROOT/HOME');
        appendTerminalLine('  CD ROOT    - Navigate to /ROOT');
        appendTerminalLine('  CD ..      - Navigate to parent directory');
        appendTerminalLine('  CD <DIR>   - Open subdirectory');
        appendTerminalLine('  TREE       - Display full virtual directory hierarchy');
        appendTerminalLine('  STATUS     - Display disk and recovery system status');
        appendTerminalLine('  SCAN       - Start simulated disk diagnostic scan');
        appendTerminalLine('  HISTORY    - Show previously entered commands');
        appendTerminalLine('  CLEAR      - Clear terminal output');
        appendTerminalLine('  EXIT       - Return to main recovery interface');
        break;

      case 'PWD':
        appendTerminalLine(getPathString());
        break;

      case 'DIR':
      case 'LS': {
        const dir = getCurrentDirNode();
        const children = dir.children || [];
        appendTerminalLine(`Directory of ${getPathString()}`, 'is-muted');
        if (children.length === 0) {
          appendTerminalLine('  <EMPTY DIRECTORY>', 'is-muted');
        } else {
          children.forEach((item) => {
            const kind = item.type === 'DIR' ? '<DIR>' : item.type.padEnd(5, ' ');
            const size = item.type === 'DIR' ? '      ' : formatBytes(item.size).padStart(7, ' ');
            const flag = item.status === 'MISSING' ? ' [404 MISSING]' : ' [OK]';
            appendTerminalLine(
              `  ${kind}  ${size}  ${item.name}${flag}`,
              item.status === 'MISSING' ? 'is-error' : ''
            );
          });
        }
        break;
      }

      case 'CD': {
        if (!arg) {
          appendTerminalLine(`Current directory: ${getPathString()}`);
          break;
        }
        const target = arg.toUpperCase();
        if (target === 'HOME' || target === '~') {
          navigateHome();
          appendTerminalLine(`Moved to ${getPathString()}`, 'is-success');
        } else if (target === 'ROOT' || target === '/') {
          navigateRoot();
          appendTerminalLine(`Moved to ${getPathString()}`, 'is-success');
        } else if (target === '..') {
          if (navigateUp()) {
            appendTerminalLine(`Moved to ${getPathString()}`, 'is-success');
          } else {
            appendTerminalLine('Already at /ROOT directory.', 'is-error');
          }
        } else {
          const dir = getCurrentDirNode();
          const match = (dir.children || []).find(
            (c) => c.type === 'DIR' && c.name.toUpperCase() === target
          );
          if (match) {
            navigateToPath([...state.currentPath, match.name], 'terminal');
            appendTerminalLine(`Moved to ${getPathString()}`, 'is-success');
          } else {
            appendTerminalLine(`ERR: Directory "${arg}" not found in ${getPathString()}.`, 'is-error');
            addLog('ERR', `Terminal CD failed: "${arg}" not found.`);
            playSfx('error');
          }
        }
        break;
      }

      case 'TREE':
        renderTreeLines();
        break;

      case 'STATUS': {
        const stats = collectAllVfsNodes();
        const missingCount = stats.files.filter((f) => f.node.status === 'MISSING').length;
        appendTerminalLine('SYSTEM STATUS:', 'is-success');
        appendTerminalLine('  DEVICE       : DISK B (LOST_DISK_1994)');
        appendTerminalLine('  MODE         : SIDE B RECOVERY (READ-ONLY)');
        appendTerminalLine(`  CURRENT PATH : ${getPathString()}`);
        appendTerminalLine(`  FILES INDEXED: ${stats.files.length} (${missingCount} MISSING)`);
        appendTerminalLine(`  SCAN STATE   : ${state.scan.running ? 'RUNNING' : state.scan.lastResult ? 'COMPLETED' : 'NOT RUN'}`);
        break;
      }

      case 'SCAN':
        if (state.scan.running) {
          appendTerminalLine('ERR: A diagnostic scan is already in progress.', 'is-error');
        } else {
          appendTerminalLine('Initiating simulated disk diagnostic scan...', 'is-success');
          switchTab('diagnostics');
          startDiskScan();
        }
        break;

      case 'HISTORY':
        if (state.terminalHistory.length === 0) {
          appendTerminalLine('No command history recorded.', 'is-muted');
        } else {
          [...state.terminalHistory].reverse().forEach((h, i) => {
            appendTerminalLine(`  ${i + 1}. ${h}`);
          });
        }
        break;

      case 'CLEAR':
        dom.terminalOutput.replaceChildren();
        break;

      case 'EXIT':
        appendTerminalLine('Returning to File Explorer...', 'is-muted');
        switchTab('explorer');
        break;

      default:
        appendTerminalLine(
          `ERR: Unknown command "${cmd}". Type HELP for a list of valid commands.`,
          'is-error'
        );
        addLog('ERR', `Unknown terminal command: "${cmd}".`);
        playSfx('error');
    }
  }

  /* ------------------------------------------------------------------------
     11. DISK DIAGNOSTIC SCANNER & RECOVERY REPORT
     ------------------------------------------------------------------------ */
  function startDiskScan() {
    if (state.scan.running) {
      addLog('ERR', 'Ignored scan request: scan already running.');
      playSfx('error');
      return;
    }

    const collected = collectAllVfsNodes();
    const queue = [
      ...collected.dirs.map((d) => ({ kind: 'DIR', label: getPathString(d.path), node: d.node })),
      ...collected.files.map((f) => ({ kind: 'FILE', label: getPathString(f.path), node: f.node }))
    ];

    state.scan.running = true;
    state.scan.cancelled = false;
    dom.btnStartScan.disabled = true;
    dom.btnStartScanHero.disabled = true;
    dom.btnCancelScan.disabled = false;
    dom.scanStateBadge.textContent = 'SCANNING...';
    dom.systemStatusText.textContent = 'DIAGNOSTIC SCAN ACTIVE';
    dom.scanResultBanner.classList.add('hidden');
    dom.scanResultBanner.classList.remove('is-cancelled');

    let idx = 0;
    let totalFiles = 0;
    let availableFiles = 0;
    let missingFiles = 0;
    let dirsVerified = 0;
    const missingPaths = [];

    dom.metricTotalFiles.textContent = '0';
    dom.metricAvailableFiles.textContent = '0';
    dom.metricMissingFiles.textContent = '0';
    dom.metricDirsVerified.textContent = '0';

    addLog('INFO', 'Started simulated disk diagnostic scan on DISK B.');
    announce('Disk diagnostic scan started.');

    const stepMs = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 40 : 180;

    state.scan.timerId = setInterval(() => {
      if (state.scan.cancelled) {
        clearInterval(state.scan.timerId);
        return;
      }

      if (idx >= queue.length) {
        clearInterval(state.scan.timerId);
        finishDiskScan({
          totalFiles,
          availableFiles,
          missingFiles,
          dirsVerified,
          missingPaths,
          timestamp: new Date().toLocaleString()
        });
        return;
      }

      const item = queue[idx];
      idx += 1;
      const pct = Math.round((idx / queue.length) * 100);

      dom.scanCurrentTarget.textContent = `CHECKING ${item.kind}: ${item.label}`;
      dom.scanPercent.textContent = `${pct}%`;
      dom.scanProgressFill.style.width = `${pct}%`;
      dom.scanProgressbar.setAttribute('aria-valuenow', String(pct));

      if (item.kind === 'DIR') {
        dirsVerified += 1;
        dom.metricDirsVerified.textContent = String(dirsVerified);
      } else {
        totalFiles += 1;
        if (item.node.status === 'MISSING') {
          missingFiles += 1;
          missingPaths.push(item.label);
        } else {
          availableFiles += 1;
        }
        dom.metricTotalFiles.textContent = String(totalFiles);
        dom.metricAvailableFiles.textContent = String(availableFiles);
        dom.metricMissingFiles.textContent = String(missingFiles);
      }
      playSfx('scan');
    }, stepMs);
  }

  function cancelDiskScan() {
    if (!state.scan.running) return;
    state.scan.cancelled = true;
    state.scan.running = false;
    clearInterval(state.scan.timerId);

    dom.btnStartScan.disabled = false;
    dom.btnStartScanHero.disabled = false;
    dom.btnCancelScan.disabled = true;
    dom.scanStateBadge.textContent = 'CANCELLED';
    dom.systemStatusText.textContent = 'RECOVERY MODE ACTIVE';
    dom.scanCurrentTarget.textContent = 'SCAN CANCELLED BY USER.';

    dom.scanResultBanner.textContent = 'Diagnostic scan was cancelled before completion. Partial counts are not saved to a report.';
    dom.scanResultBanner.classList.remove('hidden');
    dom.scanResultBanner.classList.add('is-cancelled');

    addLog('ERR', 'Disk diagnostic scan cancelled by user.');
    announce('Disk diagnostic scan cancelled.');
    playSfx('error');
  }

  function finishDiskScan(result) {
    state.scan.running = false;
    state.scan.lastResult = result;

    dom.btnStartScan.disabled = false;
    dom.btnStartScanHero.disabled = false;
    dom.btnCancelScan.disabled = true;
    dom.scanStateBadge.textContent = 'COMPLETE';
    dom.systemStatusText.textContent = 'RECOVERY MODE ACTIVE';
    dom.scanCurrentTarget.textContent = 'DIAGNOSTIC SCAN COMPLETE.';

    dom.scanResultBanner.textContent =
      `Scan complete: ${result.totalFiles} files scanned, ` +
      `${result.availableFiles} available, ${result.missingFiles} missing (404). ` +
      `Recovery report is ready.`;
    dom.scanResultBanner.classList.remove('hidden', 'is-cancelled');

    addLog(
      'OK',
      `Diagnostic scan complete: ${result.availableFiles}/${result.totalFiles} files available, ${result.missingFiles} missing.`
    );
    announce('Disk diagnostic scan complete. Recovery report generated.');
    playSfx('success');
    renderReportSection();
  }

  function buildReportText(result) {
    const missingList =
      result.missingPaths.length > 0
        ? result.missingPaths.map((p) => `  - ${p} [404 MISSING]`).join('\n')
        : '  - None';

    return [
      '====================================================================',
      'INSERT DISK 404 — THE LOST DISK',
      'SIMULATED RECOVERY DIAGNOSTIC REPORT',
      '====================================================================',
      `Project Name             : INSERT DISK 404 — THE LOST DISK`,
      `Scan Date & Time         : ${result.timestamp}`,
      `Disk Identifier          : DISK B: (VOLUME: LOST_DISK_1994 / VFS-16)`,
      `Total Files Scanned      : ${result.totalFiles}`,
      `Available Files          : ${result.availableFiles}`,
      `Missing Files (404)      : ${result.missingFiles}`,
      `Directories Verified     : ${result.dirsVerified}`,
      `Disk Status              : DEGRADED (${result.missingFiles} MISSING RECORDS)`,
      `Recovery Simulation      : COMPLETE (READ-ONLY VIRTUAL MOUNT)`,
      '--------------------------------------------------------------------',
      'MISSING FILE RECORDS:',
      missingList,
      '--------------------------------------------------------------------',
      'DIAGNOSTIC SUMMARY:',
      `Out of ${result.totalFiles} virtual file records inspected across`,
      `${result.dirsVerified} directories, ${result.availableFiles} file(s) remain intact and`,
      `accessible, while ${result.missingFiles} file(s) returned simulated 404 sector errors.`,
      'Note: This report reflects simulated virtual file system data only.',
      '===================================================================='
    ].join('\n');
  }

  function renderReportSection() {
    const res = state.scan.lastResult;
    if (!res) return;

    dom.reportStatusBadge.textContent = 'READY';
    dom.reportPlaceholder.classList.add('hidden');
    dom.reportReadyArea.classList.remove('hidden');

    dom.reportSummaryPreview.replaceChildren();
    const lines = [
      `SCAN TIME: ${res.timestamp}`,
      `DISK: LOST_DISK_1994 (DISK B)`,
      `FILES: ${res.totalFiles} SCANNED | ${res.availableFiles} OK | ${res.missingFiles} MISSING`,
      `STATUS: DEGRADED — RECOVERY SIMULATION COMPLETE`
    ];
    lines.forEach((line) => {
      const div = document.createElement('div');
      div.textContent = line;
      dom.reportSummaryPreview.appendChild(div);
    });
  }

  function openReportModal() {
    if (!state.scan.lastResult) return;
    dom.reportModalBody.textContent = buildReportText(state.scan.lastResult);
    dom.reportModal.classList.remove('hidden');
    dom.btnCloseModal.focus();
    playSfx('click');
  }

  function closeReportModal() {
    dom.reportModal.classList.add('hidden');
  }

  function downloadReportTxt() {
    if (!state.scan.lastResult) return;
    const text = buildReportText(state.scan.lastResult);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'insert-disk-404-recovery-report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    addLog('OK', 'Downloaded recovery report as insert-disk-404-recovery-report.txt.');
    playSfx('success');
  }

  function printReport() {
    if (!state.scan.lastResult) return;
    openReportModal();
    setTimeout(() => window.print(), 100);
  }

  /* ------------------------------------------------------------------------
     12. SETTINGS (THEME, SOUND, CRT FX)
     ------------------------------------------------------------------------ */
  function toggleTheme() {
    state.theme = state.theme === 'amber' ? 'green' : 'amber';
    document.documentElement.setAttribute('data-theme', state.theme);
    dom.themeToggleBtn.textContent = `THEME: ${state.theme.toUpperCase()}`;
    dom.themeToggleBtn.setAttribute('aria-pressed', String(state.theme === 'green'));
    addLog('INFO', `Display phosphor theme switched to ${state.theme.toUpperCase()}.`);
    playSfx('click');
  }

  function toggleSound() {
    state.sfxEnabled = !state.sfxEnabled;
    dom.soundToggleBtn.textContent = `SFX: ${state.sfxEnabled ? 'ON' : 'OFF'}`;
    dom.soundToggleBtn.setAttribute('aria-pressed', String(state.sfxEnabled));
    addLog('INFO', `Retro speaker SFX ${state.sfxEnabled ? 'enabled' : 'muted'}.`);
    if (state.sfxEnabled) playSfx('success');
  }

  function toggleFx() {
    state.fxEnabled = !state.fxEnabled;
    document.documentElement.setAttribute('data-fx', state.fxEnabled ? 'on' : 'off');
    dom.fxToggleBtn.textContent = `CRT FX: ${state.fxEnabled ? 'ON' : 'REDUCED'}`;
    dom.fxToggleBtn.setAttribute('aria-pressed', String(state.fxEnabled));
    addLog('INFO', `CRT visual effects set to ${state.fxEnabled ? 'ON' : 'REDUCED'}.`);
    playSfx('click');
  }

  /* ------------------------------------------------------------------------
     13. RENDER ALL & EVENT BINDINGS
     ------------------------------------------------------------------------ */
  function renderAll() {
    renderBreadcrumbs();
    renderFileList();
  }

  function isTypingTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function bindEvents() {
    // Boot skip
    dom.skipBootBtn.addEventListener('click', () => completeBoot(true));

    // Top bar settings
    dom.themeToggleBtn.addEventListener('click', toggleTheme);
    dom.soundToggleBtn.addEventListener('click', toggleSound);
    dom.fxToggleBtn.addEventListener('click', toggleFx);
    dom.rebootBtn.addEventListener('click', () => {
      if (state.scan.running) cancelDiskScan();
      runBootSequence();
    });

    // Hero actions
    dom.btnListFiles.addEventListener('click', () => switchTab('explorer'));
    dom.btnStartScanHero.addEventListener('click', () => {
      switchTab('diagnostics');
      startDiskScan();
    });
    dom.btnOpenHome.addEventListener('click', () => {
      switchTab('explorer');
      navigateHome();
    });
    dom.btnOpenTerminal.addEventListener('click', () => switchTab('terminal'));

    // Tabs
    dom.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const name = tab.id.replace('tab-', '');
        switchTab(name);
      });
    });

    // Explorer navigation & filters
    dom.btnNavUp.addEventListener('click', navigateUp);
    dom.btnNavRoot.addEventListener('click', navigateRoot);
    dom.btnNavHome.addEventListener('click', navigateHome);
    dom.btnClosePreview.addEventListener('click', clearPreview);

    dom.fileSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderFileList();
    });
    dom.filterTypeSelect.addEventListener('change', (e) => {
      state.filterType = e.target.value;
      renderFileList();
    });
    dom.filterStatusSelect.addEventListener('change', (e) => {
      state.filterStatus = e.target.value;
      renderFileList();
    });
    dom.sortBySelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderFileList();
    });

    // Terminal
    dom.terminalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = dom.terminalInput.value;
      dom.terminalInput.value = '';
      processTerminalCommand(val);
    });

    dom.terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (state.terminalHistory.length === 0) return;
        state.terminalHistoryIndex = Math.min(
          state.terminalHistoryIndex + 1,
          state.terminalHistory.length - 1
        );
        dom.terminalInput.value = state.terminalHistory[state.terminalHistoryIndex];
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (state.terminalHistoryIndex <= 0) {
          state.terminalHistoryIndex = -1;
          dom.terminalInput.value = '';
        } else {
          state.terminalHistoryIndex -= 1;
          dom.terminalInput.value = state.terminalHistory[state.terminalHistoryIndex];
        }
      }
    });

    dom.btnTermHelp.addEventListener('click', () => processTerminalCommand('HELP'));
    dom.btnTermClear.addEventListener('click', () => processTerminalCommand('CLEAR'));

    // Diagnostics & Report
    dom.btnStartScan.addEventListener('click', startDiskScan);
    dom.btnCancelScan.addEventListener('click', cancelDiskScan);
    dom.btnViewReport.addEventListener('click', openReportModal);
    dom.btnDownloadReport.addEventListener('click', downloadReportTxt);
    dom.btnPrintReport.addEventListener('click', printReport);

    // Logs
    dom.btnClearLogs.addEventListener('click', () => {
      state.logs = [];
      renderLogs();
      playSfx('click');
    });

    // Modal
    dom.btnCloseModal.addEventListener('click', closeReportModal);
    dom.btnModalCloseBottom.addEventListener('click', closeReportModal);
    dom.btnModalDownload.addEventListener('click', downloadReportTxt);
    dom.btnModalPrint.addEventListener('click', printReport);
    dom.reportModal.addEventListener('click', (e) => {
      if (e.target === dom.reportModal) closeReportModal();
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      // During boot: Space / Enter / Escape skips boot
      if (!state.bootCompleted) {
        if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
          e.preventDefault();
          completeBoot(true);
        }
        return;
      }

      // Ctrl + L: Focus terminal
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        switchTab('terminal');
        return;
      }

      // Escape: Close modal or clear preview
      if (e.key === 'Escape') {
        if (!dom.reportModal.classList.contains('hidden')) {
          closeReportModal();
          return;
        }
        if (state.selectedItemId) {
          clearPreview();
        }
        return;
      }

      // Skip navigation shortcuts when typing in inputs/selects
      if (isTypingTarget(document.activeElement)) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        if (state.activeTab === 'explorer') navigateUp();
        return;
      }

      if (e.key === 'Home') {
        e.preventDefault();
        switchTab('explorer');
        navigateHome();
        return;
      }

      if (state.activeTab === 'explorer' && (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'Enter')) {
        const { all } = getFilteredSortedChildren();
        if (all.length === 0) return;

        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const currentIndex = all.findIndex((item) => item.id === state.selectedItemId);
          let nextIndex = 0;
          if (e.key === 'ArrowDown') {
            nextIndex = currentIndex < all.length - 1 ? currentIndex + 1 : 0;
          } else {
            nextIndex = currentIndex > 0 ? currentIndex - 1 : all.length - 1;
          }
          selectItem(all[nextIndex]);
        } else if (e.key === 'Enter' && state.selectedItemId) {
          const selected = all.find((item) => item.id === state.selectedItemId);
          if (selected) {
            e.preventDefault();
            openItem(selected);
          }
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     14. INITIALIZATION
     ------------------------------------------------------------------------ */
  bindEvents();
  runBootSequence();
})();
