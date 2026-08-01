/**
 * Swagger UI portal enhancement.
 * - Injects the hero / quick-start / features section above the spec.
 * - Controls default tag expansion (Expenses + AI Insights open, rest closed).
 *
 * Served as a same-origin static file so it is allowed by the default
 * Helmet Content-Security-Policy (script-src 'self').
 */
(function () {
    'use strict';

    var EXPAND_TAGS = ['Expenses', 'AI Insights'];

    /* ── Build hero DOM ──────────────────────────────────────────────────────── */
    function buildHero() {
        var el = document.createElement('div');
        el.id = 'api-hero';
        el.innerHTML = [
            '<div class="hero-hd">',
            '<div class="hero-badge">REST API &middot; v1.0.0</div>',
            '<h1 class="hero-title">Smart Expense Tracker API</h1>',
            '<p class="hero-sub">REST API for managing personal expenses with AI-powered financial insights.</p>',
            '<p class="hero-desc">',
            'This API demonstrates clean backend architecture using Express.js, TypeScript and Google Gemini. ',
            'Built as a Software Engineering assignment focusing on production-ready API design, ',
            'validation, documentation and AI integration.',
            '</p>',
            '</div>',

            '<div class="qs-card">',
            '<p class="sec-lbl">Quick Start</p>',
            '<div class="qs-grid">',
            '<div>',
            '<p class="qs-lbl">Base URL</p>',
            '<code class="qs-val">http://localhost:3000/api/v1</code>',
            '</div>',
            '<div>',
            '<p class="qs-lbl">Documentation</p>',
            '<code class="qs-val">/api-docs</code>',
            '</div>',
            '<div>',
            '<p class="qs-lbl">Workflow</p>',
            '<ol class="qs-ol">',
            '<li>Create an expense</li>',
            '<li>Retrieve expenses</li>',
            '<li>View analytics</li>',
            '<li>Generate AI Insights</li>',
            '</ol>',
            '</div>',
            '</div>',
            '</div>',

            '<div class="feat-grid">',
            '<div class="feat-card">',
            '<p class="feat-title">Expense Management</p>',
            '<ul class="feat-ul">',
            '<li>Create expenses</li>',
            '<li>List expenses</li>',
            '<li>Delete expenses</li>',
            '</ul>',
            '</div>',
            '<div class="feat-card">',
            '<p class="feat-title">Analytics</p>',
            '<ul class="feat-ul">',
            '<li>Spending summary</li>',
            '<li>Category breakdown</li>',
            '</ul>',
            '</div>',
            '<div class="feat-card">',
            '<p class="feat-title">AI Insights</p>',
            '<ul class="feat-ul">',
            '<li>Google Gemini powered recommendations</li>',
            '<li>Spending observations</li>',
            '<li>Personalised financial suggestions</li>',
            '</ul>',
            '</div>',
            '</div>',

            '<div class="ep-hdr"><p class="sec-lbl">Endpoints</p></div>',
        ].join('');
        return el;
    }

    /* ── Tag expansion ───────────────────────────────────────────────────────── */
    function applyExpansion() {
        var tags = document.querySelectorAll('.opblock-tag[data-tag]');
        if (!tags.length) return false;

        Array.prototype.forEach.call(tags, function (tagEl) {
            var name = tagEl.getAttribute('data-tag') || '';
            var section = tagEl.parentElement;
            if (!section) return;

            var isOpen = section.classList.contains('is-open');
            var shouldOpen = EXPAND_TAGS.indexOf(name) !== -1;

            if (shouldOpen && !isOpen) tagEl.click();
            if (!shouldOpen && isOpen) tagEl.click();
        });
        return true;
    }

    /* ── Bootstrap (poll until SwaggerUI renders) ────────────────────────────── */
    var heroInjected = false;
    var expandDone = false;

    function tick() {
        if (!heroInjected) {
            var root = document.getElementById('swagger-ui');
            var wrap = document.querySelector('.swagger-ui .wrapper');
            if (root && wrap) {
                root.parentNode.insertBefore(buildHero(), root);
                heroInjected = true;
            }
        }
        if (heroInjected && !expandDone) {
            expandDone = applyExpansion();
        }
        return heroInjected && expandDone;
    }

    var deadline = Date.now() + 12000;
    var iv = setInterval(function () {
        if (tick() || Date.now() > deadline) clearInterval(iv);
    }, 120);
}());
