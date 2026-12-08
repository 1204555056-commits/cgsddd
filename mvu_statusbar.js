/**
 * SillyTavern MVU 前端状态栏 (jsDelivr 单文件加载版)
 * 用法：上传至公开 GitHub 仓库后，在酒馆正则 HTML 中通过 <script src="https://testingcf.jsdelivr.net/gh/用户名/仓库名@分支或Tag/mvu_statusbar.js"></script> 引入
 */
(function () {
  function mountMvuStatusbar() {
    if (document.getElementById('mvu-shell')) return;

    var styleEl = document.createElement('style');
    styleEl.id = 'mvu-statusbar-styles';
    styleEl.textContent = ":root {\n      --bg-root: #f5f4f0;\n      --bg-card: #ffffff;\n      --bg-subtle: #faf9f6;\n      --bg-hover: #f0eee8;\n      --bg-active: #e8e4da;\n      --border-light: #e4e1d8;\n      --border-strong: #cbc6b8;\n      --text-main: #22252a;\n      --text-secondary: #5a6069;\n      --text-muted: #8a9099;\n      --accent: #3b5b7e;\n      --accent-soft: rgba(59, 91, 126, 0.1);\n      --gold: #9a7228;\n      --gold-soft: rgba(154, 114, 40, 0.12);\n      --green: #2f7a54;\n      --green-soft: rgba(47, 122, 84, 0.12);\n      --red: #b53d35;\n      --red-soft: rgba(181, 61, 53, 0.11);\n      --purple: #6e4a8a;\n      --purple-soft: rgba(110, 74, 138, 0.11);\n      --radius-sm: 4px;\n      --radius-md: 6px;\n      --radius-lg: 8px;\n      --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.04);\n    }\n\n    * {\n      box-sizing: border-box;\n      margin: 0;\n      padding: 0;\n    }\n\n    body {\n      width: 100%;\n      background: transparent;\n      color: var(--text-main);\n      font-family: \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Noto Sans SC\", system-ui, -apple-system, sans-serif;\n      font-size: 13px;\n      line-height: 1.55;\n      overflow-x: hidden;\n    }\n\n    .mvu-shell {\n      width: 100%;\n      background: var(--bg-root);\n      border: 1px solid var(--border-strong);\n      border-radius: var(--radius-lg);\n      overflow: hidden;\n      box-shadow: var(--shadow-sm);\n    }\n\n    /* Preview Banner (hidden in SillyTavern) */\n    .preview-banner {\n      display: none;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      padding: 6px 12px;\n      background: #2b333e;\n      color: #e5e9f0;\n      font-size: 12px;\n    }\n    .preview-banner.visible {\n      display: flex;\n    }\n    .preview-actions {\n      display: flex;\n      gap: 6px;\n    }\n    .preview-btn {\n      background: rgba(255, 255, 255, 0.12);\n      color: #fff;\n      border: 1px solid rgba(255, 255, 255, 0.25);\n      border-radius: var(--radius-sm);\n      padding: 2px 8px;\n      font-size: 11px;\n      cursor: pointer;\n    }\n    .preview-btn:hover {\n      background: rgba(255, 255, 255, 0.22);\n    }\n\n    /* Top World Status Header */\n    .top-bar {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px 14px;\n      padding: 10px 14px;\n      background: var(--bg-card);\n      border-bottom: 1px solid var(--border-light);\n    }\n\n    .world-info-group {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 8px 16px;\n      flex: 1;\n      min-width: 0;\n    }\n\n    .world-pill {\n      display: inline-flex;\n      align-items: center;\n      gap: 6px;\n      font-size: 12.5px;\n      color: var(--text-main);\n      min-width: 0;\n    }\n\n    .world-pill-label {\n      color: var(--text-muted);\n      font-size: 11.5px;\n      flex-shrink: 0;\n    }\n\n    .world-pill-val {\n      font-weight: 600;\n      word-break: break-all;\n    }\n\n    .shell-toggle-btn {\n      background: var(--bg-subtle);\n      color: var(--text-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      padding: 4px 10px;\n      font-size: 12px;\n      cursor: pointer;\n      flex-shrink: 0;\n      transition: background 0.15s, color 0.15s;\n    }\n    .shell-toggle-btn:hover {\n      background: var(--bg-hover);\n      color: var(--text-main);\n    }\n\n    .mvu-body.collapsed {\n      display: none;\n    }\n\n    /* Primary Tabs */\n    .main-nav {\n      display: flex;\n      background: var(--bg-subtle);\n      border-bottom: 1px solid var(--border-light);\n      overflow-x: auto;\n    }\n\n    .main-tab-btn {\n      flex: 1;\n      min-width: 90px;\n      padding: 9px 12px;\n      background: transparent;\n      border: none;\n      border-bottom: 2px solid transparent;\n      color: var(--text-secondary);\n      font-size: 13px;\n      font-weight: 600;\n      cursor: pointer;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      transition: all 0.15s;\n      white-space: nowrap;\n    }\n\n    .main-tab-btn:hover {\n      background: var(--bg-hover);\n      color: var(--text-main);\n    }\n\n    .main-tab-btn.active {\n      background: var(--bg-card);\n      color: var(--accent);\n      border-bottom-color: var(--accent);\n    }\n\n    .tab-count {\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      padding: 0 6px;\n      min-width: 18px;\n      height: 17px;\n      border-radius: 99px;\n      background: rgba(0, 0, 0, 0.06);\n      color: var(--text-secondary);\n      font-size: 11px;\n      font-weight: 500;\n    }\n    .main-tab-btn.active .tab-count,\n    .sub-tab-btn.active .tab-count {\n      background: var(--accent-soft);\n      color: var(--accent);\n    }\n\n    /* Sub Tabs */\n    .sub-nav {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      padding: 8px 14px;\n      background: var(--bg-card);\n      border-bottom: 1px solid var(--border-light);\n    }\n\n    .sub-tabs-left {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 6px;\n    }\n\n    .sub-tab-btn {\n      padding: 5px 11px;\n      background: var(--bg-subtle);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      color: var(--text-secondary);\n      font-size: 12.5px;\n      cursor: pointer;\n      display: inline-flex;\n      align-items: center;\n      gap: 5px;\n      transition: all 0.15s;\n    }\n\n    .sub-tab-btn:hover {\n      background: var(--bg-hover);\n      color: var(--text-main);\n    }\n\n    .sub-tab-btn.active {\n      background: var(--accent-soft);\n      border-color: var(--accent);\n      color: var(--accent);\n      font-weight: 600;\n    }\n\n    .bulk-actions {\n      display: flex;\n      gap: 6px;\n    }\n\n    .mini-action-btn {\n      padding: 3px 8px;\n      background: var(--bg-subtle);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      color: var(--text-secondary);\n      font-size: 11.5px;\n      cursor: pointer;\n    }\n    .mini-action-btn:hover {\n      background: var(--bg-hover);\n      color: var(--text-main);\n    }\n\n    /* Panel Container */\n    .tab-panel {\n      display: none;\n    }\n    .tab-panel.active {\n      display: block;\n    }\n\n    .panel-inner {\n      padding: 14px;\n    }\n\n    /* Protagonist Panel */\n    .protag-grid {\n      display: grid;\n      grid-template-columns: 150px 1fr;\n      gap: 16px;\n      align-items: start;\n    }\n\n    @media (max-width: 540px) {\n      .protag-grid {\n        grid-template-columns: 1fr;\n      }\n      .avatar-box {\n        max-width: 160px;\n        margin: 0 auto;\n      }\n    }\n\n    .avatar-box {\n      width: 100%;\n      aspect-ratio: 3 / 4;\n      background: var(--bg-subtle);\n      border: 1px solid var(--border-strong);\n      border-radius: var(--radius-md);\n      position: relative;\n      overflow: hidden;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n    }\n\n    .avatar-box img {\n      width: 100%;\n      height: 100%;\n      object-fit: cover;\n      display: block;\n    }\n\n    .avatar-placeholder {\n      color: var(--text-muted);\n      font-size: 12px;\n      text-align: center;\n      padding: 10px;\n    }\n\n    .avatar-edit-btn {\n      position: absolute;\n      right: 6px;\n      bottom: 6px;\n      background: rgba(34, 37, 42, 0.75);\n      color: #fff;\n      border: 1px solid rgba(255, 255, 255, 0.3);\n      border-radius: var(--radius-sm);\n      padding: 3px 8px;\n      font-size: 11px;\n      cursor: pointer;\n    }\n    .avatar-edit-btn:hover {\n      background: rgba(34, 37, 42, 0.92);\n    }\n\n    .protag-info-card {\n      background: var(--bg-card);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-md);\n      padding: 14px;\n      display: flex;\n      flex-direction: column;\n      gap: 12px;\n    }\n\n    .protag-header-row {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      padding-bottom: 10px;\n      border-bottom: 1px dashed var(--border-light);\n    }\n\n    .protag-name {\n      font-size: 18px;\n      font-weight: 700;\n      color: var(--text-main);\n    }\n\n    .soul-badge {\n      display: inline-flex;\n      align-items: center;\n      padding: 3px 10px;\n      border-radius: var(--radius-sm);\n      background: var(--gold-soft);\n      color: var(--gold);\n      border: 1px solid rgba(154, 114, 40, 0.3);\n      font-size: 12.5px;\n      font-weight: 600;\n    }\n\n    .outfit-slots {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 6px;\n      margin-top: 6px;\n    }\n\n    .outfit-chip {\n      background: var(--bg-subtle);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      padding: 4px 8px;\n      font-size: 12px;\n      color: var(--text-main);\n    }\n\n    .outfit-chip-label {\n      color: var(--text-muted);\n      margin-right: 4px;\n    }\n\n    /* Nested Collapsible / Accordion System */\n    .fold-list {\n      display: flex;\n      flex-direction: column;\n      gap: 8px;\n    }\n\n    .fold-card {\n      background: var(--bg-card);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-md);\n      overflow: hidden;\n    }\n\n    .fold-card.level-2 {\n      background: var(--bg-subtle);\n      border-color: var(--border-light);\n    }\n\n    .fold-card.level-3 {\n      background: var(--bg-card);\n      border-style: dashed;\n    }\n\n    .fold-card.level-4 {\n      background: var(--bg-subtle);\n      border-style: dotted;\n    }\n\n    .fold-header {\n      width: 100%;\n      padding: 9px 12px;\n      background: transparent;\n      border: none;\n      text-align: left;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 10px;\n      color: var(--text-main);\n      font-size: 13px;\n      transition: background 0.12s;\n    }\n\n    .fold-header:hover {\n      background: var(--bg-hover);\n    }\n\n    .fold-title-wrap {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 6px 8px;\n      min-width: 0;\n      flex: 1;\n    }\n\n    .fold-arrow {\n      font-size: 11px;\n      color: var(--text-muted);\n      transition: transform 0.18s ease;\n      flex-shrink: 0;\n      width: 14px;\n      text-align: center;\n    }\n\n    .fold-card.open > .fold-header > .fold-title-wrap > .fold-arrow,\n    .fold-card.open > .fold-header > .fold-arrow {\n      transform: rotate(90deg);\n    }\n\n    .fold-title {\n      font-weight: 600;\n      word-break: break-word;\n    }\n\n    .fold-meta {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 6px;\n      flex-shrink: 0;\n    }\n\n    .fold-body {\n      display: none;\n      padding: 10px 12px 12px 12px;\n      border-top: 1px solid var(--border-light);\n      font-size: 12.5px;\n    }\n\n    .fold-card.open > .fold-body {\n      display: block;\n    }\n\n    /* Badges & Status Pills */\n    .badge {\n      display: inline-flex;\n      align-items: center;\n      padding: 1px 7px;\n      border-radius: var(--radius-sm);\n      font-size: 11px;\n      font-weight: 600;\n      border: 1px solid transparent;\n      white-space: nowrap;\n    }\n\n    .badge-neutral {\n      background: rgba(0, 0, 0, 0.05);\n      color: var(--text-secondary);\n      border-color: rgba(0, 0, 0, 0.08);\n    }\n    .badge-accent {\n      background: var(--accent-soft);\n      color: var(--accent);\n      border-color: rgba(59, 91, 126, 0.25);\n    }\n    .badge-green {\n      background: var(--green-soft);\n      color: var(--green);\n      border-color: rgba(47, 122, 84, 0.25);\n    }\n    .badge-gold {\n      background: var(--gold-soft);\n      color: var(--gold);\n      border-color: rgba(154, 114, 40, 0.28);\n    }\n    .badge-red {\n      background: var(--red-soft);\n      color: var(--red);\n      border-color: rgba(181, 61, 53, 0.28);\n    }\n    .badge-purple {\n      background: var(--purple-soft);\n      color: var(--purple);\n      border-color: rgba(110, 74, 138, 0.28);\n    }\n\n    /* Key-Value Grids & Text Blocks */\n    .kv-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n      gap: 6px 14px;\n      margin-bottom: 8px;\n    }\n\n    .kv-item {\n      display: flex;\n      align-items: baseline;\n      gap: 6px;\n      min-width: 0;\n    }\n\n    .kv-label {\n      color: var(--text-muted);\n      font-size: 12px;\n      flex-shrink: 0;\n    }\n\n    .kv-val {\n      color: var(--text-main);\n      font-weight: 500;\n      word-break: break-word;\n    }\n\n    .text-block {\n      background: var(--bg-subtle);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      padding: 8px 10px;\n      color: var(--text-main);\n      white-space: pre-wrap;\n      word-break: break-word;\n      line-height: 1.6;\n    }\n\n    .field-group {\n      margin-top: 8px;\n    }\n    .field-group:first-child {\n      margin-top: 0;\n    }\n\n    .field-title {\n      font-size: 12px;\n      font-weight: 600;\n      color: var(--text-secondary);\n      margin-bottom: 4px;\n    }\n\n    /* Progress Bars */\n    .bar-wrap {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      width: 100%;\n    }\n    .bar-track {\n      flex: 1;\n      height: 7px;\n      background: rgba(0, 0, 0, 0.08);\n      border-radius: 99px;\n      overflow: hidden;\n      position: relative;\n    }\n    .bar-fill {\n      height: 100%;\n      border-radius: 99px;\n      transition: width 0.25s ease;\n    }\n    .bar-num {\n      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n      font-size: 11.5px;\n      font-weight: 600;\n      min-width: 38px;\n      text-align: right;\n    }\n\n    .mini-bar-inline {\n      width: 54px;\n      height: 6px;\n      background: rgba(0, 0, 0, 0.09);\n      border-radius: 99px;\n      overflow: hidden;\n      display: inline-block;\n      vertical-align: middle;\n    }\n    .mini-bar-inline > span {\n      display: block;\n      height: 100%;\n      border-radius: 99px;\n    }\n\n    /* Spoiler Guard Banner for Conspiracies */\n    .spoiler-guard {\n      background: var(--bg-card);\n      border: 1px dashed var(--border-strong);\n      border-radius: var(--radius-md);\n      padding: 12px;\n      margin-bottom: 10px;\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n    }\n\n    /* Social Layout (Sidebar + Detail with Nested Folds) */\n    .social-layout {\n      display: grid;\n      grid-template-columns: 210px 1fr;\n      gap: 12px;\n      align-items: start;\n    }\n\n    @media (max-width: 640px) {\n      .social-layout {\n        grid-template-columns: 1fr;\n      }\n    }\n\n    .npc-sidebar {\n      background: var(--bg-card);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-md);\n      overflow: hidden;\n      display: flex;\n      flex-direction: column;\n    }\n\n    .npc-filter-box {\n      padding: 8px;\n      border-bottom: 1px solid var(--border-light);\n      background: var(--bg-subtle);\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n    }\n\n    .npc-search-input {\n      width: 100%;\n      padding: 5px 8px;\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      font-size: 12px;\n      background: var(--bg-card);\n      color: var(--text-main);\n    }\n\n    .npc-filter-pills {\n      display: flex;\n      gap: 4px;\n    }\n\n    .filter-pill-btn {\n      flex: 1;\n      padding: 3px 4px;\n      font-size: 11px;\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      background: var(--bg-card);\n      color: var(--text-secondary);\n      cursor: pointer;\n    }\n    .filter-pill-btn.active {\n      background: var(--accent);\n      border-color: var(--accent);\n      color: #fff;\n    }\n\n    .npc-list {\n      max-height: 460px;\n      overflow-y: auto;\n      display: flex;\n      flex-direction: column;\n    }\n\n    @media (max-width: 640px) {\n      .npc-list {\n        max-height: 175px;\n      }\n    }\n\n    .npc-item-btn {\n      width: 100%;\n      padding: 8px 10px;\n      background: transparent;\n      border: none;\n      border-bottom: 1px solid var(--border-light);\n      border-left: 3px solid transparent;\n      text-align: left;\n      cursor: pointer;\n      display: flex;\n      flex-direction: column;\n      gap: 3px;\n      transition: background 0.12s;\n    }\n    .npc-item-btn:last-child {\n      border-bottom: none;\n    }\n    .npc-item-btn:hover {\n      background: var(--bg-hover);\n    }\n    .npc-item-btn.active {\n      background: var(--bg-subtle);\n      border-left-color: var(--accent);\n    }\n\n    .npc-item-top {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 4px;\n    }\n    .npc-item-name {\n      font-weight: 600;\n      font-size: 13px;\n      color: var(--text-main);\n    }\n    .npc-item-sub {\n      font-size: 11px;\n      color: var(--text-muted);\n      white-space: nowrap;\n      overflow: hidden;\n      text-overflow: ellipsis;\n    }\n\n    .npc-detail-pane {\n      display: flex;\n      flex-direction: column;\n      gap: 10px;\n      min-width: 0;\n    }\n\n    .npc-summary-card {\n      background: var(--bg-card);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-md);\n      padding: 12px 14px;\n      display: flex;\n      flex-direction: column;\n      gap: 10px;\n    }\n\n    .npc-summary-head {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      padding-bottom: 8px;\n      border-bottom: 1px dashed var(--border-light);\n    }\n\n    .npc-title-group {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 8px;\n    }\n\n    .npc-main-name {\n      font-size: 16px;\n      font-weight: 700;\n    }\n\n    .inner-thought-box {\n      background: #fdfaf2;\n      border-left: 3px solid var(--gold);\n      border-radius: 0 var(--radius-sm) var(--radius-sm) 0;\n      padding: 7px 10px;\n      font-size: 12.5px;\n      color: #4a3f28;\n    }\n\n    .stat-meter-card {\n      background: var(--bg-subtle);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      padding: 9px 10px;\n      display: flex;\n      flex-direction: column;\n      gap: 7px;\n    }\n\n    .empty-tip {\n      padding: 20px 14px;\n      text-align: center;\n      color: var(--text-muted);\n      font-size: 12.5px;\n      background: var(--bg-card);\n      border: 1px dashed var(--border-light);\n      border-radius: var(--radius-md);\n    }\n\n    /* Modal for Avatar URL */\n    .modal-backdrop {\n      display: none;\n      position: fixed;\n      inset: 0;\n      background: rgba(0, 0, 0, 0.45);\n      z-index: 999;\n      align-items: center;\n      justify-content: center;\n      padding: 16px;\n    }\n    .modal-backdrop.open {\n      display: flex;\n    }\n    .modal-box {\n      width: 100%;\n      max-width: 400px;\n      background: var(--bg-card);\n      border: 1px solid var(--border-strong);\n      border-radius: var(--radius-lg);\n      padding: 16px;\n      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);\n      display: flex;\n      flex-direction: column;\n      gap: 12px;\n    }\n    .modal-title {\n      font-size: 14px;\n      font-weight: 700;\n    }\n    .modal-input {\n      width: 100%;\n      padding: 7px 10px;\n      border: 1px solid var(--border-strong);\n      border-radius: var(--radius-sm);\n      font-size: 13px;\n    }\n    .modal-footer {\n      display: flex;\n      justify-content: flex-end;\n      gap: 8px;\n    }\n    .btn-primary {\n      background: var(--accent);\n      color: #fff;\n      border: 1px solid var(--accent);\n      border-radius: var(--radius-sm);\n      padding: 5px 12px;\n      font-size: 12.5px;\n      cursor: pointer;\n    }\n    .btn-secondary {\n      background: var(--bg-subtle);\n      color: var(--text-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      padding: 5px 12px;\n      font-size: 12.5px;\n      cursor: pointer;\n    }";
    (document.head || document.documentElement).appendChild(styleEl);

    var host = document.getElementById('mvu-root') || document.body;
    var wrapper = document.createElement('div');
    wrapper.innerHTML = "<div class=\"mvu-shell\" id=\"mvu-shell\">\n    <!-- Shown only outside SillyTavern for standalone testing -->\n    <div class=\"preview-banner\" id=\"preview-banner\">\n      <span>预览模式：未检测到 SillyTavern MVU 环境，当前展示结构示例数据（接入酒馆后自动隐藏并读取实时变量）</span>\n      <div class=\"preview-actions\">\n        <button type=\"button\" class=\"preview-btn\" id=\"btn-load-demo\">示例数据</button>\n        <button type=\"button\" class=\"preview-btn\" id=\"btn-load-empty\">空变量测试</button>\n      </div>\n    </div>\n\n    <!-- Top Header: 世界运行情况 -->\n    <div class=\"top-bar\">\n      <div class=\"world-info-group\">\n        <div class=\"world-pill\">\n          <span class=\"world-pill-label\">世界时间</span>\n          <span class=\"world-pill-val\" id=\"hdr-world-time\">月氏纪Y年M月D日 HH:MM/星期</span>\n        </div>\n        <div class=\"world-pill\">\n          <span class=\"world-pill-label\">当前天气</span>\n          <span class=\"world-pill-val\" id=\"hdr-world-weather\">晴/25℃</span>\n        </div>\n        <div class=\"world-pill\">\n          <span class=\"world-pill-label\">当前位置</span>\n          <span class=\"world-pill-val\" id=\"hdr-world-location\">国家·城市·区域·具体位置</span>\n        </div>\n      </div>\n      <button type=\"button\" class=\"shell-toggle-btn\" id=\"btn-toggle-shell\">收起面板</button>\n    </div>\n\n    <!-- Collapsible Main Body -->\n    <div class=\"mvu-body\" id=\"mvu-body\">\n      <!-- Primary Navigation -->\n      <div class=\"main-nav\" id=\"main-nav\">\n        <button type=\"button\" class=\"main-tab-btn active\" data-main-tab=\"protag\">\n          <span>主角数据</span>\n        </button>\n        <button type=\"button\" class=\"main-tab-btn\" data-main-tab=\"world\">\n          <span>世界动态</span>\n          <span class=\"tab-count\" id=\"cnt-main-world\">0</span>\n        </button>\n        <button type=\"button\" class=\"main-tab-btn\" data-main-tab=\"social\">\n          <span>社交档案</span>\n          <span class=\"tab-count\" id=\"cnt-main-social\">0</span>\n        </button>\n      </div>\n\n      <!-- TAB 1: 主角数据 -->\n      <div class=\"tab-panel active\" id=\"panel-protag\">\n        <div class=\"panel-inner\" id=\"protag-container\"></div>\n      </div>\n\n      <!-- TAB 2: 世界 -->\n      <div class=\"tab-panel\" id=\"panel-world\">\n        <div class=\"sub-nav\">\n          <div class=\"sub-tabs-left\" id=\"world-sub-nav\">\n            <button type=\"button\" class=\"sub-tab-btn active\" data-world-tab=\"promises\">\n              <span>约定</span>\n              <span class=\"tab-count\" id=\"cnt-world-promises\">0</span>\n            </button>\n            <button type=\"button\" class=\"sub-tab-btn\" data-world-tab=\"potential\">\n              <span>潜在事件</span>\n              <span class=\"tab-count\" id=\"cnt-world-potential\">0</span>\n            </button>\n            <button type=\"button\" class=\"sub-tab-btn\" data-world-tab=\"parallel\">\n              <span>平行线事件</span>\n              <span class=\"tab-count\" id=\"cnt-world-parallel\">0</span>\n            </button>\n            <button type=\"button\" class=\"sub-tab-btn\" data-world-tab=\"conspiracy\">\n              <span>阴谋</span>\n              <span class=\"tab-count\" id=\"cnt-world-conspiracy\">0</span>\n            </button>\n          </div>\n          <div class=\"bulk-actions\">\n            <button type=\"button\" class=\"mini-action-btn\" id=\"btn-world-expand-all\">全部展开</button>\n            <button type=\"button\" class=\"mini-action-btn\" id=\"btn-world-collapse-all\">全部折叠</button>\n          </div>\n        </div>\n        <div class=\"panel-inner\" id=\"world-container\"></div>\n      </div>\n\n      <!-- TAB 3: 社交 -->\n      <div class=\"tab-panel\" id=\"panel-social\">\n        <div class=\"sub-nav\">\n          <div class=\"sub-tabs-left\" id=\"social-sub-nav\">\n            <button type=\"button\" class=\"sub-tab-btn active\" data-social-tab=\"npcs\">\n              <span>人物</span>\n              <span class=\"tab-count\" id=\"cnt-social-npcs\">0</span>\n            </button>\n            <button type=\"button\" class=\"sub-tab-btn\" data-social-tab=\"dead\">\n              <span>死亡角色</span>\n              <span class=\"tab-count\" id=\"cnt-social-dead\">0</span>\n            </button>\n          </div>\n          <div class=\"bulk-actions\">\n            <button type=\"button\" class=\"mini-action-btn\" id=\"btn-social-expand-all\">全部展开</button>\n            <button type=\"button\" class=\"mini-action-btn\" id=\"btn-social-collapse-all\">全部折叠</button>\n          </div>\n        </div>\n        <div class=\"panel-inner\" id=\"social-container\"></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- Avatar Edit Modal -->\n  <div class=\"modal-backdrop\" id=\"avatar-modal\">\n    <div class=\"modal-box\">\n      <div class=\"modal-title\">设置主角头像立绘 URL</div>\n      <input type=\"url\" class=\"modal-input\" id=\"avatar-url-input\" placeholder=\"请输入图片直链 URL（留空则清除）\" />\n      <div class=\"modal-footer\">\n        <button type=\"button\" class=\"btn-secondary\" id=\"btn-avatar-cancel\">取消</button>\n        <button type=\"button\" class=\"btn-primary\" id=\"btn-avatar-save\">保存</button>\n      </div>\n    </div>\n  </div>";
    while (wrapper.firstChild) {
      host.appendChild(wrapper.firstChild);
    }

    (function () {
      /* ==================== Utility Helpers ==================== */
      function esc(val) {
        if (val === null || val === undefined) return '';
        return String(val)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function isObj(v) {
        return v !== null && typeof v === 'object' && !Array.isArray(v);
      }

      function recordKeys(obj) {
        if (!isObj(obj)) return [];
        return Object.keys(obj).filter(function (k) {
          return !k.startsWith('$') && k !== '__proto__';
        });
      }

      function clampNum(v, min, max, fallback) {
        var n = Number(v);
        if (Number.isNaN(n)) return fallback;
        return Math.min(max, Math.max(min, n));
      }

      function parseProgressPct(str) {
        if (typeof str === 'number') return clampNum(str, 0, 100, 0);
        if (!str) return null;
        var s = String(str).trim();
        var fracMatch = s.match(/\[?\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*\]?/);
        if (fracMatch) {
          var cur = parseFloat(fracMatch[1]);
          var tot = parseFloat(fracMatch[2]);
          if (tot > 0) return clampNum(Math.round((cur / tot) * 100), 0, 100, 0);
        }
        var pctMatch = s.match(/(\d+(?:\.\d+)?)\s*%/);
        if (pctMatch) {
          return clampNum(Math.round(parseFloat(pctMatch[1])), 0, 100, 0);
        }
        return null;
      }

      /* ==================== UI State ==================== */
      var uiState = {
        shellCollapsed: false,
        mainTab: 'protag',
        worldSubTab: 'promises',
        socialSubTab: 'npcs',
        selectedNpc: null,
        npcFilterMode: 'all', // 'all' | 'here' | 'away'
        npcSearch: '',
        conspiracyUnlocked: false,
        openFolds: new Set([
          'pot-cat:长期威胁',
          'pot-cat:短期挑战',
          'pot-cat:意外性',
          'pot-cat:通常事件',
          'npc-sec:relations',
          'npc-sec:actions'
        ])
      };

      var latestVars = {};
      var isSillyTavern = typeof window.waitGlobalInitialized === 'function';

      /* ==================== Demo Fallback Data (for Standalone Preview) ==================== */
      var DEMO_DATA = {
        stat_data: {
          世界运行情况: {
            世界时间: '月氏纪12年4月15日 14:30/星期三',
            当前天气: '微风多云/22℃',
            当前位置: '天斗帝国·天斗城·东区·天斗皇家学院外院'
          },
          主角数据: {
            头像立绘: '',
            名称: '林玄',
            魂力等级: '三十四级·魂尊',
            着装: '[深蓝暗纹劲装外套] + [素白窄袖衬衣] + [玄色修身长裤] + [轻便软底战靴] + [储物魂导护腕]'
          },
          世界: {
            约定: {
              斗魂场切磋之约: {
                约定日期: '月氏纪12年4月17日 19:00/星期五',
                约定描述: '前往天斗大斗魂场二分场进行一对一实战切磋，验证新魂技控制衔接。',
                约定对象: '独孤雁',
                约定状态: '待完成'
              },
              拟态修炼区借阅笔记: {
                约定日期: '月氏纪12年4月14日 18:00/星期二',
                约定描述: '归还关于植物系魂兽年份辨识的手抄卷宗。',
                约定对象: '秦明',
                约定状态: '完成'
              }
            },
            潜在事件: {
              长期威胁: {
                黑市残党悬赏追查: {
                  事件描述: '索托城黑市覆灭小队的上级据点正在天斗城暗中排查当日拥有空间类魂导器的年轻魂尊。',
                  潜伏期: '6天',
                  爆发概率: 65,
                  事件状态: '可能'
                }
              },
              短期挑战: {
                天斗皇家战队替补选拔战: {
                  事件描述: '学院教委会将于三日后举行封闭选拔，参选者均在三十五级以上且配比完整。',
                  潜伏期: '3天',
                  爆发概率: 82,
                  事件状态: '锁定'
                }
              },
              意外性: {
                落日森林外围兽潮异动: {
                  事件描述: '落日森林东北侧出现不明千年魂兽迁徙痕迹，城防军正在征调临时侦查人手。',
                  潜伏期: '2天',
                  爆发概率: 30,
                  事件状态: '可能'
                }
              },
              通常事件: {
                天斗拍卖场月度专场: {
                  事件描述: '天斗拍卖场即将开放本月魂导器与药材专场，据传有一块百年品质外附残片流入。',
                  潜伏期: '4天',
                  爆发概率: 45,
                  事件状态: '可能'
                },
                贵族学员私下约战风波: {
                  事件描述: '外院部分世家子弟因拟态修炼区名额分配不满，准备联合向教委会施压重新排位。',
                  潜伏期: '1天',
                  爆发概率: 25,
                  事件状态: '可能'
                }
              }
            },
            平行线事件: {
              七宝琉璃宗外务采购核查: {
                相关人物: '宁风致丨剑斗罗尘心',
                结束时间: '月氏纪12年4月20日 12:00/星期一',
                当前状态: '宗门执事正在核查天斗城三处矿石商行的账目异动，已锁定两处中间商。',
                下回合推演: '外务堂将在两日内约谈城南铁匠协会主事，若发现矿石流向与巴拉克王国私铸工坊有关，将派出内门敏攻系魂师连夜封锁货运水路并追缴样品。',
                下回合解锁时间: '月氏纪12年4月16日 09:00/星期四'
              },
              皇斗战队冰火药理调配: {
                相关人物: '独孤博丨独孤雁',
                结束时间: '月氏纪12年4月18日 20:00/星期六',
                当前状态: '独孤博携药草返回落日森林药圃验证压制碧磷蛇毒反噬的辅药配比。',
                下回合推演: '由于缺少一味中和寒毒的阳属性伴生草药，独孤博将在药圃外围重新布下毒阵，并计划在周末入城时将阶段性固本丹药交给独孤雁服用观察反应。',
                下回合解锁时间: '月氏纪12年4月17日 16:00/星期五'
              }
            },
            阴谋: {
              外院资源配额釜底抽薪: {
                针对对象: '林玄',
                '发起人/组织': '雪星亲王府外院管事派系',
                阴谋剩余资源: '外院教务副管事权限×1、白银魂币800枚（本回合消耗150枚打点场地记录员）、外院高年级打手3名',
                情报拼图: '已掌握目标每日午后固定在东区二号拟态场修炼的习惯；已知其第三魂技蓄力存在约半秒停顿；尚不知晓其拥有护身魂导器底牌。',
                本回合暗箱操作: '买通选拔赛抽签记录员，将目标首轮对手调整为克制其属性的三十八级强攻系器魂尊。',
                暗线进度: '[2/3]',
                收网条件: '选拔赛正式开场且目标在首轮消耗超过七成魂力时，借场地器械故障名义引发二次围堵。',
                '二层封锁（B计划）': '若目标提前识破签位异常或弃赛返回宿舍，则以校规督察名义扣留其下月拟态修炼区通行牌。',
                失败结算: '尚未触发正面交锋，维持暗中推进。',
                蛰伏冷却: '',
                危害程度: '中度（直接影响学院晋升与修炼资源）'
              }
            }
          },
          社交: {
            人物: {
              独孤雁: {
                性别: '女',
                居住地: '天斗皇家学院内院宿舍区',
                当前所在地: '天斗帝国·天斗城·东区·天斗皇家学院外院',
                '与<user>关系描述': '欣赏其实战韧性的内院学姐，近期因毒属性控制话题建立起私下交情。',
                好感度: {
                  数值: 42,
                  是否到达节点: '否',
                  节点突破条件: {
                    条件描述: '在正式切磋中正面应对碧磷紫毒而不落败，并兑现斗魂场之约。',
                    事件阶段: '进行中',
                    关系突破行为记录: '1. 月氏纪12年4月10日：在拟态林区协助辨识曼陀罗蛇毒残留；2. 月氏纪12年4月13日：定下周五斗魂场实战切磋之约。',
                    突破进度: 60
                  }
                },
                信任度: {
                  数值: 35,
                  是否到达节点: '是',
                  节点突破条件: {
                    条件描述: '知晓其家族蛇毒反噬隐患后严守秘密，并提供切实可行的缓解思路。',
                    事件阶段: '进行中',
                    关系突破行为记录: '1. 月氏纪12年4月12日：撞见其腕部毒素青斑后主动避嫌未向外人提及。',
                    突破进度: 45
                  }
                },
                内心话: '这家伙对魂力细节的把控倒不像普通外院生，周五试试他的成色。',
                魂力等级: '三十八级·魂尊',
                情报差异: {
                  知情信息: {
                    第三魂环越限吸收: '确切知晓林玄在三十级时吸收了接近一千六百年限的魂环。',
                    空间护腕持有者: '曾目睹林玄从左腕护腕中直接存取长柄器械。'
                  },
                  未知信息: {
                    落日森林密道地图: {
                      信息简述: '林玄手中握有一份标注了落日森林腹地寒热泉眼方位的残缺兽皮图。',
                      泄密可能: {
                        证据: {
                          药草气味残留: {
                            证据名: '衣袖沾染的罕见硫磺寒雾草气息',
                            来源: '近距离交谈嗅觉察觉',
                            强度: '弱'
                          },
                          图书馆借阅记录: {
                            证据名: '连续查阅落日森林地脉志异',
                            来源: '内院图书管理员闲谈',
                            强度: '适中'
                          }
                        },
                        情报进度: 45
                      }
                    }
                  }
                },
                当前行动: {
                  行动目的: '观察外院选拔赛热门人选状态',
                  行动描述: '在外院东区观礼廊整理战队训练记录，顺路查看林玄的午后训练。',
                  已持续时间: '40分钟'
                },
                下一回合可能行动: {
                  主动提醒选拔黑幕: '若察觉教务处签位异常，私下出面提醒林玄留意强攻系对手。',
                  返回内院复盘战术: '若无特殊交互，于申时返回皇斗战队训练场参加合练。'
                },
                NSFW驱动: {
                  已积累事实: {
                    训练场近身扶腰: '月氏纪12年4月13日切磋收招失衡时曾发生短暂近身接触，双方迅速分开但耳根微热。'
                  },
                  爱情驱动: {
                    林玄: {
                      爱慕程度: '带有一丝审视与好奇的试探型好感，外冷内热。',
                      对象回应: '礼貌克制但切磋时毫不退让，激发其征服欲。',
                      爱情进度: 28,
                      心理剖析: '长期受家族毒素隐患影响，潜意识里慕强且渴望情绪稳定、能平等并肩的伴侣；对方在切磋中的冷静专注恰好触动其安全感锚点。',
                      主观能动: '中等偏高，倾向于借切磋与请教药理的名义创造独处机会。',
                      可能行动: '1. 借周五斗魂场赛后复盘之机邀请共进宵夜。\n2. 故意以魂力压制试探对方在近距离接触下的定力。\n3. 赠送亲手调配的解毒香囊作为私下信物。'
                    }
                  }
                },
                记忆: {
                  拟态林区初次交锋: {
                    时间跨度: '月氏纪12年4月10日 15:00/星期五 ~ 月氏纪12年4月10日 16:10/星期五',
                    事件简述: '在东区拟态林区因场地重叠进行了十回合简短试探。',
                    对话记录: '“外院居然还有能撑过我第一波碧磷迷雾不乱阵脚的人，报个名字？”'
                  }
                },
                核心记忆: {
                  毒素反噬时的默契守秘: {
                    时间跨度: '月氏纪12年4月12日 19:20/星期日 ~ 月氏纪12年4月12日 19:50/星期日',
                    事件简述: '阴雨夜毒素轻微反噬时偶遇林玄，对方递来温热驱寒药茶并主动退开守住路口直至她调息完毕。',
                    对话记录: '“今晚东廊风大，我什么都没看见，学姐调息完再走便是。”',
                    产生影响: '打消了对其外院平民出身的轻视，将其纳入可初步信赖的私交名单。'
                  }
                },
                资源积累: {
                  金钱: '背靠碧磷斗罗与皇斗战队津贴，私产宽裕，随身可支配数千金魂币。',
                  其他可消耗资源: {
                    碧磷解毒丹: '三枚（家族特配，可解寻常千年魂兽奇毒）',
                    内院拟态通行令: '一枚（可携带一名外院学员进入内院拟态场两个时辰）'
                  }
                }
              },
              秦明: {
                性别: '男',
                居住地: '天斗皇家学院教师清修院',
                当前所在地: '天斗帝国·天斗城·东区·皇斗战队主训馆',
                '与<user>关系描述': '赏识其勤勉与战术素养的指导教师。',
                好感度: {
                  数值: 55,
                  是否到达节点: '否',
                  节点突破条件: {
                    条件描述: '在学院选拔赛中展现足以担任战队战术支点的实战表现。',
                    事件阶段: '进行中',
                    关系突破行为记录: '1. 按时归还批注详尽的魂兽卷宗，获得战术悟性认可。',
                    突破进度: 70
                  }
                },
                信任度: {
                  数值: 60,
                  是否到达节点: '否',
                  节点突破条件: {
                    条件描述: '在学院派系摩擦中保持端正心性并通过内院考核。',
                    事件阶段: '未开始',
                    关系突破行为记录: '尚无额外节点突破记录。',
                    突破进度: 30
                  }
                },
                内心话: '若他能闯过这次选拔，倒是个值得重点栽培的好苗子。',
                魂力等级: '六十二级·魂帝',
                情报差异: {
                  知情信息: {
                    选拔赛名额变动: '知晓雪星亲王府管事近期频繁出入教务处调阅外院档案。'
                  },
                  未知信息: {}
                },
                当前行动: {
                  行动目的: '督导皇斗战队日常合练',
                  行动描述: '在主训馆校准队员魂力配合节奏并审阅选拔名单。',
                  已持续时间: '1小时20分钟'
                },
                下一回合可能行动: {
                  巡查选拔赛场地: '亲自核验三日后选拔赛的抽签流程与裁判名单。'
                },
                NSFW驱动: {
                  已积累事实: {},
                  爱情驱动: {}
                },
                记忆: {},
                核心记忆: {},
                资源积累: {
                  金钱: '身为皇斗战队领队教师，俸禄丰厚，手头常备上千金魂币以备教学所需。',
                  其他可消耗资源: {
                    烈火苍狼修炼手札: '一卷（记录强攻与敏攻衔接心得）'
                  }
                }
              }
            },
            死亡角色: {
              黑市执事鬼影: {
                姓名: '曹影',
                死亡时间: '月氏纪12年4月08日 23:40/星期三',
                死亡原因: '于城郊废弃驿站截杀落单魂师时被反制，经脉尽断而亡。'
              }
            }
          }
        }
      };

      /* ==================== Extract Normalized Schema Data ==================== */
      function getStatRoot(vars) {
        if (!isObj(vars)) return {};
        if (isObj(vars.stat_data)) return vars.stat_data;
        if (vars.世界运行情况 || vars.主角数据 || vars.世界 || vars.社交) return vars;
        return {};
      }

      function getRelationDesc(npc) {
        if (!isObj(npc)) return '';
        if (typeof npc['与<user>关系描述'] === 'string') return npc['与<user>关系描述'];
        var keys = Object.keys(npc);
        for (var i = 0; i < keys.length; i++) {
          if (/^与.*关系描述$/.test(keys[i])) return String(npc[keys[i]] || '');
        }
        return '';
      }

      /* ==================== Badge Helpers ==================== */
      function promiseStatusBadge(st) {
        var s = st || '待完成';
        var cls = 'badge-gold';
        if (s === '完成' || s === '已完成') cls = 'badge-green';
        else if (s === '逾期') cls = 'badge-red';
        return '<span class="badge ' + cls + '">' + esc(s) + '</span>';
      }

      function eventStatusBadge(st, prob) {
        var s = st || '可能';
        var cls = 'badge-neutral';
        if (s === '锁定' || Number(prob) >= 80) cls = 'badge-red';
        else if (s === '进行中') cls = 'badge-gold';
        else if (s === '已结束') cls = 'badge-green';
        else cls = 'badge-accent';
        return '<span class="badge ' + cls + '">' + esc(s) + '</span>';
      }

      function strengthBadge(str) {
        var s = str || '弱';
        var cls = 'badge-neutral';
        if (s.indexOf('强') !== -1) cls = 'badge-red';
        else if (s.indexOf('适中') !== -1) cls = 'badge-gold';
        return '<span class="badge ' + cls + '">强度: ' + esc(s) + '</span>';
      }

      function stageBadge(st) {
        var s = st || '未开始';
        var cls = 'badge-neutral';
        if (s === '已完成') cls = 'badge-green';
        else if (s === '进行中') cls = 'badge-gold';
        return '<span class="badge ' + cls + '">' + esc(s) + '</span>';
      }

      /* ==================== Collapsible Card Builder ==================== */
      function buildFoldCard(foldId, level, titleHtml, metaHtml, bodyHtml) {
        var isOpen = uiState.openFolds.has(foldId);
        return (
          '<div class="fold-card level-' + level + (isOpen ? ' open' : '') + '" data-fold-id="' + esc(foldId) + '">' +
            '<button type="button" class="fold-header" data-toggle-fold="' + esc(foldId) + '">' +
              '<span class="fold-title-wrap">' +
                '<span class="fold-arrow">▶</span>' +
                '<span class="fold-title">' + titleHtml + '</span>' +
              '</span>' +
              (metaHtml ? '<span class="fold-meta">' + metaHtml + '</span>' : '') +
            '</button>' +
            '<div class="fold-body">' + bodyHtml + '</div>' +
          '</div>'
        );
      }

      function renderProgressBar(pct, color, labelRight) {
        var val = clampNum(pct, 0, 100, 0);
        var disp = labelRight !== undefined ? labelRight : (val + '%');
        return (
          '<div class="bar-wrap">' +
            '<div class="bar-track">' +
              '<div class="bar-fill" style="width:' + val + '%;background:' + color + ';"></div>' +
            '</div>' +
            '<span class="bar-num" style="color:' + color + ';">' + esc(disp) + '</span>' +
          '</div>'
        );
      }

      function renderSignedBar(val, posColor, negColor) {
        var n = clampNum(val, -100, 100, 0);
        var absPct = Math.abs(n);
        var col = n >= 0 ? posColor : negColor;
        var signStr = n > 0 ? ('+' + n) : String(n);
        return (
          '<div class="bar-wrap">' +
            '<div class="bar-track">' +
              '<div class="bar-fill" style="width:' + absPct + '%;background:' + col + ';"></div>' +
            '</div>' +
            '<span class="bar-num" style="color:' + col + ';">' + esc(signStr) + '</span>' +
          '</div>'
        );
      }

      /* ==================== Render Top Header & Counts ==================== */
      function renderHeaderAndCounts(root) {
        var worldRun = isObj(root.世界运行情况) ? root.世界运行情况 : {};
        document.getElementById('hdr-world-time').textContent = worldRun.世界时间 || '月氏纪Y年M月D日 HH:MM/星期';
        document.getElementById('hdr-world-weather').textContent = worldRun.当前天气 || '晴/25℃';
        document.getElementById('hdr-world-location').textContent = worldRun.当前位置 || '国家·城市·区域·具体位置';

        var world = isObj(root.世界) ? root.世界 : {};
        var promisesCnt = recordKeys(world.约定).length;
        var pot = isObj(world.潜在事件) ? world.潜在事件 : {};
        var potCnt =
          recordKeys(pot.长期威胁).length +
          recordKeys(pot.短期挑战).length +
          recordKeys(pot.意外性).length +
          recordKeys(pot.通常事件).length;
        var parCnt = recordKeys(world.平行线事件).length;
        var conCnt = recordKeys(world.阴谋).length;

        var social = isObj(root.社交) ? root.社交 : {};
        var npcCnt = recordKeys(social.人物).length;
        var deadCnt = recordKeys(social.死亡角色).length;

        document.getElementById('cnt-world-promises').textContent = promisesCnt;
        document.getElementById('cnt-world-potential').textContent = potCnt;
        document.getElementById('cnt-world-parallel').textContent = parCnt;
        document.getElementById('cnt-world-conspiracy').textContent = conCnt;
        document.getElementById('cnt-main-world').textContent = promisesCnt + potCnt + parCnt + conCnt;

        document.getElementById('cnt-social-npcs').textContent = npcCnt;
        document.getElementById('cnt-social-dead').textContent = deadCnt;
        document.getElementById('cnt-main-social').textContent = npcCnt + deadCnt;
      }

      /* ==================== Render Tab 1: 主角数据 ==================== */
      function renderProtagonist(root) {
        var p = isObj(root.主角数据) ? root.主角数据 : {};
        var avatar = typeof p.头像立绘 === 'string' ? p.头像立绘.trim() : '';
        var name = p.名称 || '未命名';
        var soul = p.魂力等级 || '一级·魂士';
        var outfit = p.着装 || '[外套] + [内搭] + [下装] + [足具] + [配饰]';

        var slotLabels = ['外套', '内搭', '下装', '足具', '配饰'];
        var parts = String(outfit).split('+').map(function (s) { return s.trim(); }).filter(Boolean);
        var slotsHtml = '';
        if (parts.length > 1) {
          slotsHtml = '<div class="outfit-slots">';
          for (var i = 0; i < parts.length; i++) {
            var cleanPart = parts[i].replace(/^\[|\]$/g, '');
            var lbl = slotLabels[i] || ('部位' + (i + 1));
            slotsHtml +=
              '<div class="outfit-chip">' +
                '<span class="outfit-chip-label">' + esc(lbl) + ':</span>' +
                '<span>' + esc(cleanPart) + '</span>' +
              '</div>';
          }
          slotsHtml += '</div>';
        }

        var avatarInner = avatar
          ? '<img src="' + esc(avatar) + '" alt="主角头像立绘" />'
          : '<div class="avatar-placeholder">暂无头像立绘<br/>点击右下角设置</div>';

        var html =
          '<div class="protag-grid">' +
            '<div class="avatar-box">' +
              avatarInner +
              '<button type="button" class="avatar-edit-btn" id="btn-open-avatar-modal">更换立绘</button>' +
            '</div>' +
            '<div class="protag-info-card">' +
              '<div class="protag-header-row">' +
                '<div>' +
                  '<div style="font-size:11.5px;color:var(--text-muted);">名称</div>' +
                  '<div class="protag-name">' + esc(name) + '</div>' +
                '</div>' +
                '<div style="text-align:right;">' +
                  '<div style="font-size:11.5px;color:var(--text-muted);margin-bottom:2px;">魂力等级</div>' +
                  '<span class="soul-badge">' + esc(soul) + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">着装</div>' +
                '<div class="text-block">' + esc(outfit) + '</div>' +
                slotsHtml +
              '</div>' +
              '<div class="field-group">' +
                '<div class="kv-item">' +
                  '<span class="kv-label">头像立绘路径:</span>' +
                  '<span class="kv-val" style="font-size:11.5px;color:var(--text-secondary);">' + (avatar ? esc(avatar) : '未设置') + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';

        document.getElementById('protag-container').innerHTML = html;
      }

      /* ==================== Render Tab 2: 世界 ==================== */
      function renderWorld(root) {
        var world = isObj(root.世界) ? root.世界 : {};
        var sub = uiState.worldSubTab;
        var container = document.getElementById('world-container');

        if (sub === 'promises') {
          var promises = isObj(world.约定) ? world.约定 : {};
          var keys = recordKeys(promises);
          if (keys.length === 0) {
            container.innerHTML = '<div class="empty-tip">当前暂无约定记录</div>';
            return;
          }
          var listHtml = '<div class="fold-list">';
          keys.forEach(function (k) {
            var item = isObj(promises[k]) ? promises[k] : {};
            var fid = 'promise:' + k;
            var meta =
              (item.约定对象 ? '<span class="badge badge-neutral">对象: ' + esc(item.约定对象) + '</span>' : '') +
              promiseStatusBadge(item.约定状态);
            var body =
              '<div class="kv-grid">' +
                '<div class="kv-item"><span class="kv-label">约定对象:</span><span class="kv-val">' + esc(item.约定对象 || '无') + '</span></div>' +
                '<div class="kv-item"><span class="kv-label">约定日期:</span><span class="kv-val">' + esc(item.约定日期 || '未指定') + '</span></div>' +
                '<div class="kv-item"><span class="kv-label">约定状态:</span><span class="kv-val">' + esc(item.约定状态 || '待完成') + '</span></div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">约定描述</div>' +
                '<div class="text-block">' + esc(item.约定描述 || '无') + '</div>' +
              '</div>';
            listHtml += buildFoldCard(fid, 1, esc(k), meta, body);
          });
          listHtml += '</div>';
          container.innerHTML = listHtml;
          return;
        }

        if (sub === 'potential') {
          var pot = isObj(world.潜在事件) ? world.潜在事件 : {};
          var categories = [
            { key: '长期威胁', badgeCls: 'badge-red' },
            { key: '短期挑战', badgeCls: 'badge-gold' },
            { key: '意外性', badgeCls: 'badge-purple' },
            { key: '通常事件', badgeCls: 'badge-accent' }
          ];
          var catHtml = '<div class="fold-list">';
          categories.forEach(function (cat) {
            var groupObj = isObj(pot[cat.key]) ? pot[cat.key] : {};
            var eKeys = recordKeys(groupObj);
            var catFoldId = 'pot-cat:' + cat.key;
            var catMeta = '<span class="badge ' + cat.badgeCls + '">' + eKeys.length + ' 条</span>';

            var innerHtml = '';
            if (eKeys.length === 0) {
              innerHtml = '<div class="empty-tip" style="padding:12px;">该分类下暂无潜在事件</div>';
            } else {
              innerHtml = '<div class="fold-list">';
              eKeys.forEach(function (ek) {
                var ev = isObj(groupObj[ek]) ? groupObj[ek] : {};
                var prob = clampNum(ev.爆发概率, 0, 100, 0);
                var barColor = prob >= 80 ? 'var(--red)' : (prob >= 50 ? 'var(--gold)' : 'var(--accent)');
                var evFoldId = 'pot-ev:' + cat.key + ':' + ek;
                var evMeta =
                  '<span class="badge badge-neutral">潜伏: ' + esc(ev.潜伏期 || '0天') + '</span>' +
                  '<span class="mini-bar-inline"><span style="width:' + prob + '%;background:' + barColor + ';"></span></span>' +
                  '<span style="font-family:monospace;font-size:11.5px;font-weight:600;color:' + barColor + ';">' + prob + '%</span>' +
                  eventStatusBadge(ev.事件状态, prob);

                var evBody =
                  '<div class="kv-grid">' +
                    '<div class="kv-item"><span class="kv-label">潜伏期:</span><span class="kv-val">' + esc(ev.潜伏期 || '0天') + '</span></div>' +
                    '<div class="kv-item"><span class="kv-label">事件状态:</span><span class="kv-val">' + esc(ev.事件状态 || '可能') + '</span></div>' +
                  '</div>' +
                  '<div class="field-group">' +
                    '<div class="field-title">爆发概率</div>' +
                    renderProgressBar(prob, barColor) +
                  '</div>' +
                  '<div class="field-group">' +
                    '<div class="field-title">事件描述</div>' +
                    '<div class="text-block">' + esc(ev.事件描述 || '无') + '</div>' +
                  '</div>';

                innerHtml += buildFoldCard(evFoldId, 2, esc(ek), evMeta, evBody);
              });
              innerHtml += '</div>';
            }

            catHtml += buildFoldCard(catFoldId, 1, esc(cat.key), catMeta, innerHtml);
          });
          catHtml += '</div>';
          container.innerHTML = catHtml;
          return;
        }

        if (sub === 'parallel') {
          var par = isObj(world.平行线事件) ? world.平行线事件 : {};
          var pKeys = recordKeys(par);
          if (pKeys.length === 0) {
            container.innerHTML = '<div class="empty-tip">当前暂无平行线事件</div>';
            return;
          }
          var parHtml = '<div class="fold-list">';
          pKeys.forEach(function (pk) {
            var item = isObj(par[pk]) ? par[pk] : {};
            var fid = 'parallel:' + pk;
            var actors = String(item.相关人物 || '')
              .split('丨')
              .map(function (s) { return s.trim(); })
              .filter(Boolean);
            var actorBadges = actors
              .slice(0, 3)
              .map(function (a) { return '<span class="badge badge-accent">' + esc(a) + '</span>'; })
              .join('');
            if (actors.length > 3) {
              actorBadges += '<span class="badge badge-neutral">+' + (actors.length - 3) + '</span>';
            }

            var deduceFold = buildFoldCard(
              'parallel-deduce:' + pk,
              2,
              '下回合推演（点击展开详情）',
              '<span class="badge badge-neutral">解锁: ' + esc(item.下回合解锁时间 || '未定') + '</span>',
              '<div class="text-block">' + esc(item.下回合推演 || '暂无推演') + '</div>'
            );

            var body =
              '<div class="kv-grid">' +
                '<div class="kv-item"><span class="kv-label">相关人物:</span><span class="kv-val">' + esc(item.相关人物 || '无') + '</span></div>' +
                '<div class="kv-item"><span class="kv-label">结束时间:</span><span class="kv-val">' + esc(item.结束时间 || '未定') + '</span></div>' +
                '<div class="kv-item"><span class="kv-label">下回合解锁时间:</span><span class="kv-val">' + esc(item.下回合解锁时间 || '未定') + '</span></div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">当前状态</div>' +
                '<div class="text-block">' + esc(item.当前状态 || '无') + '</div>' +
              '</div>' +
              '<div class="field-group">' + deduceFold + '</div>';

            parHtml += buildFoldCard(fid, 1, esc(pk), actorBadges, body);
          });
          parHtml += '</div>';
          container.innerHTML = parHtml;
          return;
        }

        if (sub === 'conspiracy') {
          var con = isObj(world.阴谋) ? world.阴谋 : {};
          var cKeys = recordKeys(con);
          var guardHtml =
            '<div class="spoiler-guard">' +
              '<div>' +
                '<div style="font-weight:600;font-size:12.5px;">暗线阴谋（黑箱隔离区）</div>' +
                '<div style="font-size:11.5px;color:var(--text-muted);">包含发生在主角知情范围外的幕后推演，默认隐藏以防剧透</div>' +
              '</div>' +
              '<button type="button" class="mini-action-btn" id="btn-toggle-conspiracy-lock">' +
                (uiState.conspiracyUnlocked ? '隐藏暗线内容' : '显示暗线内容 (' + cKeys.length + ')') +
              '</button>' +
            '</div>';

          if (!uiState.conspiracyUnlocked) {
            container.innerHTML = guardHtml;
            return;
          }

          if (cKeys.length === 0) {
            container.innerHTML = guardHtml + '<div class="empty-tip">当前暂无暗线阴谋记录</div>';
            return;
          }

          var cListHtml = guardHtml + '<div class="fold-list">';
          cKeys.forEach(function (ck) {
            var item = isObj(con[ck]) ? con[ck] : {};
            var fid = 'conspiracy:' + ck;
            var progStr = item.暗线进度 || '[0/3]';
            var pct = parseProgressPct(progStr);
            var meta =
              '<span class="badge badge-gold">进度: ' + esc(progStr) + '</span>' +
              (item.危害程度 ? '<span class="badge badge-red">' + esc(item.危害程度) + '</span>' : '');

            var progBarHtml = pct !== null
              ? renderProgressBar(pct, 'var(--red)', progStr)
              : '<div class="text-block">' + esc(progStr) + '</div>';

            var subFoldRes = buildFoldCard(
              'con-res:' + ck,
              2,
              '阴谋剩余资源 & 情报拼图',
              '',
              '<div class="field-group">' +
                '<div class="field-title">阴谋剩余资源</div>' +
                '<div class="text-block">' + esc(item.阴谋剩余资源 || '无') + '</div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">情报拼图</div>' +
                '<div class="text-block">' + esc(item.情报拼图 || '无') + '</div>' +
              '</div>'
            );

            var subFoldAct = buildFoldCard(
              'con-act:' + ck,
              2,
              '本回合暗箱操作 & 收网条件',
              '',
              '<div class="field-group">' +
                '<div class="field-title">本回合暗箱操作</div>' +
                '<div class="text-block">' + esc(item.本回合暗箱操作 || '无') + '</div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">收网条件</div>' +
                '<div class="text-block">' + esc(item.收网条件 || '无') + '</div>' +
              '</div>'
            );

            var subFoldPlanB = buildFoldCard(
              'con-planb:' + ck,
              2,
              '二层封锁（B计划） & 失败结算 / 蛰伏冷却',
              '',
              '<div class="field-group">' +
                '<div class="field-title">二层封锁（B计划）</div>' +
                '<div class="text-block">' + esc(item['二层封锁（B计划）'] || '无') + '</div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">失败结算</div>' +
                '<div class="text-block">' + esc(item.失败结算 || '无') + '</div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">蛰伏冷却</div>' +
                '<div class="text-block">' + esc(item.蛰伏冷却 || '未处于冷却') + '</div>' +
              '</div>'
            );

            var body =
              '<div class="kv-grid">' +
                '<div class="kv-item"><span class="kv-label">针对对象:</span><span class="kv-val">' + esc(item.针对对象 || '未知') + '</span></div>' +
                '<div class="kv-item"><span class="kv-label">发起人/组织:</span><span class="kv-val">' + esc(item['发起人/组织'] || '未知') + '</span></div>' +
                '<div class="kv-item"><span class="kv-label">危害程度:</span><span class="kv-val">' + esc(item.危害程度 || '未评估') + '</span></div>' +
                '<div class="kv-item"><span class="kv-label">蛰伏冷却:</span><span class="kv-val">' + esc(item.蛰伏冷却 || '无') + '</span></div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">暗线进度</div>' +
                progBarHtml +
              '</div>' +
              '<div class="field-group fold-list">' +
                subFoldRes +
                subFoldAct +
                subFoldPlanB +
              '</div>';

            cListHtml += buildFoldCard(fid, 1, esc(ck), meta, body);
          });
          cListHtml += '</div>';
          container.innerHTML = cListHtml;
        }
      }

      /* ==================== Render NPC Sub-Sections ==================== */
      function buildRelationBlock(npcKey, label, statObj, posColor) {
        var s = isObj(statObj) ? statObj : {};
        var val = clampNum(s.数值, -100, 100, 0);
        var locked = s.是否到达节点 === '是';
        var node = isObj(s.节点突破条件) ? s.节点突破条件 : {};
        var nodePct = clampNum(node.突破进度, 0, 100, 0);

        var nodeFold = buildFoldCard(
          'npc-node:' + npcKey + ':' + label,
          3,
          label + ' · 节点突破条件',
          stageBadge(node.事件阶段) + '<span class="badge badge-neutral">' + nodePct + '%</span>',
          '<div class="kv-grid">' +
            '<div class="kv-item"><span class="kv-label">是否到达节点:</span><span class="kv-val">' + esc(s.是否到达节点 || '否') + '</span></div>' +
            '<div class="kv-item"><span class="kv-label">事件阶段:</span><span class="kv-val">' + esc(node.事件阶段 || '未开始') + '</span></div>' +
          '</div>' +
          '<div class="field-group">' +
            '<div class="field-title">突破进度</div>' +
            renderProgressBar(nodePct, posColor) +
          '</div>' +
          '<div class="field-group">' +
            '<div class="field-title">条件描述</div>' +
            '<div class="text-block">' + esc(node.条件描述 || '暂无条件描述') + '</div>' +
          '</div>' +
          '<div class="field-group">' +
            '<div class="field-title">关系突破行为记录</div>' +
            '<div class="text-block">' + esc(node.关系突破行为记录 || '暂无记录') + '</div>' +
          '</div>'
        );

        return (
          '<div class="stat-meter-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<span style="font-weight:600;">' + esc(label) + '</span>' +
              '<span class="badge ' + (locked ? 'badge-red' : 'badge-neutral') + '">' +
                '是否到达节点: ' + esc(s.是否到达节点 || '否') +
              '</span>' +
            '</div>' +
            renderSignedBar(val, posColor, 'var(--red)') +
            nodeFold +
          '</div>'
        );
      }

      function renderNpcDetail(npcKey, npc) {
        var relDesc = getRelationDesc(npc);
        /* 1. 关系数值与节点 */
        var relSecBody =
          '<div class="fold-list">' +
            buildRelationBlock(npcKey, '好感度', npc.好感度, '#c95b78') +
            buildRelationBlock(npcKey, '信任度', npc.信任度, 'var(--accent)') +
          '</div>';
        var relSec = buildFoldCard(
          'npc-sec:relations',
          1,
          '好感度 & 信任度（含节点突破）',
          '<span class="badge badge-neutral">好感 ' + clampNum(npc.好感度 && npc.好感度.数值, -100, 100, 0) + ' / 信任 ' + clampNum(npc.信任度 && npc.信任度.数值, -100, 100, 0) + '</span>',
          relSecBody
        );

        /* 2. 当前行动 & 下一回合可能行动 */
        var curAct = isObj(npc.当前行动) ? npc.当前行动 : {};
        var nextActs = isObj(npc.下一回合可能行动) ? npc.下一回合可能行动 : {};
        var nextKeys = recordKeys(nextActs);

        var nextItemsHtml = '';
        if (nextKeys.length === 0) {
          nextItemsHtml = '<div class="empty-tip" style="padding:10px;">暂无下一回合可能行动</div>';
        } else {
          nextItemsHtml = '<div class="fold-list">';
          nextKeys.forEach(function (ak) {
            nextItemsHtml += buildFoldCard(
              'npc-nextact:' + npcKey + ':' + ak,
              3,
              esc(ak),
              '',
              '<div class="text-block">' + esc(nextActs[ak] || '') + '</div>'
            );
          });
          nextItemsHtml += '</div>';
        }

        var nextFold = buildFoldCard(
          'npc-nextact-wrap:' + npcKey,
          2,
          '下一回合可能行动',
          '<span class="badge badge-accent">' + nextKeys.length + ' 条备选</span>',
          nextItemsHtml
        );

        var actSecBody =
          '<div class="kv-grid">' +
            '<div class="kv-item"><span class="kv-label">行动目的:</span><span class="kv-val">' + esc(curAct.行动目的 || '无') + '</span></div>' +
            '<div class="kv-item"><span class="kv-label">已持续时间:</span><span class="kv-val">' + esc(curAct.已持续时间 || '0分钟') + '</span></div>' +
          '</div>' +
          '<div class="field-group">' +
            '<div class="field-title">当前行动 · 行动描述</div>' +
            '<div class="text-block">' + esc(curAct.行动描述 || '暂无行动描述') + '</div>' +
          '</div>' +
          '<div class="field-group">' + nextFold + '</div>';

        var actSec = buildFoldCard(
          'npc-sec:actions',
          1,
          '当前行动 & 下一回合可能行动',
          curAct.已持续时间 ? '<span class="badge badge-green">已持续: ' + esc(curAct.已持续时间) + '</span>' : '',
          actSecBody
        );

        /* 3. 情报差异 (知情信息 + 未知信息 -> 泄密可能 -> 证据) */
        var intel = isObj(npc.情报差异) ? npc.情报差异 : {};
        var knownObj = isObj(intel.知情信息) ? intel.知情信息 : {};
        var unknownObj = isObj(intel.未知信息) ? intel.未知信息 : {};
        var knownKeys = recordKeys(knownObj);
        var unknownKeys = recordKeys(unknownObj);

        var knownListHtml = '';
        if (knownKeys.length === 0) {
          knownListHtml = '<div class="empty-tip" style="padding:10px;">暂无知情信息</div>';
        } else {
          knownListHtml = '<div class="fold-list">';
          knownKeys.forEach(function (ik) {
            knownListHtml += buildFoldCard(
              'npc-known:' + npcKey + ':' + ik,
              3,
              esc(ik),
              '',
              '<div class="text-block">' + esc(knownObj[ik] || '') + '</div>'
            );
          });
          knownListHtml += '</div>';
        }
        var knownWrapFold = buildFoldCard(
          'npc-known-wrap:' + npcKey,
          2,
          '知情信息',
          '<span class="badge badge-green">' + knownKeys.length + ' 条</span>',
          knownListHtml
        );

        var unknownListHtml = '';
        if (unknownKeys.length === 0) {
          unknownListHtml = '<div class="empty-tip" style="padding:10px;">暂无未知信息</div>';
        } else {
          unknownListHtml = '<div class="fold-list">';
          unknownKeys.forEach(function (uk) {
            var uItem = isObj(unknownObj[uk]) ? unknownObj[uk] : {};
            var leak = isObj(uItem.泄密可能) ? uItem.泄密可能 : {};
            var evObj = isObj(leak.证据) ? leak.证据 : {};
            var evKeys = recordKeys(evObj);
            var leakPct = clampNum(leak.情报进度, 0, 100, 0);

            var evListHtml = '';
            if (evKeys.length === 0) {
              evListHtml = '<div class="empty-tip" style="padding:8px;">暂无泄密证据</div>';
            } else {
              evListHtml = '<div class="fold-list">';
              evKeys.forEach(function (ek) {
                var eData = isObj(evObj[ek]) ? evObj[ek] : {};
                evListHtml += buildFoldCard(
                  'npc-ev:' + npcKey + ':' + uk + ':' + ek,
                  4,
                  esc(ek) + (eData.证据名 ? ' · ' + esc(eData.证据名) : ''),
                  strengthBadge(eData.强度),
                  '<div class="kv-grid">' +
                    '<div class="kv-item"><span class="kv-label">证据名:</span><span class="kv-val">' + esc(eData.证据名 || '无') + '</span></div>' +
                    '<div class="kv-item"><span class="kv-label">来源:</span><span class="kv-val">' + esc(eData.来源 || '未知') + '</span></div>' +
                    '<div class="kv-item"><span class="kv-label">强度:</span><span class="kv-val">' + esc(eData.强度 || '弱') + '</span></div>' +
                  '</div>'
                );
              });
              evListHtml += '</div>';
            }

            var evWrapFold = buildFoldCard(
              'npc-ev-wrap:' + npcKey + ':' + uk,
              4,
              '泄密可能 · 证据列表',
              '<span class="badge badge-neutral">' + evKeys.length + ' 项证据</span>',
              evListHtml
            );

            var uBody =
              '<div class="field-group">' +
                '<div class="field-title">信息简述</div>' +
                '<div class="text-block">' + esc(uItem.信息简述 || '无') + '</div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">泄密可能 · 情报进度</div>' +
                renderProgressBar(leakPct, leakPct >= 75 ? 'var(--red)' : 'var(--gold)') +
              '</div>' +
              '<div class="field-group">' + evWrapFold + '</div>';

            unknownListHtml += buildFoldCard(
              'npc-unknown:' + npcKey + ':' + uk,
              3,
              esc(uk),
              '<span class="badge badge-gold">进度 ' + leakPct + '%</span>',
              uBody
            );
          });
          unknownListHtml += '</div>';
        }
        var unknownWrapFold = buildFoldCard(
          'npc-unknown-wrap:' + npcKey,
          2,
          '未知信息',
          '<span class="badge badge-gold">' + unknownKeys.length + ' 条</span>',
          unknownListHtml
        );

        var intelSec = buildFoldCard(
          'npc-sec:intel:' + npcKey,
          1,
          '情报差异',
          '<span class="badge badge-neutral">知情 ' + knownKeys.length + ' / 未知 ' + unknownKeys.length + '</span>',
          '<div class="fold-list">' + knownWrapFold + unknownWrapFold + '</div>'
        );

        /* 4. 核心记忆 & 记忆 */
        var coreMemObj = isObj(npc.核心记忆) ? npc.核心记忆 : {};
        var memObj = isObj(npc.记忆) ? npc.记忆 : {};
        var coreKeys = recordKeys(coreMemObj);
        var memKeys = recordKeys(memObj);

        var coreListHtml = '';
        if (coreKeys.length === 0) {
          coreListHtml = '<div class="empty-tip" style="padding:10px;">暂无核心记忆</div>';
        } else {
          coreListHtml = '<div class="fold-list">';
          coreKeys.forEach(function (ck) {
            var cm = isObj(coreMemObj[ck]) ? coreMemObj[ck] : {};
            coreListHtml += buildFoldCard(
              'npc-coremem:' + npcKey + ':' + ck,
              3,
              esc(ck),
              cm.时间跨度 ? '<span class="badge badge-gold">' + esc(cm.时间跨度) + '</span>' : '',
              '<div class="kv-item" style="margin-bottom:6px;"><span class="kv-label">时间跨度:</span><span class="kv-val">' + esc(cm.时间跨度 || '未记录') + '</span></div>' +
              '<div class="field-group"><div class="field-title">事件简述</div><div class="text-block">' + esc(cm.事件简述 || '无') + '</div></div>' +
              '<div class="field-group"><div class="field-title">对话记录</div><div class="text-block">' + esc(cm.对话记录 || '无') + '</div></div>' +
              '<div class="field-group"><div class="field-title">产生影响</div><div class="text-block">' + esc(cm.产生影响 || '无') + '</div></div>'
            );
          });
          coreListHtml += '</div>';
        }

        var memListHtml = '';
        if (memKeys.length === 0) {
          memListHtml = '<div class="empty-tip" style="padding:10px;">暂无常规记忆</div>';
        } else {
          memListHtml = '<div class="fold-list">';
          memKeys.forEach(function (mk) {
            var mm = isObj(memObj[mk]) ? memObj[mk] : {};
            memListHtml += buildFoldCard(
              'npc-mem:' + npcKey + ':' + mk,
              3,
              esc(mk),
              mm.时间跨度 ? '<span class="badge badge-neutral">' + esc(mm.时间跨度) + '</span>' : '',
              '<div class="kv-item" style="margin-bottom:6px;"><span class="kv-label">时间跨度:</span><span class="kv-val">' + esc(mm.时间跨度 || '未记录') + '</span></div>' +
              '<div class="field-group"><div class="field-title">事件简述</div><div class="text-block">' + esc(mm.事件简述 || '无') + '</div></div>' +
              '<div class="field-group"><div class="field-title">对话记录</div><div class="text-block">' + esc(mm.对话记录 || '无') + '</div></div>'
            );
          });
          memListHtml += '</div>';
        }

        var memSec = buildFoldCard(
          'npc-sec:memories:' + npcKey,
          1,
          '核心记忆 & 记忆档案',
          '<span class="badge badge-neutral">核心 ' + coreKeys.length + ' / 记忆 ' + memKeys.length + '</span>',
          '<div class="fold-list">' +
            buildFoldCard('npc-coremem-wrap:' + npcKey, 2, '核心记忆', '<span class="badge badge-gold">' + coreKeys.length + ' 条</span>', coreListHtml) +
            buildFoldCard('npc-mem-wrap:' + npcKey, 2, '记忆', '<span class="badge badge-neutral">' + memKeys.length + ' 条</span>', memListHtml) +
          '</div>'
        );

        /* 5. 资源积累 */
        var res = isObj(npc.资源积累) ? npc.资源积累 : {};
        var otherRes = isObj(res.其他可消耗资源) ? res.其他可消耗资源 : {};
        var resKeys = recordKeys(otherRes);

        var otherResHtml = '';
        if (resKeys.length === 0) {
          otherResHtml = '<div class="empty-tip" style="padding:10px;">暂无其他可消耗资源</div>';
        } else {
          otherResHtml = '<div class="fold-list">';
          resKeys.forEach(function (rk) {
            otherResHtml += buildFoldCard(
              'npc-res-item:' + npcKey + ':' + rk,
              3,
              esc(rk),
              '',
              '<div class="text-block">' + esc(otherRes[rk] || '') + '</div>'
            );
          });
          otherResHtml += '</div>';
        }

        var resSec = buildFoldCard(
          'npc-sec:resources:' + npcKey,
          1,
          '资源积累',
          '<span class="badge badge-gold">物资 ' + resKeys.length + ' 项</span>',
          '<div class="field-group">' +
            '<div class="field-title">金钱</div>' +
            '<div class="text-block">' + esc(res.金钱 || '暂无财力描述') + '</div>' +
          '</div>' +
          '<div class="field-group">' +
            buildFoldCard('npc-res-wrap:' + npcKey, 2, '其他可消耗资源', '<span class="badge badge-neutral">' + resKeys.length + ' 项</span>', otherResHtml) +
          '</div>'
        );

        /* 6. NSFW驱动 (已积累事实 + 爱情驱动) */
        var nsfw = isObj(npc.NSFW驱动) ? npc.NSFW驱动 : {};
        var factsObj = isObj(nsfw.已积累事实) ? nsfw.已积累事实 : {};
        var loveObj = isObj(nsfw.爱情驱动) ? nsfw.爱情驱动 : {};
        var factKeys = recordKeys(factsObj);
        var loveKeys = recordKeys(loveObj);

        var factsHtml = '';
        if (factKeys.length === 0) {
          factsHtml = '<div class="empty-tip" style="padding:10px;">暂无已积累事实</div>';
        } else {
          factsHtml = '<div class="fold-list">';
          factKeys.forEach(function (fk) {
            factsHtml += buildFoldCard(
              'npc-nsfw-fact:' + npcKey + ':' + fk,
              3,
              esc(fk),
              '',
              '<div class="text-block">' + esc(factsObj[fk] || '') + '</div>'
            );
          });
          factsHtml += '</div>';
        }

        var loveHtml = '';
        if (loveKeys.length === 0) {
          loveHtml = '<div class="empty-tip" style="padding:10px;">暂无爱情驱动对象</div>';
        } else {
          loveHtml = '<div class="fold-list">';
          loveKeys.forEach(function (lk) {
            var lv = isObj(loveObj[lk]) ? loveObj[lk] : {};
            var lvPct = clampNum(lv.爱情进度, 0, 100, 0);
            var lvPsychFold = buildFoldCard(
              'npc-love-psych:' + npcKey + ':' + lk,
              4,
              '心理剖析 & 主观能动 & 可能行动',
              '',
              '<div class="field-group"><div class="field-title">心理剖析</div><div class="text-block">' + esc(lv.心理剖析 || '无') + '</div></div>' +
              '<div class="field-group"><div class="field-title">主观能动</div><div class="text-block">' + esc(lv.主观能动 || '无') + '</div></div>' +
              '<div class="field-group"><div class="field-title">可能行动</div><div class="text-block">' + esc(lv.可能行动 || '无') + '</div></div>'
            );

            loveHtml += buildFoldCard(
              'npc-love-target:' + npcKey + ':' + lk,
              3,
              '对象: ' + esc(lk),
              '<span class="badge badge-purple">爱情进度 ' + lvPct + '%</span>',
              '<div class="field-group"><div class="field-title">爱情进度</div>' + renderProgressBar(lvPct, 'var(--purple)') + '</div>' +
              '<div class="field-group"><div class="field-title">爱慕程度</div><div class="text-block">' + esc(lv.爱慕程度 || '无') + '</div></div>' +
              '<div class="field-group"><div class="field-title">对象回应</div><div class="text-block">' + esc(lv.对象回应 || '无') + '</div></div>' +
              '<div class="field-group">' + lvPsychFold + '</div>'
            );
          });
          loveHtml += '</div>';
        }

        var nsfwSec = buildFoldCard(
          'npc-sec:nsfw:' + npcKey,
          1,
          'NSFW驱动（私密与爱情驱动）',
          '<span class="badge badge-purple">事实 ' + factKeys.length + ' / 对象 ' + loveKeys.length + '</span>',
          '<div class="fold-list">' +
            buildFoldCard('npc-nsfw-facts-wrap:' + npcKey, 2, '已积累事实', '<span class="badge badge-neutral">' + factKeys.length + ' 条</span>', factsHtml) +
            buildFoldCard('npc-nsfw-love-wrap:' + npcKey, 2, '爱情驱动', '<span class="badge badge-purple">' + loveKeys.length + ' 人</span>', loveHtml) +
          '</div>'
        );

        /* Summary Header + Nested Sections */
        return (
          '<div class="npc-summary-card">' +
            '<div class="npc-summary-head">' +
              '<div class="npc-title-group">' +
                '<span class="npc-main-name">' + esc(npcKey) + '</span>' +
                '<span class="badge badge-neutral">性别: ' + esc(npc.性别 || '无法界定') + '</span>' +
                '<span class="soul-badge">' + esc(npc.魂力等级 || '未知境界') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="kv-grid">' +
              '<div class="kv-item"><span class="kv-label">居住地:</span><span class="kv-val">' + esc(npc.居住地 || '未知') + '</span></div>' +
              '<div class="kv-item"><span class="kv-label">当前所在地:</span><span class="kv-val">' + esc(npc.当前所在地 || '未知') + '</span></div>' +
            '</div>' +
            '<div class="field-group">' +
              '<div class="field-title">与&lt;user&gt;关系描述</div>' +
              '<div class="text-block">' + esc(relDesc || '暂无关系描述') + '</div>' +
            '</div>' +
            '<div class="field-group">' +
              '<div class="field-title">内心话</div>' +
              '<div class="inner-thought-box">“' + esc(npc.内心话 || '……') + '”</div>' +
            '</div>' +
          '</div>' +
          '<div class="fold-list">' +
            relSec +
            actSec +
            intelSec +
            memSec +
            resSec +
            nsfwSec +
          '</div>'
        );
      }

      /* ==================== Render Tab 3: 社交 ==================== */
      function renderSocial(root) {
        var social = isObj(root.社交) ? root.社交 : {};
        var worldLoc = (isObj(root.世界运行情况) && root.世界运行情况.当前位置) ? String(root.世界运行情况.当前位置).trim() : '';
        var container = document.getElementById('social-container');

        if (uiState.socialSubTab === 'dead') {
          var deadObj = isObj(social.死亡角色) ? social.死亡角色 : {};
          var dKeys = recordKeys(deadObj);
          if (dKeys.length === 0) {
            container.innerHTML = '<div class="empty-tip">当前暂无死亡角色记录</div>';
            return;
          }
          var dHtml = '<div class="fold-list">';
          dKeys.forEach(function (dk) {
            var d = isObj(deadObj[dk]) ? deadObj[dk] : {};
            var fid = 'dead:' + dk;
            var meta = '<span class="badge badge-neutral">' + esc(d.死亡时间 || '未知时间') + '</span>';
            var body =
              '<div class="kv-grid">' +
                '<div class="kv-item"><span class="kv-label">姓名:</span><span class="kv-val">' + esc(d.姓名 || dk) + '</span></div>' +
                '<div class="kv-item"><span class="kv-label">死亡时间:</span><span class="kv-val">' + esc(d.死亡时间 || '未知') + '</span></div>' +
              '</div>' +
              '<div class="field-group">' +
                '<div class="field-title">死亡原因</div>' +
                '<div class="text-block">' + esc(d.死亡原因 || '未记录') + '</div>' +
              '</div>';
            dHtml += buildFoldCard(fid, 1, esc(dk), meta, body);
          });
          dHtml += '</div>';
          container.innerHTML = dHtml;
          return;
        }

        /* 社交.人物 */
        var npcsObj = isObj(social.人物) ? social.人物 : {};
        var allKeys = recordKeys(npcsObj);
        if (allKeys.length === 0) {
          container.innerHTML = '<div class="empty-tip">当前暂无社交人物记录</div>';
          return;
        }

        var kw = uiState.npcSearch.trim().toLowerCase();
        var filteredKeys = allKeys.filter(function (k) {
          var item = isObj(npcsObj[k]) ? npcsObj[k] : {};
          var isHere = worldLoc && String(item.当前所在地 || '').trim() === worldLoc;
          if (uiState.npcFilterMode === 'here' && !isHere) return false;
          if (uiState.npcFilterMode === 'away' && isHere) return false;
          if (kw) {
            var hay = (k + ' ' + (item.魂力等级 || '') + ' ' + (item.当前所在地 || '')).toLowerCase();
            if (hay.indexOf(kw) === -1) return false;
          }
          return true;
        });

        if (!uiState.selectedNpc || !npcsObj[uiState.selectedNpc]) {
          uiState.selectedNpc = filteredKeys[0] || allKeys[0];
        } else if (filteredKeys.length > 0 && filteredKeys.indexOf(uiState.selectedNpc) === -1) {
          uiState.selectedNpc = filteredKeys[0];
        }

        var listItemsHtml = '';
        if (filteredKeys.length === 0) {
          listItemsHtml = '<div style="padding:14px;text-align:center;color:var(--text-muted);font-size:12px;">无匹配人物</div>';
        } else {
          filteredKeys.forEach(function (k) {
            var item = isObj(npcsObj[k]) ? npcsObj[k] : {};
            var isHere = worldLoc && String(item.当前所在地 || '').trim() === worldLoc;
            var activeCls = k === uiState.selectedNpc ? ' active' : '';
            listItemsHtml +=
              '<button type="button" class="npc-item-btn' + activeCls + '" data-select-npc="' + esc(k) + '">' +
                '<div class="npc-item-top">' +
                  '<span class="npc-item-name">' + esc(k) + '</span>' +
                  '<span class="badge ' + (isHere ? 'badge-green' : 'badge-neutral') + '">' + (isHere ? '同地' : esc(item.性别 || '未知')) + '</span>' +
                '</div>' +
                '<div class="npc-item-sub">' + esc(item.魂力等级 || '未知魂力') + '</div>' +
              '</button>';
          });
        }

        var detailHtml = (uiState.selectedNpc && isObj(npcsObj[uiState.selectedNpc]))
          ? renderNpcDetail(uiState.selectedNpc, npcsObj[uiState.selectedNpc])
          : '<div class="empty-tip">请从左侧选择人物查看详情</div>';

        var existingInput = document.getElementById('npc-search-input');
        var hadFocus = existingInput && document.activeElement === existingInput;
        var selStart = hadFocus ? existingInput.selectionStart : 0;

        container.innerHTML =
          '<div class="social-layout">' +
            '<div class="npc-sidebar">' +
              '<div class="npc-filter-box">' +
                '<input type="text" class="npc-search-input" id="npc-search-input" placeholder="搜索姓名/魂力/地点..." value="' + esc(uiState.npcSearch) + '" />' +
                '<div class="npc-filter-pills">' +
                  '<button type="button" class="filter-pill-btn' + (uiState.npcFilterMode === 'all' ? ' active' : '') + '" data-npc-filter="all">全部(' + allKeys.length + ')</button>' +
                  '<button type="button" class="filter-pill-btn' + (uiState.npcFilterMode === 'here' ? ' active' : '') + '" data-npc-filter="here">同地</button>' +
                  '<button type="button" class="filter-pill-btn' + (uiState.npcFilterMode === 'away' ? ' active' : '') + '" data-npc-filter="away">异地</button>' +
                '</div>' +
              '</div>' +
              '<div class="npc-list">' + listItemsHtml + '</div>' +
            '</div>' +
            '<div class="npc-detail-pane" id="npc-detail-pane">' +
              detailHtml +
            '</div>' +
          '</div>';

        if (hadFocus) {
          var newInput = document.getElementById('npc-search-input');
          if (newInput) {
            newInput.focus();
            try { newInput.setSelectionRange(selStart, selStart); } catch (e) {}
          }
        }
      }

      /* ==================== Master Render ==================== */
      function renderAll(vars) {
        if (vars !== undefined) latestVars = vars;
        var root = getStatRoot(latestVars);
        renderHeaderAndCounts(root);
        renderProtagonist(root);
        renderWorld(root);
        renderSocial(root);
      }

      /* ==================== Event Delegation & Interactions ==================== */
      document.getElementById('btn-toggle-shell').addEventListener('click', function () {
        uiState.shellCollapsed = !uiState.shellCollapsed;
        var body = document.getElementById('mvu-body');
        body.classList.toggle('collapsed', uiState.shellCollapsed);
        this.textContent = uiState.shellCollapsed ? '展开面板' : '收起面板';
      });

      document.getElementById('main-nav').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-main-tab]');
        if (!btn) return;
        uiState.mainTab = btn.getAttribute('data-main-tab');
        document.querySelectorAll('.main-tab-btn').forEach(function (el) {
          el.classList.toggle('active', el.getAttribute('data-main-tab') === uiState.mainTab);
        });
        document.querySelectorAll('.tab-panel').forEach(function (panel) {
          panel.classList.toggle('active', panel.id === 'panel-' + uiState.mainTab);
        });
      });

      document.getElementById('world-sub-nav').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-world-tab]');
        if (!btn) return;
        uiState.worldSubTab = btn.getAttribute('data-world-tab');
        document.querySelectorAll('#world-sub-nav .sub-tab-btn').forEach(function (el) {
          el.classList.toggle('active', el.getAttribute('data-world-tab') === uiState.worldSubTab);
        });
        renderWorld(getStatRoot(latestVars));
      });

      document.getElementById('social-sub-nav').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-social-tab]');
        if (!btn) return;
        uiState.socialSubTab = btn.getAttribute('data-social-tab');
        document.querySelectorAll('#social-sub-nav .sub-tab-btn').forEach(function (el) {
          el.classList.toggle('active', el.getAttribute('data-social-tab') === uiState.socialSubTab);
        });
        renderSocial(getStatRoot(latestVars));
      });

      /* Bulk expand / collapse in active container */
      function bulkToggleContainer(containerId, expand) {
        var box = document.getElementById(containerId);
        if (!box) return;
        box.querySelectorAll('.fold-card[data-fold-id]').forEach(function (card) {
          var fid = card.getAttribute('data-fold-id');
          if (expand) {
            uiState.openFolds.add(fid);
            card.classList.add('open');
          } else {
            uiState.openFolds.delete(fid);
            card.classList.remove('open');
          }
        });
      }

      document.getElementById('btn-world-expand-all').addEventListener('click', function () {
        if (uiState.worldSubTab === 'conspiracy' && !uiState.conspiracyUnlocked) {
          uiState.conspiracyUnlocked = true;
          renderWorld(getStatRoot(latestVars));
        }
        bulkToggleContainer('world-container', true);
      });

      document.getElementById('btn-world-collapse-all').addEventListener('click', function () {
        bulkToggleContainer('world-container', false);
      });

      document.getElementById('btn-social-expand-all').addEventListener('click', function () {
        bulkToggleContainer('social-container', true);
      });

      document.getElementById('btn-social-collapse-all').addEventListener('click', function () {
        bulkToggleContainer('social-container', false);
      });

      /* Delegated clicks inside panels */
      document.getElementById('mvu-shell').addEventListener('click', function (e) {
        /* Fold toggle */
        var foldBtn = e.target.closest('[data-toggle-fold]');
        if (foldBtn) {
          var fid = foldBtn.getAttribute('data-toggle-fold');
          var card = foldBtn.closest('.fold-card');
          if (uiState.openFolds.has(fid)) {
            uiState.openFolds.delete(fid);
            if (card) card.classList.remove('open');
          } else {
            uiState.openFolds.add(fid);
            if (card) card.classList.add('open');
          }
          return;
        }

        /* Conspiracy lock toggle */
        if (e.target.closest('#btn-toggle-conspiracy-lock')) {
          uiState.conspiracyUnlocked = !uiState.conspiracyUnlocked;
          renderWorld(getStatRoot(latestVars));
          return;
        }

        /* Select NPC */
        var npcBtn = e.target.closest('[data-select-npc]');
        if (npcBtn) {
          uiState.selectedNpc = npcBtn.getAttribute('data-select-npc');
          renderSocial(getStatRoot(latestVars));
          return;
        }

        /* Filter NPC */
        var filterBtn = e.target.closest('[data-npc-filter]');
        if (filterBtn) {
          uiState.npcFilterMode = filterBtn.getAttribute('data-npc-filter');
          renderSocial(getStatRoot(latestVars));
          return;
        }

        /* Open Avatar Modal */
        if (e.target.closest('#btn-open-avatar-modal')) {
          var root = getStatRoot(latestVars);
          var curUrl = (isObj(root.主角数据) && root.主角数据.头像立绘) ? root.主角数据.头像立绘 : '';
          document.getElementById('avatar-url-input').value = curUrl;
          document.getElementById('avatar-modal').classList.add('open');
        }
      });

      document.getElementById('mvu-shell').addEventListener('input', function (e) {
        if (e.target && e.target.id === 'npc-search-input') {
          uiState.npcSearch = e.target.value;
          renderSocial(getStatRoot(latestVars));
        }
      });

      /* Avatar Modal Handlers */
      document.getElementById('btn-avatar-cancel').addEventListener('click', function () {
        document.getElementById('avatar-modal').classList.remove('open');
      });

      document.getElementById('avatar-modal').addEventListener('click', function (e) {
        if (e.target.id === 'avatar-modal') {
          document.getElementById('avatar-modal').classList.remove('open');
        }
      });

      document.getElementById('btn-avatar-save').addEventListener('click', function () {
        var newUrl = document.getElementById('avatar-url-input').value.trim();
        document.getElementById('avatar-modal').classList.remove('open');

        if (window.Mvu && typeof window.Mvu.setMvuVariable === 'function') {
          try {
            var targetPath = (isObj(latestVars) && !isObj(latestVars.stat_data) && isObj(latestVars.主角数据))
              ? '主角数据.头像立绘'
              : 'stat_data.主角数据.头像立绘';
            window.Mvu.setMvuVariable(targetPath, newUrl);
          } catch (err) {
            console.error('Update avatar via Mvu failed:', err);
          }
        }
        /* Immediate local reflect */
        var root = getStatRoot(latestVars);
        if (!isObj(root.主角数据)) root.主角数据 = {};
        root.主角数据.头像立绘 = newUrl;
        renderProtagonist(root);
      });

      /* Preview Mode Buttons */
      document.getElementById('btn-load-demo').addEventListener('click', function () {
        renderAll(JSON.parse(JSON.stringify(DEMO_DATA)));
      });
      document.getElementById('btn-load-empty').addEventListener('click', function () {
        renderAll({ stat_data: {} });
      });

      /* ==================== SillyTavern MVU Initialization ==================== */
      async function bootMvu() {
        if (isSillyTavern) {
          await window.waitGlobalInitialized('Mvu');
          var pullAndRender = function () {
            var vars = typeof window.getAllVariables === 'function' ? window.getAllVariables() : {};
            renderAll(vars);
          };
          if (typeof window.eventOn === 'function' && window.Mvu && window.Mvu.events) {
            window.eventOn(window.Mvu.events.VARIABLE_UPDATE_ENDED, pullAndRender);
          }
          pullAndRender();
        } else {
          document.getElementById('preview-banner').classList.add('visible');
          renderAll(JSON.parse(JSON.stringify(DEMO_DATA)));
        }
      }

      var runner = typeof window.errorCatched === 'function' ? window.errorCatched(bootMvu) : bootMvu;
      if (typeof window.$ === 'function') {
        window.$(runner);
      } else if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', runner);
      } else {
        runner();
      }
    })();
  }

  if (document.body) {
    mountMvuStatusbar();
  } else {
    document.addEventListener('DOMContentLoaded', mountMvuStatusbar);
  }
})();