/**
 * Custom Swagger UI theme for the Smart Expense Tracker API.
 *
 * Palette  : matcha green (#6FAF7A) + warm cream (#F8F7F3)
 * Typefaces: Inter (UI) — JetBrains Mono (code)
 * Style    : Apple / Linear / Raycast — minimal, professional, calm
 */

export const SWAGGER_CUSTOM_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --c-bg:       #F8F7F3;
  --c-card:     #FFFFFF;
  --c-border:   #D6D3D1;
  --c-text:     #1F2937;
  --c-text2:    #4B5563;
  --c-text3:    #6B7280;
  --c-heading:  #111827;
  --c-link:     #2F855A;
  --c-primary:  #6FAF7A;
  --c-accent:   #8FCB97;
  --c-get:      #4A7FC1;
  --c-get-bg:   #EEF4FB;
  --c-get-bdr:  #C5D9F0;
  --c-post:     #4FAF6A;
  --c-post-bg:  #EDF7F0;
  --c-post-bdr: #B8E5C6;
  --c-del:      #C45C5C;
  --c-del-bg:   #FAF0F0;
  --c-del-bdr:  #F0C8C8;
  --r:          10px;
  --rs:         6px;
  --sh:         0 1px 3px rgba(37,49,38,.06),0 1px 2px rgba(37,49,38,.04);
}

*, *::before, *::after { box-sizing: border-box; }

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--c-bg);
  color: var(--c-text);
  -webkit-font-smoothing: antialiased;
  margin: 0; padding: 0;
}

/* ── Hide default chrome ────────────────────────────────────────────────────── */
.swagger-ui .topbar            { display: none !important; }
.swagger-ui .information-container { display: none !important; }

/* ── Page width ─────────────────────────────────────────────────────────────── */
.swagger-ui { max-width: 1040px; margin: 0 auto; padding: 0 32px 80px; }
#swagger-ui { background: transparent; }

/* ────────────────────────────────────────────────────────────────────────────
   HERO (injected via JS)
   ─────────────────────────────────────────────────────────────────────────── */
#api-hero { max-width: 1040px; margin: 0 auto; padding: 56px 32px 0; }

.hero-hd    { border-bottom: 1px solid var(--c-border); padding-bottom: 36px; margin-bottom: 32px; }
.hero-badge {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
  color: var(--c-primary);
  background: rgba(111,175,122,.10); border: 1px solid rgba(111,175,122,.28);
  border-radius: 20px; padding: 4px 12px; margin-bottom: 22px;
}
.hero-title {
  font-size: 30px; font-weight: 700; letter-spacing: -.02em;
  color: var(--c-heading); margin: 0 0 12px; line-height: 1.22;
}
.hero-sub {
  font-size: 16px; font-weight: 500; color: var(--c-text);
  max-width: 540px; line-height: 1.65; margin: 0 0 14px;
}
.hero-desc   { font-size: 13px; color: var(--c-text2); max-width: 540px; line-height: 1.75; margin: 0; }

/* Quick Start */
.qs-card {
  background: var(--c-card); border: 1px solid var(--c-border);
  border-radius: var(--r); padding: 26px 28px 24px;
  margin-bottom: 20px; box-shadow: var(--sh);
}
.sec-lbl {
  font-size: 10px; font-weight: 700; letter-spacing: .10em; text-transform: uppercase;
  color: var(--c-text3); margin: 0 0 18px;
}
.qs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.qs-lbl  { font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--c-text3); margin: 0 0 6px; }
.qs-val  {
  font-family: 'JetBrains Mono', monospace; font-size: 12.5px; font-weight: 500;
  color: var(--c-text); background: var(--c-bg);
  border: 1px solid var(--c-border); border-radius: var(--rs); padding: 7px 11px;
  display: block;
}
.qs-ol { margin: 0; padding: 0 0 0 16px; display: flex; flex-direction: column; gap: 5px; }
.qs-ol li { font-size: 13px; color: var(--c-text); line-height: 1.5; }

/* Features */
.feat-grid {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 14px; margin-bottom: 44px;
}
.feat-card {
  background: var(--c-card); border: 1px solid var(--c-border);
  border-radius: var(--r); padding: 20px 22px; box-shadow: var(--sh);
}
.feat-title {
  font-size: 12px; font-weight: 600; color: var(--c-heading);
  margin: 0 0 12px; padding-bottom: 10px;
  border-bottom: 1px solid var(--c-border);
}
.feat-ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px; }
.feat-ul li {
  font-size: 12.5px; color: var(--c-text2); display: flex; align-items: center;
  gap: 8px; line-height: 1.45;
}
.feat-ul li::before {
  content: ''; width: 5px; height: 5px;
  background: var(--c-primary); border-radius: 50%; flex-shrink: 0;
}
.ep-hdr { margin-bottom: 20px; }

/* ── Tag (section) rows ──────────────────────────────────────────────────────── */
.swagger-ui .opblock-tag-section { margin-bottom: 10px; }

.swagger-ui .opblock-tag {
  background: var(--c-card) !important;
  border: 1px solid var(--c-border) !important;
  border-radius: var(--r) !important;
  padding: 14px 20px !important;
  margin: 0 !important;
  box-shadow: var(--sh);
  cursor: pointer;
}
.swagger-ui .opblock-tag:hover { border-color: var(--c-primary) !important; }

.swagger-ui .opblock-tag span        { font-size: 13.5px !important; font-weight: 600 !important; color: var(--c-heading)  !important; font-family: 'Inter', sans-serif !important; }
.swagger-ui .opblock-tag small       { font-size: 12px    !important; font-weight: 500 !important; color: var(--c-text2) !important; font-family: 'Inter', sans-serif !important; }
.swagger-ui .opblock-tag svg         { fill: var(--c-text2) !important; }

.swagger-ui .opblock-tag-section.is-open .opblock-tag {
  border-radius: var(--r) var(--r) 0 0 !important;
  border-bottom-color: transparent !important;
}
.swagger-ui .opblock-tag-section .no-margin {
  background: var(--c-card); border: 1px solid var(--c-border);
  border-top: none; border-radius: 0 0 var(--r) var(--r);
  padding: 4px 14px 14px;
}

/* ── Operation blocks ────────────────────────────────────────────────────────── */
.swagger-ui .opblock {
  margin: 7px 0 !important; border-radius: 7px !important;
  box-shadow: none !important; border-width: 1px !important; border-style: solid !important;
}
.swagger-ui .opblock.opblock-get    { background: var(--c-get-bg)  !important; border-color: var(--c-get-bdr)  !important; }
.swagger-ui .opblock.opblock-post   { background: var(--c-post-bg) !important; border-color: var(--c-post-bdr) !important; }
.swagger-ui .opblock.opblock-delete { background: var(--c-del-bg)  !important; border-color: var(--c-del-bdr)  !important; }

/* method badge */
.swagger-ui .opblock-summary-method {
  font-family: 'JetBrains Mono', monospace !important; font-size: 10.5px !important;
  font-weight: 600 !important; letter-spacing: .05em !important;
  min-width: 62px !important; border-radius: 5px !important; padding: 5px 9px !important;
  text-shadow: none !important;
}
.swagger-ui .opblock.opblock-get    .opblock-summary-method { background: var(--c-get)  !important; }
.swagger-ui .opblock.opblock-post   .opblock-summary-method { background: var(--c-post) !important; }
.swagger-ui .opblock.opblock-delete .opblock-summary-method { background: var(--c-del)  !important; }

.swagger-ui .opblock-summary { padding: 9px 14px !important; border: none !important; }
.swagger-ui .opblock-summary-path {
  font-family: 'JetBrains Mono', monospace !important; font-size: 13px !important;
  font-weight: 500 !important; color: var(--c-text) !important;
}
.swagger-ui .opblock-summary-description {
  font-family: 'Inter', sans-serif !important; font-size: 12.5px !important;
  color: var(--c-text2) !important;
}

/* ── Op body internals ───────────────────────────────────────────────────────── */
.swagger-ui .opblock-section-header {
  background: transparent !important; border: none !important;
  padding: 10px 14px 4px !important;
}
.swagger-ui .opblock-section-header h4 {
  font-size: 10px !important; font-weight: 700 !important; letter-spacing: .08em !important;
  text-transform: uppercase !important; color: var(--c-text2) !important;
  font-family: 'Inter', sans-serif !important;
}
.swagger-ui .parameters-container,
.swagger-ui .table-container { padding: 0 14px 10px !important; }

.swagger-ui table.parameters thead tr th,
.swagger-ui table.responses-table thead tr th {
  font-size: 10px !important; font-weight: 700 !important; letter-spacing: .07em !important;
  text-transform: uppercase !important; color: var(--c-text2) !important;
  border-bottom: 1px solid var(--c-border) !important; padding: 7px 0 !important;
  font-family: 'Inter', sans-serif !important; background: transparent !important;
}
.swagger-ui table.parameters tbody tr td,
.swagger-ui table.responses-table tbody tr td {
  padding: 9px 0 !important; border-bottom: 1px solid var(--c-border) !important;
  font-size: 12.5px !important; font-family: 'Inter', sans-serif !important;
  color: var(--c-text) !important; background: transparent !important;
}
.swagger-ui .parameter__name { font-family: 'JetBrains Mono', monospace !important; font-size: 12px !important; font-weight: 500 !important; }
.swagger-ui .parameter__type { font-family: 'JetBrains Mono', monospace !important; font-size: 11px !important; color: var(--c-text2) !important; }

/* ── Inputs ──────────────────────────────────────────────────────────────────── */
.swagger-ui input[type=text], .swagger-ui input[type=password],
.swagger-ui input[type=email], .swagger-ui input[type=number],
.swagger-ui textarea, .swagger-ui select {
  font-family: 'JetBrains Mono', monospace !important; font-size: 12.5px !important;
  background: var(--c-bg) !important; border: 1px solid var(--c-border) !important;
  border-radius: var(--rs) !important; color: var(--c-text) !important;
  padding: 7px 11px !important; outline: none !important;
}
.swagger-ui input:focus, .swagger-ui textarea:focus {
  border-color: var(--c-primary) !important;
  box-shadow: 0 0 0 3px rgba(111,175,122,.12) !important;
}

/* ── Buttons ─────────────────────────────────────────────────────────────────── */
.swagger-ui .btn {
  font-family: 'Inter', sans-serif !important; font-size: 12px !important;
  font-weight: 500 !important; border-radius: var(--rs) !important;
  padding: 7px 15px !important; cursor: pointer !important;
}
.swagger-ui .btn.execute {
  background: var(--c-primary) !important; border-color: var(--c-primary) !important;
  color: var(--c-heading) !important; font-weight: 600 !important; box-shadow: 0 1px 4px rgba(111,175,122,.35) !important;
}
.swagger-ui .btn.execute:hover { background: #5d9e69 !important; border-color: #5d9e69 !important; }
.swagger-ui .btn.try-out__btn  { background: transparent !important; border: 1px solid var(--c-primary) !important; color: var(--c-primary) !important; }
.swagger-ui .btn.try-out__btn:hover { background: rgba(111,175,122,.08) !important; }
.swagger-ui .btn.btn-clear, .swagger-ui .btn.cancel {
  background: transparent !important; border: 1px solid var(--c-border) !important; color: var(--c-text2) !important;
}

/* ── Responses ───────────────────────────────────────────────────────────────── */
.swagger-ui .responses-wrapper { padding: 0 14px 14px !important; }
.swagger-ui .response-col_status { font-family: 'JetBrains Mono', monospace !important; font-size: 12.5px !important; font-weight: 600 !important; color: var(--c-heading) !important; }
.swagger-ui .response-col_description { font-size: 12.5px !important; color: var(--c-text2) !important; }
.swagger-ui table.responses-table { border: none !important; }

/* ── Code / pre ──────────────────────────────────────────────────────────────── */
.swagger-ui .highlight-code > pre,
.swagger-ui .microlight {
  background: #1F2937 !important; border: 1px solid #1F2937 !important;
  border-radius: var(--rs) !important; font-family: 'JetBrains Mono', monospace !important;
  font-size: 12px !important; line-height: 1.7 !important; color: #F9FAFB !important;
  padding: 14px !important;
}
.swagger-ui .body-param textarea { min-height: 150px !important; }

/* ── Schemas section ─────────────────────────────────────────────────────────── */
.swagger-ui section.models {
  margin-top: 44px !important; border: 1px solid var(--c-border) !important;
  border-radius: var(--r) !important; background: var(--c-card) !important;
  overflow: hidden !important; box-shadow: var(--sh) !important;
}
/* Force text colors inside models globally to defeat Native Dark Mode overrides causing white text */
.swagger-ui section.models,
.swagger-ui section.models * {
  color: var(--c-text);
}
.swagger-ui section.models h4 {
  font-size: 13px !important; font-weight: 600 !important; color: var(--c-heading) !important;
  font-family: 'Inter', sans-serif !important; padding: 14px 20px !important; margin: 0 !important;
  border-bottom: 1px solid var(--c-border) !important; background: transparent !important;
}
.swagger-ui section.models h4 * { color: var(--c-heading) !important; }
.swagger-ui section.models .model-container {
  background: var(--c-card) !important;
  border: none !important; border-radius: 0 !important;
  border-bottom: 1px solid var(--c-border) !important; margin: 0 !important;
}
.swagger-ui section.models .model-container:last-child { border-bottom: none !important; }
.swagger-ui .model-title,
.swagger-ui .model-title__text { font-family: 'JetBrains Mono', monospace !important; font-size: 13.5px !important; font-weight: 600 !important; color: var(--c-primary) !important; }
.swagger-ui .prop-type   { font-family: 'JetBrains Mono', monospace !important; font-size: 11.5px !important; font-weight: 600 !important; color: var(--c-get) !important; }
.swagger-ui .prop-name   { font-family: 'JetBrains Mono', monospace !important; font-size: 12.5px !important; font-weight: 600 !important; color: var(--c-heading) !important; }
.swagger-ui .model-box   { background: var(--c-bg) !important; padding: 10px !important; border-radius: var(--rs) !important; }
.swagger-ui .model       { font-family: 'Inter', sans-serif !important; }
.swagger-ui table.model tbody tr td { color: var(--c-text2) !important; border-bottom: none !important; padding: 0 !important; }
.swagger-ui section.models .markdown p { color: var(--c-text2) !important; }

/* ── Markdown ────────────────────────────────────────────────────────────────── */
.swagger-ui .renderedMarkdown a, .swagger-ui .markdown a {
  color: var(--c-link) !important; font-weight: 500 !important; text-decoration: none !important;
}
.swagger-ui .renderedMarkdown a:hover, .swagger-ui .markdown a:hover { text-decoration: underline !important; }
.swagger-ui .renderedMarkdown p, .swagger-ui .markdown p,
.swagger-ui .renderedMarkdown li { font-family: 'Inter', sans-serif !important; font-size: 13px !important; color: var(--c-text2) !important; line-height: 1.7 !important; }
.swagger-ui .renderedMarkdown code, .swagger-ui .markdown code {
  font-family: 'JetBrains Mono', monospace !important; font-size: 12px !important;
  background: var(--c-bg) !important; border: 1px solid var(--c-border) !important;
  border-radius: 4px !important; padding: 1px 5px !important; color: var(--c-link) !important;
}

/* ── Scrollbar ───────────────────────────────────────────────────────────────── */
::-webkit-scrollbar { width: 5px; height: 5px; }
::-webkit-scrollbar-track { background: var(--c-bg); }
::-webkit-scrollbar-thumb { background: var(--c-border); border-radius: 3px; }
`;

// Served as a same-origin static file so it is allowed by Helmet's default
// Content-Security-Policy (script-src 'self'). customJsStr (inline) would be
// blocked; customJs (URL) points to /public/swagger-portal.js instead.
export const SWAGGER_PORTAL_JS_URL = '/swagger-portal.js';

export const SWAGGER_UI_OPTIONS = {
  customSiteTitle: 'Smart Expense Tracker — API Docs',
  customCss: SWAGGER_CUSTOM_CSS,
  // Load the portal JS as a same-origin URL (CSP-compliant).
  customJs: SWAGGER_PORTAL_JS_URL,
  swaggerOptions: {
    // No tagsSorter — preserves the declaration order in the spec's tags array:
    // Health → Expenses → Analytics → AI Insights
    docExpansion: 'none', // collapsed by default; JS expands chosen tags
    defaultModelsExpandDepth: 1,
    defaultModelExpandDepth: 1,
    displayRequestDuration: true,
    filter: false,
  },
};
