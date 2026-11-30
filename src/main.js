
/* ============================================================
   VENOM RWA PLATFORM
   THE SHELBY PREDATOR ENTERPRISE
   THE COBRA WAY | 427 PROTOCOL

   MASTER APPLICATION FRAME
   V1.0
   ============================================================ */

   import "./style.css";

   /* ============================================================
      01. PLATFORM CONFIGURATION
      ============================================================ */
   
   const PLATFORM = {
     name: "VENOM RWA",
     fullName: "VENOM REAL WORLD ASSET PLATFORM",
     parent: "THE SHELBY PREDATOR ENTERPRISE",
     protocol: "427 PROTOCOL",
     version: "1.0.0",
     network: "SUI",
     environment: "DEVELOPMENT",
     status: "OPERATIONAL"
   };
   
   /* ============================================================
      02. MASTER APPLICATION STATE
      ============================================================ */
   
   const state = {
     page: "overview",
     selectedAsset: null,
     search: "",
     category: "All Assets",
     sidebarOpen: true,
     notifications: [],
     portfolio: "Institutional",
     network: "Sui Testnet"
   };
   
   /* ============================================================
      03. ASSET DATABASE
      Demonstration data — replace with live APIs.
      ============================================================ */
   
   const assets = [
     {
       id: "RWA-001",
       name: "Commercial Real Estate Fund",
       symbol: "CRE",
       category: "Real Estate",
       value: 125000000,
       tokenized: 85000000,
       yield: 7.8,
       change: 4.25,
       holders: 1248,
       status: "Active",
       risk: "Moderate",
       location: "United States",
       description: "Diversified commercial property portfolio."
     },
     {
       id: "RWA-002",
       name: "Private Credit Portfolio",
       symbol: "PCRED",
       category: "Private Credit",
       value: 85000000,
       tokenized: 62000000,
       yield: 10.2,
       change: 2.85,
       holders: 856,
       status: "Active",
       risk: "Elevated",
       location: "North America",
       description: "Institutional private credit exposure."
     },
     {
       id: "RWA-003",
       name: "US Treasury Portfolio",
       symbol: "UST",
       category: "Treasuries",
       value: 210000000,
       tokenized: 185000000,
       yield: 4.6,
       change: 1.12,
       holders: 2845,
       status: "Active",
       risk: "Low",
       location: "United States",
       description: "Tokenized government debt exposure."
     },
     {
       id: "RWA-004",
       name: "Industrial Infrastructure",
       symbol: "INFRA",
       category: "Infrastructure",
       value: 175000000,
       tokenized: 110000000,
       yield: 8.4,
       change: 3.45,
       holders: 965,
       status: "Active",
       risk: "Moderate",
       location: "Global",
       description: "Infrastructure and industrial asset portfolio."
     },
     {
       id: "RWA-005",
       name: "Strategic Commodity Reserve",
       symbol: "COM",
       category: "Commodities",
       value: 95000000,
       tokenized: 70000000,
       yield: 5.9,
       change: -1.25,
       holders: 632,
       status: "Active",
       risk: "Moderate",
       location: "Global",
       description: "Commodity-backed asset structure."
     },
     {
       id: "RWA-006",
       name: "Intellectual Property Fund",
       symbol: "IPF",
       category: "IP Royalties",
       value: 45000000,
       tokenized: 28000000,
       yield: 9.5,
       change: 6.35,
       holders: 418,
       status: "Review",
       risk: "Elevated",
       location: "United States",
       description: "Intellectual property and royalty revenue."
     },
     {
       id: "RWA-007",
       name: "Equity Opportunities Fund",
       symbol: "EQF",
       category: "Equities",
       value: 130000000,
       tokenized: 95000000,
       yield: 6.2,
       change: 5.12,
       holders: 1542,
       status: "Active",
       risk: "Moderate",
       location: "Global",
       description: "Structured equity investment exposure."
     },
     {
       id: "RWA-008",
       name: "Environmental Credit Portfolio",
       symbol: "ECO",
       category: "Environmental",
       value: 32000000,
       tokenized: 18000000,
       yield: 7.1,
       change: 2.15,
       holders: 286,
       status: "Active",
       risk: "Elevated",
       location: "Global",
       description: "Environmental and carbon credit assets."
     }
   ];
   
   /* ============================================================
      04. PLATFORM INTELLIGENCE
      ============================================================ */
   
   const aiAgents = [
     {
       name: "ELEANOR",
       role: "Executive Intelligence",
       status: "ONLINE",
       task: "Platform coordination"
     },
     {
       name: "TITAN",
       role: "Asset Intelligence",
       status: "ONLINE",
       task: "Asset analysis"
     },
     {
       name: "KRONOS",
       role: "Risk Intelligence",
       status: "ONLINE",
       task: "Risk monitoring"
     },
     {
       name: "OMEGA",
       role: "Orchestration",
       status: "ONLINE",
       task: "Workflow coordination"
     },
     {
       name: "HELIOS",
       role: "Data Intelligence",
       status: "ONLINE",
       task: "Market data analysis"
     },
     {
       name: "ZEUS",
       role: "Security Oversight",
       status: "ONLINE",
       task: "Security monitoring"
     },
     {
       name: "ARES",
       role: "Execution Intelligence",
       status: "STANDBY",
       task: "Human-approved execution"
     }
   ];
   
   /* ============================================================
      05. NAVIGATION ARCHITECTURE
      ============================================================ */
   
   const navigation = [
     {
       group: "COMMAND",
       items: [
         ["overview", "◈", "RWA Command Center"],
         ["analytics", "▥", "Market Analytics"],
         ["intelligence", "◉", "VENOM Intelligence"]
       ]
     },
     {
       group: "ASSET ECOSYSTEM",
       items: [
         ["registry", "▦", "Asset Registry"],
         ["tokenization", "⬡", "Tokenization Factory"],
         ["marketplace", "◇", "RWA Marketplace"],
         ["portfolio", "▤", "Portfolio Manager"]
       ]
     },
     {
       group: "OPERATIONS",
       items: [
         ["compliance", "⬢", "Compliance Center"],
         ["transactions", "⇄", "Transactions"],
         ["treasury", "◫", "Treasury Operations"],
         ["documents", "▧", "Document Vault"]
       ]
     },
     {
       group: "INFRASTRUCTURE",
       items: [
         ["blockchain", "⛓", "Shelby Chain / Sui"],
         ["developers", "⌘", "Developer Studio"],
         ["integrations", "⌘", "VENOM Connect"],
         ["settings", "⚙", "Platform Settings"]
       ]
     }
   ];
   
   /* ============================================================
      06. FORMATTING UTILITIES
      ============================================================ */
   
   const money = value =>
     new Intl.NumberFormat("en-US", {
       style: "currency",
       currency: "USD",
       maximumFractionDigits: 0
     }).format(value);
   
   const compact = value =>
     new Intl.NumberFormat("en-US", {
       notation: "compact",
       maximumFractionDigits: 2
     }).format(value);
   
   const percent = value => `${value.toFixed(2)}%`;
   
   const icon = (symbol, cls = "") =>
     `<span class="icon ${cls}">${symbol}</span>`;
   
   /* ============================================================
      07. APPLICATION ROOT
      ============================================================ */
   
   const app = document.querySelector("#app");
   
   if (!app) {
     throw new Error("VENOM RWA: #app root element not found.");
   }
   
   function render() {
     app.innerHTML = `
       <div class="venom-shell">
   
         ${renderSidebar()}
   
         <main class="main-panel">
   
           ${renderTopbar()}
   
           <section class="page-content" id="page-content">
             ${renderPage()}
           </section>
   
           ${renderFooter()}
   
         </main>
   
       </div>
     `;
   
     attachEvents();
   }
   
   /* ============================================================
      08. SIDEBAR
      ============================================================ */
   
   function renderSidebar() {
     return `
       <aside class="sidebar ${state.sidebarOpen ? "" : "collapsed"}">
   
         <div class="brand">
           <div class="brand-emblem">V</div>
           <div class="brand-text">
             <strong>VENOM</strong>
             <small>REAL WORLD ASSETS</small>
           </div>
         </div>
   
         <div class="enterprise-label">
           SHELBY PREDATOR ENTERPRISE
         </div>
   
         <div class="network-status">
           <span class="live-dot"></span>
           RWA PLATFORM ONLINE
         </div>
   
         <nav class="navigation">
           ${navigation.map(group => `
             <div class="nav-group">
               <div class="nav-heading">${group.group}</div>
   
               ${group.items.map(([id, symbol, label]) => `
                 <button
                   class="nav-item ${state.page === id ? "active" : ""}"
                   data-page="${id}"
                   title="${label}"
                 >
                   <span class="nav-symbol">${symbol}</span>
                   <span class="nav-label">${label}</span>
                   ${state.page === id ? '<span class="active-marker"></span>' : ""}
                 </button>
               `).join("")}
   
             </div>
           `).join("")}
         </nav>
   
         <div class="sidebar-bottom">
           <div class="protocol-card">
             <small>CORE PROTOCOL</small>
             <strong>427</strong>
             <span>THE COBRA WAY</span>
           </div>
           <div class="sidebar-version">
             VENOM RWA v${PLATFORM.version}
           </div>
         </div>
   
       </aside>
     `;
   }
   
   /* ============================================================
      09. TOPBAR
      ============================================================ */
   
   function renderTopbar() {
     return `
       <header class="topbar">
   
         <div class="topbar-left">
           <button class="menu-toggle" data-action="toggle-sidebar">
             ☰
           </button>
   
           <div>
             <div class="breadcrumb">
               SHELBY PREDATOR / VENOM / RWA
             </div>
             <div class="topbar-title">
               ${getPageTitle()}
             </div>
           </div>
         </div>
   
         <div class="topbar-right">
   
           <div class="network-selector">
             <span class="live-dot"></span>
             <select id="network-select">
               <option ${state.network === "Sui Testnet" ? "selected" : ""}>
                 Sui Testnet
               </option>
               <option ${state.network === "Sui Mainnet" ? "selected" : ""}>
                 Sui Mainnet
               </option>
             </select>
           </div>
   
           <button class="top-icon" data-page="notifications" title="Notifications">
             ♧
           </button>
   
           <div class="user-avatar">RM</div>
   
         </div>
   
       </header>
     `;
   }
   
   function getPageTitle() {
     for (const group of navigation) {
       const found = group.items.find(item => item[0] === state.page);
       if (found) return found[2];
     }
   
     return "Platform Notifications";
   }
   
   /* ============================================================
      10. PAGE ROUTER
      ============================================================ */
   
   function renderPage() {
     const pages = {
       overview: renderOverview,
       analytics: renderAnalytics,
       intelligence: renderIntelligence,
       registry: renderRegistry,
       tokenization: renderTokenization,
       marketplace: renderMarketplace,
       portfolio: renderPortfolio,
       compliance: renderCompliance,
       transactions: renderTransactions,
       treasury: renderTreasury,
       documents: renderDocuments,
       blockchain: renderBlockchain,
       developers: renderDevelopers,
       integrations: renderIntegrations,
       settings: renderSettings,
       notifications: renderNotifications
     };
   
     return (pages[state.page] || renderOverview)();
   }
   
   /* ============================================================
      11. MASTER COMMAND CENTER
      ============================================================ */
   
   function renderOverview() {
     const totalValue = assets.reduce((sum, a) => sum + a.value, 0);
     const tokenized = assets.reduce((sum, a) => sum + a.tokenized, 0);
     const holders = assets.reduce((sum, a) => sum + a.holders, 0);
   
     return `
   
       <div class="welcome-row">
         <div>
           <div class="eyebrow">VENOM RWA / EXECUTIVE OVERVIEW</div>
           <h1>Asset Intelligence <span>Command Center</span></h1>
           <p>One platform. Multiple asset classes. Unified infrastructure.</p>
         </div>
   
         <button class="primary-btn" data-page="tokenization">
           + CREATE ASSET
         </button>
       </div>
   
       <div class="metric-grid">
   
         ${metric("TOTAL ASSET VALUE", money(totalValue), "+8.42%", "▦")}
         ${metric("TOKENIZED VALUE", money(tokenized), "PLATFORM DEMO", "⬡")}
         ${metric("REGISTERED ASSETS", assets.length, "8 ASSET CLASSES", "◈")}
         ${metric("ASSET HOLDERS", compact(holders), "DEMO DATA", "♙")}
   
       </div>
   
       <div class="dashboard-grid">
   
         <div class="panel large-panel">
           <div class="panel-heading">
             <div>
               <span class="eyebrow">CAPITAL INTELLIGENCE</span>
               <h3>Asset Value Distribution</h3>
             </div>
             <span class="status-pill">DEMO DATA</span>
           </div>
   
           ${renderBarChart()}
   
           <div class="chart-legend">
             <span><i class="legend-dot purple"></i> Asset value</span>
             <span><i class="legend-dot cyan"></i> Tokenized value</span>
           </div>
         </div>
   
         <div class="panel">
           <div class="panel-heading">
             <div>
               <span class="eyebrow">ASSET COMPOSITION</span>
               <h3>Asset Allocation</h3>
             </div>
           </div>
   
           ${renderDonut()}
   
           <div class="allocation-list">
             ${assets.slice(0, 5).map(a => `
               <div class="allocation-item">
                 <span>${a.category}</span>
                 <strong>${money(a.value)}</strong>
               </div>
             `).join("")}
           </div>
         </div>
   
       </div>
   
       <div class="dashboard-grid">
   
         <div class="panel">
           <div class="panel-heading">
             <div>
               <span class="eyebrow">ASSET INTELLIGENCE</span>
               <h3>Latest Assets</h3>
             </div>
             <button class="text-btn" data-page="registry">VIEW ALL →</button>
           </div>
   
           ${renderAssetTable(assets.slice(0, 5))}
         </div>
   
         <div class="panel">
           <div class="panel-heading">
             <div>
               <span class="eyebrow">SHELBY INTELLIGENCE</span>
               <h3>AI Operations</h3>
             </div>
             <span class="status-pill">LOCAL DEMO</span>
           </div>
   
           ${aiAgents.slice(0, 5).map(agent => `
             <div class="agent-row">
               <div class="agent-avatar">${agent.name[0]}</div>
               <div class="agent-info">
                 <strong>${agent.name}</strong>
                 <small>${agent.role}</small>
               </div>
               <span class="agent-status">${agent.status}</span>
             </div>
           `).join("")}
   
           <button class="secondary-btn full-btn" data-page="intelligence">
             OPEN INTELLIGENCE CENTER
           </button>
         </div>
   
       </div>
   
       ${renderInfrastructureStrip()}
   
     `;
   }
   
   function metric(label, value, change, symbol) {
     return `
       <div class="metric-card">
         <div class="metric-top">
           <span>${label}</span>
           ${icon(symbol)}
         </div>
         <div class="metric-value">${value}</div>
         <div class="metric-change">${change}</div>
       </div>
     `;
   }
   
   /* ============================================================
      12. VISUAL ANALYTICS
      ============================================================ */
   
   function renderBarChart() {
     const max = Math.max(...assets.map(a => a.value));
   
     return `
       <div class="bar-chart">
         ${assets.map(a => `
           <div class="bar-column">
             <div class="bar-values">${compact(a.value)}</div>
             <div class="bar-track">
               <div
                 class="bar-fill"
                 style="height:${(a.value / max) * 100}%"
               ></div>
             </div>
             <small>${a.symbol}</small>
           </div>
         `).join("")}
       </div>
     `;
   }
   
   function renderDonut() {
     const total = assets.reduce((s, a) => s + a.value, 0);
   
     let cumulative = 0;
   
     const colors = [
       "#9b5cff",
       "#00d9ff",
       "#ffae42",
       "#43d7a0",
       "#e85dff",
       "#5788ff",
       "#e6c45e",
       "#ff6688"
     ];
   
     const segments = assets.map((a, i) => {
       const start = cumulative / total * 100;
       cumulative += a.value;
       const end = cumulative / total * 100;
   
       return `${colors[i]} ${start}% ${end}%`;
     });
   
     return `
       <div class="donut-wrap">
         <div
           class="donut-chart"
           style="background:conic-gradient(${segments.join(",")})"
         >
           <div class="donut-center">
             <small>TOTAL VALUE</small>
             <strong>${money(total)}</strong>
           </div>
         </div>
       </div>
     `;
   }
   
   function renderInfrastructureStrip() {
     return `
       <div class="panel infrastructure-panel">
         <div class="panel-heading">
           <div>
             <span class="eyebrow">ENTERPRISE INFRASTRUCTURE</span>
             <h3>Connected Ecosystem</h3>
           </div>
         </div>
   
         <div class="infra-grid">
           ${[
             ["SUI FOUNDATION", "Blockchain layer", "CONNECTED"],
             ["SHELBY EXPLORER", "Transaction visibility", "CONFIGURABLE"],
             ["VENOM CONNECT", "API integrations", "READY"],
             ["VCON", "Enterprise orchestration", "ARCHITECTURE"],
             ["COBRA SECURITY", "Security oversight", "CONFIGURABLE"]
           ].map(x => `
             <div class="infra-item">
               <span class="live-dot"></span>
               <strong>${x[0]}</strong>
               <small>${x[1]}</small>
               <em>${x[2]}</em>
             </div>
           `).join("")}
         </div>
       </div>
     `;
   }
   
   /* ============================================================
      13. ASSET REGISTRY
      ============================================================ */
   
   function renderRegistry() {
     const filtered = assets.filter(a => {
       const matchesSearch =
         `${a.name} ${a.symbol} ${a.category}`
           .toLowerCase()
           .includes(state.search.toLowerCase());
   
       const matchesCategory =
         state.category === "All Assets" ||
         a.category === state.category;
   
       return matchesSearch && matchesCategory;
     });
   
     return `
       ${pageHeader(
         "ASSET REGISTRY",
         "The Asset Universe",
         "A unified registry for every real-world asset class."
       )}
   
       <div class="toolbar">
         <input
           id="asset-search"
           placeholder="Search assets, symbols, categories..."
           value="${escapeHTML(state.search)}"
         />
   
         <select id="category-select">
           ${["All Assets", ...new Set(assets.map(a => a.category))]
             .map(c => `
               <option ${state.category === c ? "selected" : ""}>
                 ${c}
               </option>
             `).join("")}
         </select>
   
         <button class="primary-btn" data-page="tokenization">
           + REGISTER ASSET
         </button>
       </div>
   
       <div class="metric-grid">
         ${metric("TOTAL ASSETS", assets.length, "REGISTERED", "▦")}
         ${metric("ACTIVE ASSETS", assets.filter(a => a.status === "Active").length, "OPERATIONAL", "◈")}
         ${metric("ASSET CATEGORIES", new Set(assets.map(a => a.category)).size, "DIVERSIFIED", "⬡")}
         ${metric("TOTAL HOLDERS", compact(assets.reduce((s,a) => s+a.holders,0)), "DEMO DATA", "♙")}
       </div>
   
       <div class="panel">
         <div class="panel-heading">
           <h3>Registered Assets</h3>
           <span class="status-pill">${filtered.length} RESULTS</span>
         </div>
         ${renderAssetTable(filtered)}
       </div>
   
       ${state.selectedAsset ? renderAssetDetails() : ""}
     `;
   }
   
   function renderAssetTable(list) {
     if (!list.length) {
       return `<div class="empty-state">No assets match your search.</div>`;
     }
   
     return `
       <div class="table-scroll">
         <table class="data-table">
           <thead>
             <tr>
               <th>ASSET</th>
               <th>CLASS</th>
               <th>VALUATION</th>
               <th>TOKENIZED</th>
               <th>YIELD</th>
               <th>STATUS</th>
               <th></th>
             </tr>
           </thead>
           <tbody>
             ${list.map(a => `
               <tr>
                 <td>
                   <strong>${a.name}</strong>
                   <small>${a.symbol} / ${a.id}</small>
                 </td>
                 <td>${a.category}</td>
                 <td>${money(a.value)}</td>
                 <td>${money(a.tokenized)}</td>
                 <td>${percent(a.yield)}</td>
                 <td><span class="status-pill">${a.status}</span></td>
                 <td>
                   <button class="text-btn"
                     data-asset="${a.id}">
                     OPEN →
                   </button>
                 </td>
               </tr>
             `).join("")}
           </tbody>
         </table>
       </div>
     `;
   }
   
   function renderAssetDetails() {
     const a = assets.find(x => x.id === state.selectedAsset);
   
     if (!a) return "";
   
     return `
       <div class="panel asset-detail">
         <div class="panel-heading">
           <div>
             <span class="eyebrow">${a.id}</span>
             <h2>${a.name}</h2>
           </div>
           <button class="secondary-btn" data-action="close-asset">
             CLOSE ×
           </button>
         </div>
   
         <p>${a.description}</p>
   
         <div class="metric-grid">
           ${metric("VALUATION", money(a.value), a.category, "▦")}
           ${metric("TOKENIZED", money(a.tokenized), "DEMO VALUE", "⬡")}
           ${metric("ANNUAL YIELD", percent(a.yield), "ILLUSTRATIVE", "↗")}
           ${metric("HOLDERS", compact(a.holders), "DEMO COUNT", "♙")}
         </div>
   
         <div class="detail-grid">
           <div><small>LOCATION</small><strong>${a.location}</strong></div>
           <div><small>RISK CLASSIFICATION</small><strong>${a.risk}</strong></div>
           <div><small>ASSET SYMBOL</small><strong>${a.symbol}</strong></div>
           <div><small>STATUS</small><strong>${a.status}</strong></div>
         </div>
   
         <p class="disclaimer">
           Illustrative asset data. No ownership, valuation, yield,
           legal title or token issuance is verified by this demonstration.
         </p>
       </div>
     `;
   }
   
   /* ============================================================
      14. TOKENIZATION FACTORY
      ============================================================ */
   
   function renderTokenization() {
     return `
       ${pageHeader(
         "TOKENIZATION FACTORY",
         "From Real-World Asset to Digital Infrastructure",
         "Configure the asset onboarding and tokenization lifecycle."
       )}
   
       <div class="workflow-grid">
         ${[
           ["01", "Asset Discovery", "Identify and classify the underlying asset."],
           ["02", "Due Diligence", "Review ownership, documentation and valuation."],
           ["03", "Legal Structuring", "Define the legal issuer and rights structure."],
           ["04", "Token Design", "Configure token economics and permissions."],
           ["05", "Compliance", "Complete applicable eligibility and regulatory checks."],
           ["06", "Smart Contracts", "Develop and audit the token contracts."],
           ["07", "Issuance", "Human-authorized token issuance."],
           ["08", "Lifecycle", "Monitor distributions, reporting and asset events."]
         ].map(s => `
           <div class="workflow-card">
             <span class="workflow-number">${s[0]}</span>
             <h3>${s[1]}</h3>
             <p>${s[2]}</p>
             <span class="workflow-status">CONFIGURABLE</span>
           </div>
         `).join("")}
       </div>
   
       <div class="panel">
         <div class="panel-heading">
           <div>
             <span class="eyebrow">ASSET ONBOARDING</span>
             <h3>New Asset Configuration</h3>
           </div>
         </div>
   
         <form id="asset-form" class="asset-form">
   
           <label>
             Asset Name
             <input name="name" required placeholder="Enter asset name">
           </label>
   
           <label>
             Asset Symbol
             <input name="symbol" required maxlength="12" placeholder="ASSET">
           </label>
   
           <label>
             Asset Category
             <select name="category" required>
               ${[
                 "Real Estate",
                 "Private Credit",
                 "Commodities",
                 "Infrastructure",
                 "Treasuries",
                 "Equities",
                 "Funds",
                 "IP Royalties",
                 "Environmental"
               ].map(c => `<option>${c}</option>`).join("")}
             </select>
           </label>
   
           <label>
             Estimated Asset Value (USD)
             <input name="value" type="number" min="1" required placeholder="1000000">
           </label>
   
           <label>
             Target Yield (%)
             <input name="yield" type="number" min="0" max="100" step="0.01" placeholder="5.00">
           </label>
   
           <label>
             Asset Location
             <input name="location" placeholder="Country / Region">
           </label>
   
           <label class="full-width">
             Asset Description
             <textarea name="description" placeholder="Describe the underlying asset..."></textarea>
           </label>
   
           <div class="full-width">
             <p class="disclaimer">
               Registration creates a local demonstration record only.
               It does not establish ownership, legal compliance or issue tokens.
             </p>
             <button class="primary-btn" type="submit">
               CREATE ASSET RECORD →
             </button>
           </div>
   
         </form>
       </div>
   
       <div class="panel">
         <h3>Tokenization Configuration</h3>
         <div class="detail-grid">
           <div><small>BLOCKCHAIN FOUNDATION</small><strong>SUI</strong></div>
           <div><small>SMART CONTRACT LANGUAGE</small><strong>MOVE</strong></div>
           <div><small>ISSUANCE CONTROL</small><strong>HUMAN APPROVAL</strong></div>
           <div><small>ASSET CUSTODY</small><strong>TO BE CONFIGURED</strong></div>
         </div>
       </div>
     `;
   }
   
   /* ============================================================
      15. RWA MARKETPLACE
      ============================================================ */
   
   function renderMarketplace() {
     return `
       ${pageHeader(
         "RWA MARKETPLACE",
         "The Asset Marketplace",
         "Explore tokenization opportunities across multiple asset classes."
       )}
   
       <div class="marketplace-banner">
         <div>
           <span class="eyebrow">VENOM CAPITAL ECOSYSTEM</span>
           <h2>Real Assets. Digital Infrastructure.</h2>
           <p>
             Discover, evaluate and manage structured real-world
             asset opportunities.
           </p>
         </div>
         <div class="marketplace-symbol">⬡</div>
       </div>
   
       <div class="asset-card-grid">
         ${assets.map(a => `
           <div class="market-asset-card">
             <div class="market-card-top">
               <span>${a.category.toUpperCase()}</span>
               <span class="status-pill">${a.status}</span>
             </div>
   
             <div class="asset-symbol">${a.symbol}</div>
             <h3>${a.name}</h3>
             <p>${a.description}</p>
   
             <div class="market-value">
               ${money(a.value)}
               <small>ILLUSTRATIVE ASSET VALUE</small>
             </div>
   
             <div class="market-card-stats">
               <div><small>YIELD</small><strong>${percent(a.yield)}</strong></div>
               <div><small>RISK</small><strong>${a.risk}</strong></div>
             </div>
   
             <button class="secondary-btn full-btn" data-asset="${a.id}">
               VIEW ASSET →
             </button>
           </div>
         `).join("")}
       </div>
   
       <p class="disclaimer">
         Marketplace entries are illustrative, not live offers.
         No securities are being offered or sold through this demo.
       </p>
     `;
   }
   
   /* ============================================================
      16. PORTFOLIO MANAGER
      ============================================================ */
   
   function renderPortfolio() {
     const total = assets.reduce((s,a) => s+a.tokenized, 0);
   
     return `
       ${pageHeader(
         "PORTFOLIO MANAGEMENT",
         "Portfolio Intelligence",
         "Unified asset allocation, exposure and performance monitoring."
       )}
   
       <div class="metric-grid">
         ${metric("ILLUSTRATIVE PORTFOLIO VALUE", money(total), "DEMO DATA", "▦")}
         ${metric("ASSET POSITIONS", assets.length, "REGISTERED", "⬡")}
         ${metric("WEIGHTED TARGET YIELD",
           percent(assets.reduce((s,a) => s+a.tokenized*a.yield,0)/total),
           "ILLUSTRATIVE", "↗")}
         ${metric("ASSET CLASSES", new Set(assets.map(a=>a.category)).size, "DIVERSIFIED", "◈")}
       </div>
   
       <div class="dashboard-grid">
         <div class="panel">
           <h3>Portfolio Allocation</h3>
           ${renderDonut()}
           ${assets.map(a => `
             <div class="allocation-item">
               <span>${a.symbol}</span>
               <strong>${money(a.tokenized)}</strong>
             </div>
           `).join("")}
         </div>
   
         <div class="panel">
           <h3>Exposure Overview</h3>
           ${assets.map(a => {
             const share = a.tokenized / total * 100;
             return `
               <div class="exposure-row">
                 <div class="exposure-heading">
                   <span>${a.name}</span>
                   <strong>${percent(share)}</strong>
                 </div>
                 <div class="exposure-track">
                   <div style="width:${share}%"></div>
                 </div>
               </div>
             `;
           }).join("")}
         </div>
       </div>
   
       <div class="panel">
         <h3>Portfolio Holdings</h3>
         ${renderAssetTable(assets)}
       </div>
     `;
   }
   
   /* ============================================================
      17. COMPLIANCE CENTER
      ============================================================ */
   
   function renderCompliance() {
     const controls = [
       ["Identity Verification", "KYC onboarding"],
       ["Anti-Money Laundering", "AML screening"],
       ["Investor Accreditation", "Eligibility verification"],
       ["Jurisdiction Controls", "Geographic restrictions"],
       ["Transfer Restrictions", "Permissioned transfers"],
       ["Sanctions Screening", "Restricted-party screening"],
       ["Asset Documentation", "Legal and ownership records"],
       ["Audit Trail", "Immutable event records"]
     ];
   
     return `
       ${pageHeader(
         "COMPLIANCE CENTER",
         "Trust. Verification. Control.",
         "Compliance architecture and investor permission management."
       )}
   
       <div class="metric-grid">
         ${metric("CONTROL MODULES", controls.length, "CONFIGURABLE", "⬢")}
         ${metric("LIVE VERIFICATIONS", "NOT CONNECTED", "INTEGRATION REQUIRED", "◈")}
         ${metric("AUDIT ENGINE", "READY TO CONFIGURE", "NOT LIVE", "▤")}
         ${metric("EXECUTION AUTHORITY", "HUMAN", "APPROVAL REQUIRED", "⚖")}
       </div>
   
       <div class="panel">
         <h3>Compliance Control Architecture</h3>
   
         ${controls.map((c,i) => `
           <div class="compliance-row">
             <div class="workflow-number">${String(i+1).padStart(2,"0")}</div>
             <div class="agent-info">
               <strong>${c[0]}</strong>
               <small>${c[1]}</small>
             </div>
             <span class="status-pill">NOT CONNECTED</span>
           </div>
         `).join("")}
       </div>
   
       <div class="panel">
         <h3>Compliance Principle</h3>
         <p>
           No token issuance, investor onboarding, transfer or distribution
           should proceed until applicable legal, regulatory, custody and
           operational controls have been implemented and approved.
         </p>
       </div>
     `;
   }
   
   /* ============================================================
      18. TRANSACTION CENTER
      ============================================================ */
   
   function renderTransactions() {
     return `
       ${pageHeader(
         "TRANSACTION CENTER",
         "Transaction Intelligence",
         "Monitor asset lifecycle events and blockchain transaction activity."
       )}
   
       <div class="metric-grid">
         ${metric("TRANSACTION ENGINE", "NOT CONNECTED", "API REQUIRED", "⇄")}
         ${metric("NETWORK", state.network, "SELECTED", "⛓")}
         ${metric("CONFIRMATIONS", "LIVE DATA PENDING", "NOT CONNECTED", "◈")}
         ${metric("SETTLEMENT", "NOT CONFIGURED", "REQUIRES APPROVAL", "▤")}
       </div>
   
       <div class="panel">
         <h3>Transaction Feed</h3>
         <div class="empty-state">
           <div class="empty-symbol">⇄</div>
           <h3>Awaiting Blockchain Connection</h3>
           <p>
             Connect a Sui RPC, gRPC ingestion service and Shelby-owned
             indexing layer to populate real transaction activity.
           </p>
           <button class="primary-btn" data-page="blockchain">
             CONFIGURE BLOCKCHAIN →
           </button>
         </div>
       </div>
     `;
   }
   
   /* ============================================================
      19. TREASURY OPERATIONS
      ============================================================ */
   
   function renderTreasury() {
     return `
       ${pageHeader(
         "TREASURY OPERATIONS",
         "Capital & Treasury Management",
         "Treasury visibility, reserves, distributions and reconciliation."
       )}
   
       <div class="metric-grid">
         ${metric("TREASURY BALANCE", "NOT CONNECTED", "NO LIVE DATA", "▦")}
         ${metric("RESERVE STATUS", "UNVERIFIED", "CUSTODY REQUIRED", "⬢")}
         ${metric("DISTRIBUTIONS", "NOT CONFIGURED", "WORKFLOW REQUIRED", "⇄")}
         ${metric("RECONCILIATION", "PENDING", "API REQUIRED", "◈")}
       </div>
   
       <div class="dashboard-grid">
         <div class="panel">
           <h3>Treasury Architecture</h3>
           <div class="workflow-card">
             <h3>Asset Custody</h3>
             <p>Qualified custody and ownership controls.</p>
           </div>
           <div class="workflow-card">
             <h3>Reserve Management</h3>
             <p>Asset backing and reserve reconciliation.</p>
           </div>
         </div>
   
         <div class="panel">
           <h3>Distribution Engine</h3>
           <div class="workflow-card">
             <h3>Income Collection</h3>
             <p>Record asset-level income events.</p>
           </div>
           <div class="workflow-card">
             <h3>Investor Distribution</h3>
             <p>Calculate and authorize eligible distributions.</p>
           </div>
         </div>
       </div>
     `;
   }
   
   /* ============================================================
      20. DOCUMENT VAULT
      ============================================================ */
   
   function renderDocuments() {
     return `
       ${pageHeader(
         "DOCUMENT VAULT",
         "Asset Documentation",
         "A future centralized document and evidence management layer."
       )}
   
       <div class="panel">
         <div class="empty-state">
           <div class="empty-symbol">▧</div>
           <h3>Document Infrastructure</h3>
           <p>
             Configure secure document storage, access permissions,
             asset-to-document relationships, versioning and audit history.
           </p>
           <span class="status-pill">STORAGE INTEGRATION REQUIRED</span>
         </div>
       </div>
     `;
   }
   
   /* ============================================================
      21. BLOCKCHAIN / SHELBY CHAIN
      ============================================================ */
   
   function renderBlockchain() {
     return `
       ${pageHeader(
         "SHELBY BLOCKCHAIN INFRASTRUCTURE",
         "Sui Foundation / Shelby Layer",
         "Blockchain connectivity, indexing and asset visibility."
       )}
   
       <div class="metric-grid">
         ${metric("FOUNDATION", "SUI", "SELECTED", "⛓")}
         ${metric("ENVIRONMENT", state.network, "CONFIGURATION", "◈")}
         ${metric("INDEXING", "NOT CONNECTED", "SHELBY OWNED", "▦")}
         ${metric("EXPLORER", "READY TO LINK", "INTEGRATION REQUIRED", "⌕")}
       </div>
   
       <div class="dashboard-grid">
   
         <div class="panel">
           <span class="eyebrow">BLOCKCHAIN FOUNDATION</span>
           <h3>Sui Network</h3>
           <p>
             Sui provides the underlying blockchain infrastructure.
             VENOM RWA uses the Sui foundation for its initial
             blockchain integration strategy.
           </p>
           <div class="detail-grid">
             <div><small>LANGUAGE</small><strong>MOVE</strong></div>
             <div><small>NETWORK</small><strong>${state.network}</strong></div>
             <div><small>INGESTION</small><strong>gRPC</strong></div>
             <div><small>QUERY LAYER</small><strong>GraphQL</strong></div>
           </div>
         </div>
   
         <div class="panel">
           <span class="eyebrow">SHELBY ECOSYSTEM</span>
           <h3>Shelby Infrastructure</h3>
           <div class="agent-row">
             <div class="agent-avatar">S</div>
             <div class="agent-info">
               <strong>Shelby Chain Layer</strong>
               <small>Application ecosystem</small>
             </div>
           </div>
           <div class="agent-row">
             <div class="agent-avatar">E</div>
             <div class="agent-info">
               <strong>Shelby Explorer</strong>
               <small>Unified blockchain visibility</small>
             </div>
           </div>
           <div class="agent-row">
             <div class="agent-avatar">I</div>
             <div class="agent-info">
               <strong>Shelby Indexer</strong>
               <small>Normalized data infrastructure</small>
             </div>
           </div>
         </div>
   
       </div>
   
       <div class="panel">
         <h3>Network Configuration</h3>
   
         <label class="config-label">
           Sui RPC Endpoint
           <input id="rpc-endpoint"
             placeholder="https://fullnode.testnet.sui.io:443">
         </label>
   
         <label class="config-label">
           Sui gRPC Endpoint
           <input id="grpc-endpoint"
             placeholder="Enter your BlockVision or provider endpoint">
         </label>
   
         <label class="config-label">
           Shelby Indexer API
           <input id="indexer-endpoint"
             placeholder="Enter your Shelby-owned API endpoint">
         </label>
   
         <button class="primary-btn" data-action="save-network">
           SAVE LOCAL CONFIGURATION
         </button>
   
         <p class="disclaimer">
           Endpoints are saved in browser local storage.
           This does not establish a live blockchain connection.
         </p>
       </div>
     `;
   }
   
   /* ============================================================
      22. DEVELOPER STUDIO
      ============================================================ */
   
   function renderDevelopers() {
     return `
       ${pageHeader(
         "DEVELOPER STUDIO",
         "Build the RWA Infrastructure",
         "Smart contracts, APIs, developer tools and deployment architecture."
       )}
   
       <div class="asset-card-grid">
   
         ${[
           ["MOVE STUDIO", "Move smart contract development."],
           ["API GATEWAY", "Asset registry and tokenization APIs."],
           ["GRAPHQL", "Unified query infrastructure."],
           ["GRPC INGESTION", "Blockchain event ingestion."],
           ["SMART CONTRACTS", "Asset token and permission logic."],
           ["WEBHOOK ENGINE", "Asset lifecycle event delivery."]
         ].map(x => `
           <div class="panel">
             <div class="asset-symbol">⌘</div>
             <h3>${x[0]}</h3>
             <p>${x[1]}</p>
             <span class="status-pill">DEVELOPMENT MODULE</span>
           </div>
         `).join("")}
   
       </div>
   
       <div class="panel">
         <h3>Developer API Architecture</h3>
         <pre class="code-preview">
   VENOM RWA
     |
     +-- Asset Registry API
     +-- Tokenization API
     +-- Investor API
     +-- Compliance API
     +-- Portfolio API
     +-- Treasury API
     |
     +-- Sui gRPC Ingestion
     +-- Shelby Indexing
     +-- GraphQL Query Layer
     |
     +-- Shelby Predator VCON
         </pre>
       </div>
     `;
   }
   
   /* ============================================================
      23. VENOM CONNECT
      ============================================================ */
   
   function renderIntegrations() {
     const integrations = [
       ["Sui", "Blockchain foundation"],
       ["BlockVision", "Sui infrastructure provider"],
       ["Shelby Explorer", "Blockchain visibility"],
       ["GitHub", "Source control"],
       ["GitLab", "Development operations"],
       ["Cloudflare", "Hosting and edge infrastructure"],
       ["VENOM Intelligence", "AI orchestration"],
       ["GENTEK", "Enterprise API bus"],
       ["Aave", "DeFi protocol integration"],
       ["CoinGecko", "Market data"],
       ["Binance", "Exchange market data"],
       ["OKX", "Digital asset market data"]
     ];
   
     return `
       ${pageHeader(
         "VENOM CONNECT",
         "Unified Integration Layer",
         "Connect external services to the VENOM RWA infrastructure."
       )}
   
       <div class="integration-grid">
         ${integrations.map(x => `
           <div class="integration-card">
             <div class="integration-icon">⬡</div>
             <strong>${x[0]}</strong>
             <p>${x[1]}</p>
             <span class="status-pill">NOT CONNECTED</span>
           </div>
         `).join("")}
       </div>
   
       <div class="panel">
         <h3>Integration Architecture</h3>
         <p>
           VENOM CONNECT serves as the unified interface for external
           APIs, data providers, blockchain infrastructure and
           enterprise software services.
         </p>
         <div class="detail-grid">
           <div><small>API CONTROL</small><strong>GENTEK</strong></div>
           <div><small>ORCHESTRATION</small><strong>VCON</strong></div>
           <div><small>SECURITY</small><strong>COBRA SRA</strong></div>
           <div><small>APPROVAL</small><strong>HUMAN CONTROL</strong></div>
         </div>
       </div>
     `;
   }
   
   /* ============================================================
      24. INTELLIGENCE CENTER
      ============================================================ */
   
   function renderIntelligence() {
     return `
       ${pageHeader(
         "VENOM INTELLIGENCE",
         "The AI Operations Center",
         "The intelligence layer supporting the RWA enterprise."
       )}
   
       <div class="agent-grid">
         ${aiAgents.map(a => `
           <div class="agent-card">
             <div class="agent-avatar large">${a.name[0]}</div>
             <div class="eyebrow">SHELBY AI SYSTEM</div>
             <h3>${a.name}</h3>
             <p>${a.role}</p>
             <div class="agent-task">${a.task}</div>
             <span class="status-pill">${a.status}</span>
           </div>
         `).join("")}
       </div>
   
       <div class="panel">
         <h3>427 Intelligence Loop</h3>
         <div class="workflow-grid">
           ${[
             ["ELEANOR", "Executive coordination"],
             ["OMEGA", "Workflow orchestration"],
             ["KRONOS", "Risk and temporal analysis"],
             ["TITAN", "Asset intelligence"],
             ["HELIOS", "Data intelligence"],
             ["ZEUS / ARES", "Security and approved execution"]
           ].map((x,i) => `
             <div class="workflow-card">
               <span class="workflow-number">0${i+1}</span>
               <h3>${x[0]}</h3>
               <p>${x[1]}</p>
             </div>
           `).join("")}
         </div>
         <p class="disclaimer">
           Agent status is illustrative. No AI agents or external
           execution services are connected by this interface alone.
         </p>
       </div>
     `;
   }
   
   /* ============================================================
      25. ANALYTICS
      ============================================================ */
   
   function renderAnalytics() {
     return `
       ${pageHeader(
         "MARKET ANALYTICS",
         "RWA Market Intelligence",
         "Asset valuation, tokenization coverage and sector analysis."
       )}
   
       <div class="metric-grid">
         ${metric("TOTAL ASSET VALUE", money(assets.reduce((s,a)=>s+a.value,0)), "DEMO", "▦")}
         ${metric("TOKENIZED VALUE", money(assets.reduce((s,a)=>s+a.tokenized,0)), "DEMO", "⬡")}
         ${metric("TOKENIZATION COVERAGE",
           percent(assets.reduce((s,a)=>s+a.tokenized,0)/assets.reduce((s,a)=>s+a.value,0)*100),
           "ILLUSTRATIVE", "↗")}
         ${metric("ASSET CLASSES", "8", "DEMO UNIVERSE", "◈")}
       </div>
   
       <div class="panel">
         <h3>Asset Sector Comparison</h3>
         ${renderBarChart()}
       </div>
   
       <div class="panel">
         <h3>Sector Breakdown</h3>
         ${assets.map(a => `
           <div class="exposure-row">
             <div class="exposure-heading">
               <span>${a.category}</span>
               <strong>${money(a.value)}</strong>
             </div>
             <div class="exposure-track">
               <div style="width:${a.value / Math.max(...assets.map(x=>x.value))*100}%"></div>
             </div>
           </div>
         `).join("")}
       </div>
     `;
   }
   
   /* ============================================================
      26. SETTINGS
      ============================================================ */
   
   function renderSettings() {
     return `
       ${pageHeader(
         "PLATFORM SETTINGS",
         "Enterprise Configuration",
         "Manage the VENOM RWA application environment."
       )}
   
       <div class="panel">
         <h3>Platform Identity</h3>
         <div class="detail-grid">
           <div><small>PLATFORM</small><strong>${PLATFORM.name}</strong></div>
           <div><small>PARENT</small><strong>${PLATFORM.parent}</strong></div>
           <div><small>PROTOCOL</small><strong>${PLATFORM.protocol}</strong></div>
           <div><small>VERSION</small><strong>${PLATFORM.version}</strong></div>
         </div>
       </div>
   
       <div class="panel">
         <h3>Application Storage</h3>
         <p>Current records are maintained in browser memory.</p>
         <button class="secondary-btn" data-action="export-data">
           EXPORT PLATFORM JSON
         </button>
         <button class="secondary-btn" data-action="reset-search">
           RESET SEARCH FILTERS
         </button>
       </div>
   
       <div class="panel">
         <h3>Enterprise Governance</h3>
         <div class="detail-grid">
           <div><small>AUTHORITY</small><strong>HUMAN APPROVAL</strong></div>
           <div><small>SECURITY</small><strong>COBRA SRA ARCHITECTURE</strong></div>
           <div><small>ORCHESTRATION</small><strong>VCON</strong></div>
           <div><small>DATA OWNERSHIP</small><strong>TO BE CONFIGURED</strong></div>
         </div>
       </div>
     `;
   }
   
   /* ============================================================
      27. NOTIFICATIONS
      ============================================================ */
   
   function renderNotifications() {
     return `
       ${pageHeader(
         "PLATFORM NOTIFICATIONS",
         "Activity Center",
         "Platform events, configuration messages and system alerts."
       )}
   
       <div class="panel">
         <div class="empty-state">
           <div class="empty-symbol">♧</div>
           <h3>No Live Notifications</h3>
           <p>
             Notifications will populate when event streams,
             monitoring and backend services are connected.
           </p>
         </div>
       </div>
     `;
   }
   
   /* ============================================================
      28. SHARED COMPONENTS
      ============================================================ */
   
   function pageHeader(section, title, description) {
     return `
       <div class="welcome-row">
         <div>
           <div class="eyebrow">${section}</div>
           <h1>${title}</h1>
           <p>${description}</p>
         </div>
       </div>
     `;
   }
   
   function renderFooter() {
     return `
       <footer class="footer">
         <span>VENOM RWA PLATFORM</span>
         <span>THE COBRA WAY · 427 PROTOCOL</span>
         <span>V${PLATFORM.version}</span>
       </footer>
     `;
   }
   
   /* ============================================================
      29. EVENT MANAGEMENT
      ============================================================ */
   
   function attachEvents() {
   
     document.querySelectorAll("[data-page]").forEach(button => {
       button.addEventListener("click", () => {
         state.page = button.dataset.page;
         state.selectedAsset = null;
         render();
       });
     });
   
     document.querySelectorAll("[data-asset]").forEach(button => {
       button.addEventListener("click", () => {
         state.selectedAsset = button.dataset.asset;
         window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
         render();
       });
     });
   
     document.querySelectorAll("[data-action]").forEach(button => {
       button.addEventListener("click", () => {
         handleAction(button.dataset.action);
       });
     });
   
     const search = document.querySelector("#asset-search");
   
     if (search) {
       search.addEventListener("input", e => {
         state.search = e.target.value;
         const position = e.target.selectionStart;
         render();
         const updated = document.querySelector("#asset-search");
         updated?.focus();
         updated?.setSelectionRange(position, position);
       });
     }
   
     const category = document.querySelector("#category-select");
   
     if (category) {
       category.addEventListener("change", e => {
         state.category = e.target.value;
         render();
       });
     }
   
     const network = document.querySelector("#network-select");
   
     if (network) {
       network.addEventListener("change", e => {
         state.network = e.target.value;
         render();
         notify(`Network selection changed to ${state.network}`);
       });
     }
   
     const form = document.querySelector("#asset-form");
   
     if (form) {
       form.addEventListener("submit", handleAssetCreation);
     }
   }
   
   /* ============================================================
      30. ACTION CONTROLLER
      ============================================================ */
   
   function handleAction(action) {
   
     switch (action) {
   
       case "toggle-sidebar":
         state.sidebarOpen = !state.sidebarOpen;
         render();
         break;
   
       case "close-asset":
         state.selectedAsset = null;
         render();
         break;
   
       case "save-network": {
         const config = {
           rpc: document.querySelector("#rpc-endpoint")?.value || "",
           grpc: document.querySelector("#grpc-endpoint")?.value || "",
           indexer: document.querySelector("#indexer-endpoint")?.value || ""
         };
   
         localStorage.setItem("venom_rwa_network", JSON.stringify(config));
         notify("Network configuration saved locally.");
         break;
       }
   
       case "export-data":
         exportPlatformData();
         break;
   
       case "reset-search":
         state.search = "";
         state.category = "All Assets";
         render();
         break;
     }
   }
   
   /* ============================================================
      31. ASSET CREATION ENGINE
      ============================================================ */
   
   function handleAssetCreation(event) {
     event.preventDefault();
   
     const data = new FormData(event.target);
   
     const name = String(data.get("name") || "").trim();
     const symbol = String(data.get("symbol") || "").trim().toUpperCase();
     const value = Number(data.get("value"));
     const yieldValue = Number(data.get("yield") || 0);
   
     if (!name || !symbol || !Number.isFinite(value) || value <= 0) {
       notify("Please enter valid asset information.");
       return;
     }
   
     if (!/^[A-Z0-9-]{1,12}$/.test(symbol)) {
       notify("Use a valid symbol containing letters, numbers or hyphens.");
       return;
     }
   
     if (!Number.isFinite(yieldValue) || yieldValue < 0 || yieldValue > 100) {
       notify("Enter a valid target yield between 0 and 100.");
       return;
     }
   
     const newAsset = {
       id: `RWA-${Date.now()}`,
       name,
       symbol,
       category: data.get("category"),
       value,
       tokenized: 0,
       yield: yieldValue,
       change: 0,
       holders: 0,
       status: "Review",
       risk: "Unclassified",
       location: data.get("location") || "Not specified",
       description: data.get("description") || "Newly registered asset."
     };
   
     assets.unshift(newAsset);
   
     state.page = "registry";
     state.search = "";
     state.category = "All Assets";
   
     render();
     notify("Asset record created locally. Due diligence required.");
   }
   
   /* ============================================================
      32. EXPORT ENGINE
      ============================================================ */
   
   function exportPlatformData() {
     const data = {
       platform: PLATFORM,
       exportDate: new Date().toISOString(),
       network: state.network,
       assets,
       agents: aiAgents,
       architecture: navigation
     };
   
     const blob = new Blob(
       [JSON.stringify(data, null, 2)],
       { type: "application/json" }
     );
   
     const url = URL.createObjectURL(blob);
     const link = document.createElement("a");
   
     link.href = url;
     link.download = "VENOM-RWA-PLATFORM.json";
     link.click();
   
     URL.revokeObjectURL(url);
   
     notify("Platform JSON exported.");
   }
   
   /* ============================================================
      33. NOTIFICATION ENGINE
      ============================================================ */
   
   function notify(message) {
     const notification = document.createElement("div");
   
     notification.className = "toast";
     notification.textContent = message;
   
     document.body.appendChild(notification);
   
     requestAnimationFrame(() => {
       notification.classList.add("visible");
     });
   
     setTimeout(() => {
       notification.classList.remove("visible");
       setTimeout(() => notification.remove(), 300);
     }, 3000);
   }
   
   /* ============================================================
      34. SECURITY / OUTPUT UTILITIES
      ============================================================ */
   
   function escapeHTML(value) {
     return String(value).replace(/[&<>"']/g, char => ({
       "&": "&amp;",
       "<": "&lt;",
       ">": "&gt;",
       '"': "&quot;",
       "'": "&#39;"
     })[char]);
   }
   
   /* ============================================================
      35. INITIALIZE PLATFORM
      ============================================================ */
   
   render();
   
   console.log(`
   ╔══════════════════════════════════════════╗
   ║           VENOM RWA PLATFORM             ║
   ║                                          ║
   ║       THE SHELBY PREDATOR ENTERPRISE     ║
   ║              427 PROTOCOL                ║
   ║                                          ║
   ║          PLATFORM INITIALIZED            ║
   ╚══════════════════════════════════════════╝
   `);
   
