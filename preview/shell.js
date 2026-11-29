/*
 * Preview harness only - not part of the theme.
 * Wraps the page's `.workspace-leaf-content` in a replica of the Obsidian 1.15 workspace DOM
 * (ribbon, file explorer, tab bar, view header, status bar) so theme.css can be rendered in
 * headless Chrome without launching Obsidian.
 *
 * Options go in the URL hash, comma separated:
 *   dark            use .theme-dark
 *   class=a+b       extra body classes (Style Settings options)
 *   scroll=600      scroll the note by that many pixels
 *   outline         show the outline in a right sidebar
 *   prompt          open the quick switcher
 *   snippets=a+b    also load snippets/accession-a.css and snippets/accession-b.css
 *   palette         open the command palette
 *   settings        open Settings > Appearance
 *   force           render hover and focus-visible states (and a tooltip) on a few controls;
 *                   needs Chrome's --allow-file-access-from-files to read the stylesheets
 *   mobile          phone shell (.is-mobile.is-phone): no sidebars, bottom navbar
 *   print           what Obsidian's PDF export prints: body > .print > the rendered note
 */
(function () {
  const options = Object.fromEntries(
    decodeURIComponent(location.hash.slice(1)).split(",").filter(Boolean).map((part) => {
      const [key, value = "1"] = part.split("=");
      return [key, value];
    })
  );
  const body = document.body;
  if (options.dark) body.classList.replace("theme-light", "theme-dark");
  if (options.class) body.classList.add(...options.class.split("+"));
  (options.snippets ? options.snippets.split("+") : []).forEach((name) => {
    document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="../snippets/accession-${name}.css">`);
  });

  const paths = {
    file: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v5h6",
    files: "M20 7h-3a2 2 0 0 1-2-2V2M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2zM3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8",
    search: "m21 21-4.3-4.3M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16",
    bookmark: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
    graph: "M5 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6M7.5 7.5l3 8M16.5 7.5l-3 8",
    canvas: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
    command: "m4 17 6-6-6-6M12 19h8",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1",
    help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
    sidebar: "M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 3v18",
    chevron: "m9 18 6-6-6-6",
    down: "m6 9 6 6 6-6",
    x: "M18 6 6 18M6 6l12 12",
    plus: "M5 12h14M12 5v14",
    left: "m12 19-7-7 7-7M19 12H5",
    right: "M5 12h14M12 5l7 7-7 7",
    book: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",
    more: "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2M12 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2M12 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2",
    edit: "M12 20h9M16.4 3.6a2 2 0 0 1 3 3L7 19l-4 1 1-4z",
    list: "M3 12h.01M3 18h.01M3 6h.01M8 12h13M8 18h13M8 6h13",
    text: "M17 6.1H3M21 12.1H3M15.1 18H3",
    tags: "M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4zM7.5 7.5h.01",
    calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2",
    link: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.800 1.700M14 11a5 5 0 0 0-7.500-.500l-3 3a5 5 0 0 0 7 7l1.700-1.700",
    copy: "M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2",
    // callout icons
    pencil: "M12 20h9M16.4 3.6a2 2 0 0 1 3 3L7 19l-4 1 1-4z",
    info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 16v-4M12 8h.01",
    warning: "m21.7 18-8-14a2 2 0 0 0-3.500 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.700-3M12 9v4M12 17h.01",
    tip: "M8.500 14.500A2.500 2.500 0 0 0 11 12c0-1.400-.500-2-1-3-1.100-2.100-.200-4 2-6 .500 2.500 2 4.900 4 6.500 2 1.600 3 3.500 3 5.500a7 7 0 1 1-14 0c0-1.200.400-2.300 1-3a2.500 2.500 0 0 0 2.500 2.500",
    quote: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2v2a4 4 0 0 0 4-4V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2v2a4 4 0 0 0 4-4V5a2 2 0 0 0-2-2z",
    source: "M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
    provenance: "M12 10a2 2 0 0 0-2 2c0 1-.100 2.500-.300 4M14 13.100c0 2.400 0 6.400-1 8.900M17.300 21c.100-.600.400-2.300.500-3M2 12a10 10 0 0 1 18-6M2 16h.01M21.800 16c.200-2 .100-5.400 0-6M5 19.500C5.500 18 6 15 6 12a6 6 0 0 1 .300-2M8.700 22c.200-.700.400-1.300.600-2M9 6.800a6 6 0 0 1 9 5.200v2",
    memory: "M3 3h18a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4",
    finding: "M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2zM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",
    "todo-next": "m6 17 5-5-5-5M13 17l5-5-5-5",
  };
  const icon = (name, extra = "") =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon ${extra}"><path d="${paths[name]}"/></svg>`;
  const triangle = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon right-triangle"><path d="M3 8L12 17L21 8"/></svg>';

  // Obsidian nests block embeds inside <p>, which an HTML parser will not do: move them in.
  document.querySelectorAll("[data-embed-slot]").forEach((slot) => slot.append(slot.nextElementSibling));

  // Icons Obsidian would insert with JavaScript.
  document.querySelectorAll(".callout").forEach((callout) => {
    const slot = callout.querySelector(".callout-icon");
    if (slot) slot.innerHTML = icon(paths[callout.dataset.callout] ? callout.dataset.callout : "pencil");
  });
  document.querySelectorAll("[data-icon]").forEach((slot) => { slot.innerHTML = icon(slot.dataset.icon); });
  document.querySelectorAll(".heading-collapse-indicator, .metadata-properties-heading .collapse-indicator").forEach((slot) => { slot.innerHTML = triangle; });

  // The synthetic vault. Folders are arrays, [name, children, collapsed].
  const vault = [
    ["Hermes Memory", [
      ["Topics", ["Field recordings", "General", "Seed library", "Tide tables"]],
      ["Types", ["Facts", "Insights", "Preferences", "Tasks and progress"]],
      "Hermes Memory Index",
    ]],
    ["Research", ["Extraction sheet", "Marsh seed bank review", "Screening log"]],
    ["Drafts", ["Abstract v2", "Methods chapter"]],
    ["Attachments", [], true],
    "Reading list",
  ];
  const activePath = body.dataset.path;
  const tree = (items, prefix) => items.map((item) => {
    if (typeof item === "string") {
      const path = `${prefix}${item}.md`;
      return `<div class="tree-item nav-file"><div class="tree-item-self nav-file-title tappable is-clickable${path === activePath ? " is-active" : ""}" data-path="${path}" draggable="true"><div class="tree-item-inner nav-file-title-content">${item}</div></div></div>`;
    }
    const [name, children, collapsed] = item;
    return `<div class="tree-item nav-folder${collapsed ? " is-collapsed" : ""}"><div class="tree-item-self nav-folder-title is-clickable mod-collapsible" data-path="${prefix}${name}" draggable="true"><div class="tree-item-icon collapse-icon${collapsed ? " is-collapsed" : ""}">${triangle}</div><div class="tree-item-inner nav-folder-title-content">${name}</div></div><div class="tree-item-children nav-folder-children">${collapsed ? "" : tree(children, `${prefix}${name}/`)}</div></div>`;
  }).join("");

  const segments = activePath.replace(/\.md$/, "").split("/");
  const title = segments.pop();
  const tab = (name, active) =>
    `<div class="workspace-tab-header tappable${active ? " is-active" : ""}" draggable="true" data-type="markdown" aria-label="${name}"><div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-icon">${icon("file")}</div><div class="workspace-tab-header-inner-title">${name}</div><div class="workspace-tab-header-status-container"></div><div class="workspace-tab-header-inner-close-button" aria-label="Close">${icon("x")}</div></div></div>`;
  const tabs = [title, ...["Marsh seed bank review", "Methods chapter", "Seed library"].filter((name) => name !== title).slice(0, 2)];
  const sideTab = (type, name, active) =>
    `<div class="workspace-tab-header tappable${active ? " is-active" : ""}" draggable="true" data-type="${type}" aria-label="${name}"><div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-icon">${icon(name)}</div><div class="workspace-tab-header-inner-title">${type}</div></div></div>`;
  const ribbonAction = (name, label) => `<div class="clickable-icon side-dock-ribbon-action" aria-label="${label}">${icon(name)}</div>`;

  const leaf = document.querySelector(".workspace-leaf-content");
  const mode = leaf.dataset.mode;
  leaf.insertAdjacentHTML("afterbegin", `
    <div class="view-header">
      <div class="view-header-left"><div class="view-header-nav-buttons"><button class="clickable-icon" aria-label="Navigate back">${icon("left")}</button><button class="clickable-icon" aria-label="Navigate forward" aria-disabled="true">${icon("right")}</button></div></div>
      <div class="view-header-title-container mod-at-start mod-fade">
        <div class="view-header-title-parent">${segments.map((s) => `<span class="view-header-breadcrumb" draggable="true">${s}</span><span class="view-header-breadcrumb-separator">/</span>`).join("")}</div>
        <div class="view-header-title" tabindex="-1" contenteditable="true">${title}</div>
      </div>
      <div class="view-actions"><a class="clickable-icon view-action" aria-label="${mode === "preview" ? "Current view: reading" : "Current view: editing"}">${icon(mode === "preview" ? "book" : "edit")}</a><a class="clickable-icon view-action" aria-label="More options">${icon("more")}</a></div>
    </div>`);

  // Outline, built from the note's own headings.
  const outline = () => {
    let html = "";
    let depth = 0;
    leaf.querySelectorAll(".markdown-preview-sizer > div > :is(h1, h2, h3), .cm-content > .HyperMD-header").forEach((heading) => {
      const level = Number(heading.tagName[1]) || Number(heading.className.match(/HyperMD-header-(\d)/)[1]);
      while (depth >= level) { html += "</div></div>"; depth -= 1; }
      while (depth < level - 1) { html += '<div class="tree-item"><div class="tree-item-children">'; depth += 1; }
      html += `<div class="tree-item"><div class="tree-item-self is-clickable"><div class="tree-item-inner">${heading.textContent.trim()}</div></div><div class="tree-item-children">`;
      depth = level;
    });
    return html + "</div></div>".repeat(depth);
  };

  const app = document.createElement("div");
  app.className = "app-container";
  app.innerHTML = `
    <div class="horizontal-main-container">
      <div class="workspace is-left-sidedock-open${options.outline ? " is-right-sidedock-open" : ""}">
        <div class="workspace-ribbon side-dock-ribbon mod-left">
          <div class="sidebar-toggle-button mod-left" aria-label="Collapse"><div class="clickable-icon">${icon("sidebar")}</div></div>
          <div class="side-dock-actions">${ribbonAction("search", "Open quick switcher")}${ribbonAction("graph", "Open graph view")}${ribbonAction("canvas", "Create new canvas")}${ribbonAction("calendar", "Open today's daily note")}${ribbonAction("command", "Open command palette")}</div>
          <div class="side-dock-settings">${ribbonAction("help", "Help")}${ribbonAction("settings", "Settings")}</div>
        </div>
        <div class="workspace-split mod-horizontal mod-sidedock mod-left-split mod-primary-split" style="width: 272px;">
          <div class="workspace-tabs mod-top mod-top-left-space">
            <hr class="workspace-leaf-resize-handle">
            <div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner">${sideTab("file-explorer", "files", true)}${sideTab("search", "search")}${sideTab("bookmarks", "bookmark")}</div><div class="workspace-tab-header-spacer"></div></div>
            <div class="workspace-tab-container">
              <div class="workspace-leaf"><hr class="workspace-leaf-resize-handle">
                <div class="workspace-leaf-content" data-type="file-explorer">
                  <div class="nav-header"><div class="nav-buttons-container"><div class="clickable-icon nav-action-button" aria-label="New note">${icon("edit")}</div><div class="clickable-icon nav-action-button" aria-label="New folder">${icon("plus")}</div><div class="clickable-icon nav-action-button" aria-label="Change sort order">${icon("list")}</div><div class="clickable-icon nav-action-button" aria-label="Collapse all">${icon("down")}</div></div></div>
                  <div class="nav-files-container node-insert-event"><div><div class="tree-item nav-folder mod-root"><div class="tree-item-children nav-folder-children"><div style="width: 240px; height: 0.1px; margin-bottom: 0px;"></div>${tree(vault, "")}</div></div></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="workspace-split mod-vertical mod-root">
          <div class="workspace-tabs mod-active mod-top mod-top-right-space">
            <hr class="workspace-leaf-resize-handle">
            <div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner">${tabs.map((name, i) => tab(name, i === 0)).join("")}</div><div class="workspace-tab-header-new-tab"><span class="clickable-icon" aria-label="New tab">${icon("plus")}</span></div><div class="workspace-tab-header-spacer"></div><div class="workspace-tab-header-tab-list"><span class="clickable-icon" aria-label="Tab list">${icon("down")}</span></div></div>
            <div class="workspace-tab-container"><div class="workspace-leaf mod-active"><hr class="workspace-leaf-resize-handle"></div></div>
          </div>
        </div>
        ${options.outline ? `
        <div class="workspace-split mod-horizontal mod-sidedock mod-right-split mod-secondary-split" style="width: 250px;">
          <div class="workspace-tabs mod-top mod-top-right-space">
            <hr class="workspace-leaf-resize-handle">
            <div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner">${sideTab("outline", "list", true)}${sideTab("backlink", "link")}${sideTab("tag", "tags")}</div><div class="workspace-tab-header-spacer"></div></div>
            <div class="workspace-tab-container"><div class="workspace-leaf"><hr class="workspace-leaf-resize-handle"><div class="workspace-leaf-content" data-type="outline"><div class="view-content node-insert-event">${outline()}</div></div></div></div>
          </div>
        </div>` : ""}
      </div>
    </div>
    <div class="status-bar"><div class="status-bar-item plugin-backlink mod-clickable"><span class="status-bar-item-segment">3 backlinks</span></div><div class="status-bar-item plugin-editor-status mod-clickable" aria-label="${mode === "preview" ? "Reading" : "Editing"}">${icon(mode === "preview" ? "book" : "edit")}</div><div class="status-bar-item plugin-word-count"><span class="status-bar-item-segment">${leaf.textContent.trim().split(/\s+/).length.toLocaleString("en")} words</span><span class="status-bar-item-segment">${leaf.textContent.trim().length.toLocaleString("en")} characters</span></div></div>`;
  body.append(app);
  app.querySelector(".mod-root .workspace-leaf").append(leaf);

  if (options.prompt) {
    const result = (name, folder, selected) => `<div class="suggestion-item mod-complex${selected ? " is-selected" : ""}"><div class="suggestion-content"><div class="suggestion-title">${name}</div><div class="suggestion-note">${folder}</div></div><div class="suggestion-aux"></div></div>`;
    body.insertAdjacentHTML("beforeend", `<div class="modal-container mod-dim"><div class="modal-bg" style="opacity: 0.85;"></div><div class="prompt"><div class="prompt-input-container"><input class="prompt-input" enterkeyhint="done" type="text" placeholder="Find or create a note..." value="seed"><div class="prompt-input-cta"></div><div class="search-input-clear-button"></div></div><div class="prompt-results">${result("Seed library", "Hermes Memory/Topics", true)}${result("Marsh seed bank review", "Research")}${result("Extraction sheet", "Research")}${result("Methods chapter", "Drafts")}</div><div class="prompt-instructions"><div class="prompt-instruction"><span class="prompt-instruction-command">↑↓</span><span>to navigate</span></div><div class="prompt-instruction"><span class="prompt-instruction-command">↵</span><span>to open</span></div><div class="prompt-instruction"><span class="prompt-instruction-command">⌘ ↵</span><span>to open in new tab</span></div><div class="prompt-instruction"><span class="prompt-instruction-command">esc</span><span>to dismiss</span></div></div></div></div>`);
  }

  if (options.scroll) {
    const scroller = leaf.querySelector(".markdown-preview-view, .cm-scroller");
    scroller.scrollTop = Number(options.scroll);
  }

  if (options.palette) {
    // Obsidian's stylesheet adds the ": " after a command's prefix.
    const command = (prefix, name, keys, selected) => `<div class="suggestion-item mod-complex${selected ? " is-selected" : ""}"><div class="suggestion-content"><div class="suggestion-title">${prefix ? `<span class="suggestion-prefix">${prefix.replace(": ", "")}</span>` : ""}<span>${name}</span></div></div><div class="suggestion-aux">${keys ? `<kbd class="suggestion-hotkey">${keys}</kbd>` : ""}</div></div>`;
    body.insertAdjacentHTML("beforeend", `<div class="modal-container mod-dim"><div class="modal-bg" style="opacity: 0.85;"></div><div class="prompt"><div class="prompt-input-container"><input class="prompt-input" enterkeyhint="done" type="text" placeholder="Select a command..." value="toggle"><div class="prompt-input-cta"></div><div class="search-input-clear-button"></div></div><div class="prompt-results">${command("Editor: ", "Toggle checkbox status", "⌘ L", true)}${command("", "Toggle reading view", "⌘ E")}${command("", "Toggle left sidebar", "")}${command("Editor: ", "Toggle bold", "⌘ B")}${command("Editor: ", "Toggle fold on the current line", "")}${command("Style Settings: ", "Show style settings view", "")}</div><div class="prompt-instructions"><div class="prompt-instruction"><span class="prompt-instruction-command">↑↓</span><span>to navigate</span></div><div class="prompt-instruction"><span class="prompt-instruction-command">↵</span><span>to use</span></div><div class="prompt-instruction"><span class="prompt-instruction-command">esc</span><span>to dismiss</span></div></div></div></div>`);
  }

  if (options.settings) {
    const nav = (name, glyph, active) => `<div class="vertical-tab-nav-item tappable${active ? " is-active" : ""}"><div class="vertical-tab-nav-item-icon">${icon(glyph)}</div><div class="vertical-tab-nav-item-title">${name}</div><div class="vertical-tab-nav-item-chevron"></div></div>`;
    const item = (name, description, control) => `<div class="setting-item"><div class="setting-item-info"><div class="setting-item-name">${name}</div><div class="setting-item-description">${description}</div></div><div class="setting-item-control">${control}</div></div>`;
    const heading = (name, description = "") => `<div class="setting-item setting-item-heading"><div class="setting-item-info"><div class="setting-item-name">${name}</div><div class="setting-item-description">${description}</div></div><div class="setting-item-control"></div></div>`;
    const toggle = (on, extra = "") => `<div class="checkbox-container${on ? " is-enabled" : ""}${extra}" tabindex="0"><input type="checkbox" tabindex="-1"></div>`;
    const snippet = (name, on) => `<div class="setting-item mod-toggle"><div class="setting-item-info"><div class="setting-item-name">${name}</div><div class="setting-item-description">Apply CSS snippet at "vault/.obsidian/snippets/${name}.css".</div></div><div class="setting-item-control">${toggle(on)}</div></div>`;
    const learnMore = '<a href="https://example.org/css-snippets" class="external-link" target="_blank" rel="noopener nofollow">Learn more</a>';
    body.insertAdjacentHTML("beforeend", `<div class="modal-container mod-dim"><div class="modal-bg" style="opacity: 0.85;"></div>
      <div class="modal mod-settings mod-sidebar-layout"><div class="modal-close-button" aria-label="Close">${icon("x")}</div><div class="modal-header"><div class="modal-title"></div></div>
      <div class="modal-content vertical-tabs-container">
        <div class="vertical-tab-header"><div class="vertical-tab-header-group-container">
          <div class="vertical-tab-header-group"><div class="vertical-tab-header-group-title">Options</div><div class="vertical-tab-header-group-items">${nav("General", "settings")}${nav("Editor", "edit")}${nav("Files and links", "files")}${nav("Appearance", "book", true)}${nav("Hotkeys", "command")}${nav("Core plugins", "canvas")}${nav("Community plugins", "plus")}</div></div>
          <div class="vertical-tab-header-group"><div class="vertical-tab-header-group-title">Community plugins</div><div class="vertical-tab-header-group-items" data-section="community-plugins">${nav("Style Settings", "list")}</div></div>
        </div></div>
        <div class="vertical-tab-content-container"><div class="vertical-tab-content">
          <div class="setting-group">${heading("Appearance")}<div class="setting-items">
            ${item("Base color scheme", "Choose Obsidian's default color scheme.", '<select class="dropdown"><option>Adapt to system</option></select>')}
            ${item("Accent color", "Choose the accent color used throughout the app.", `<span class="clickable-icon extra-setting-button" aria-label="Restore default">${icon("left")}</span><input type="color" value="#a32321">`)}
            ${item("Themes", "Manage installed themes and browse community themes.", '<select class="dropdown"><option>Accession</option></select><button class="mod-cta">Manage</button>')}
          </div></div>
          <div class="setting-group">${heading("Font")}<div class="setting-items">
            ${item("Interface font", "Set base font for all of Obsidian.", "<button>Manage</button>")}
            ${item("Font size", "Font size in pixels that affects editor and preview.", `<span class="clickable-icon extra-setting-button" aria-label="Restore default">${icon("left")}</span><input class="slider" type="range" min="10" max="30" step="1" value="17">`)}
            ${item("Quick font size adjustment", "Adjust the font size using Ctrl + Scroll, or using the trackpad pinch-zoom gesture.", toggle(false))}
          </div></div>
          <div class="setting-group mod-list">${heading("CSS snippets", `Add CSS files to your vault to customise the look of the app. ${learnMore}`)}<div class="setting-items">
            <div class="setting-item mod-empty-state"><div class="setting-item-info"><div class="setting-item-name">No CSS snippets found in the snippets folder.</div><div class="setting-item-description">The folder is "vault/.obsidian/snippets". ${learnMore}</div></div><div class="setting-item-control"><span class="clickable-icon extra-setting-button" aria-label="Reload snippets">${icon("copy")}</span><span class="clickable-icon extra-setting-button" aria-label="Open snippets folder">${icon("files")}</span></div></div>
            ${snippet("accession-cards", true)}${snippet("accession-tag-labels", true)}${snippet("accession-typewriter", false)}
          </div></div>
          <div class="setting-group"><div class="setting-items"><div class="message mod-info setting-message">Snippets are applied on top of the active theme. ${learnMore}</div>
            ${item("Search settings", "A text field, to show the input ground and its focus ring.", '<input type="text" placeholder="Search..." value="snippet">')}</div></div>
        </div></div>
      </div></div></div>`);
    // settings=420 scrolls the open section, e.g. down to CSS snippets.
    if (Number(options.settings) > 1) document.querySelector(".vertical-tab-content").scrollTop = Number(options.settings);
  }

  if (options.mobile) {
    body.classList.add("is-mobile", "is-phone");
    app.querySelector(".mod-root .workspace-tabs").classList.add("mod-visible");
    app.querySelectorAll(".workspace-ribbon, .mod-left-split, .status-bar, .mod-root .workspace-tab-header-container").forEach((el) => el.remove());
    app.querySelector(".workspace").classList.remove("is-left-sidedock-open");
    const action = (name, label) => `<div class="mobile-navbar-action clickable-icon" aria-label="${label}">${icon(name)}</div>`;
    app.insertAdjacentHTML("beforeend", `<div class="mobile-navbar"><div class="mobile-navbar-actions">${action("left", "Navigate back")}${action("right", "Navigate forward")}${action("search", "Quick switcher")}${action("plus", "New tab")}${action("files", "Tabs")}${action("list", "Menu")}</div></div>`);
  }

  if (options.force) {
    // Copies of every rule that mentions :hover or :focus-visible, with the pseudo-class swapped for a
    // class, so the real declarations render in a static screenshot.
    let css = "";
    [...document.styleSheets].forEach((sheet) => {
      let rules = [];
      try { rules = [...sheet.cssRules]; } catch (error) { console.warn("force: cannot read", sheet.href); }
      rules.forEach((rule) => {
        if (/:hover|:focus-visible/.test(rule.cssText)) css += rule.cssText.replaceAll(":hover", ".pv-hover").replaceAll(":focus-visible", ".pv-focus") + "\n";
      });
    });
    document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);
    const first = (selector) => document.querySelector(selector);
    const hover = (el) => { for (let node = el; node && node !== body; node = node.parentElement) node.classList.add("pv-hover"); };
    const tip = (el, text, side) => {
      const box = el.getBoundingClientRect();
      // Obsidian keeps a tooltip inside the window; do the same for one that sits near the right edge.
      const at = side === "right" ? `top: ${box.top + box.height / 2 - 12}px; left: ${box.right + 8}px; transform: none;` : `top: ${box.bottom + 8}px; left: ${Math.min(box.left + box.width / 2, innerWidth - 60)}px; width: max-content;`;
      body.insertAdjacentHTML("beforeend", `<div class="tooltip${side === "right" ? " mod-right" : ""}" style="${at}">${text}<div class="tooltip-arrow"></div></div>`);
    };
    [
      '.nav-file-title[data-path="Research/Screening log.md"]', '.side-dock-ribbon-action[aria-label="Open graph view"]',
      ".mod-root .workspace-tab-header:nth-child(2)", ".markdown-rendered a.internal-link", ".markdown-rendered tbody tr:nth-child(2)",
      ".modal button:not(.mod-cta)", ".modal .setting-item:nth-child(2)", ".canvas-node:nth-of-type(2)", ".graph-controls-button",
    ].map(first).filter(Boolean).forEach(hover);
    [
      '.nav-file-title[data-path="Drafts/Methods chapter.md"]', '.side-dock-ribbon-action[aria-label="Settings"]',
      ".view-actions .view-action:last-child", ".markdown-rendered a.external-link", ".markdown-rendered a.tag", ".task-list-item-checkbox",
      ".modal button.mod-cta", ".modal .checkbox-container:not(.is-enabled)", '.modal input[type="text"]', ".modal .vertical-tab-nav-item:nth-child(2)",
    ].map(first).filter(Boolean).forEach((el) => el.classList.add("pv-focus"));
    const ribbon = first('.side-dock-ribbon-action[aria-label="Open graph view"]');
    if (ribbon) tip(ribbon, "Open graph view", "right");
    const action = first(".view-actions .view-action:last-child");
    if (action) tip(action, "More options", "below");
  }

  if (options.print) {
    const sheet = document.createElement("div");
    sheet.className = "print";
    const view = leaf.querySelector(".markdown-preview-view");
    view.classList.remove("show-properties"); // the export does not print properties
    sheet.append(view);
    body.append(sheet);
    app.remove();
  }
})();
