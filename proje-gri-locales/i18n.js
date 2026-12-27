(function () {
    'use strict';

    var SUPPORTED_LANGS = ['tr', 'en'];
    var STORAGE_KEY = 'proje_gri_lang';

    function isSupported(lang) {
        return typeof lang === 'string' && SUPPORTED_LANGS.indexOf(lang) !== -1;
    }

    function resolveInitialLang() {
        try {
            var params = new URLSearchParams(window.location.search);
            var urlLang = (params.get('lang') || '').toLowerCase();
            if (isSupported(urlLang)) {
                try { localStorage.setItem(STORAGE_KEY, urlLang); } catch (e) {}
                return urlLang;
            }
        } catch (e) {}

        try {
            var ownLang = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
            if (isSupported(ownLang)) return ownLang;
            var siteLang = (localStorage.getItem('site_lang') || '').toLowerCase();
            if (isSupported(siteLang)) return siteLang;
        } catch (e) {}

        return 'tr';
    }

    var currentLang = resolveInitialLang();

    function resolvePath(obj, path) {
        if (!obj || !path) return undefined;
        var parts = String(path).split('.');
        var cur = obj;
        for (var i = 0; i < parts.length; i++) {
            if (cur === null || cur === undefined) return undefined;
            cur = cur[parts[i]];
        }
        return cur;
    }

    function t(key, fallback) {
        var dict = window.PROJE_GRI_I18N || {};
        var val = resolvePath(dict[currentLang], key);
        if (val === undefined || val === null || val === '') {
            val = resolvePath(dict.tr, key);
        }
        if (val !== undefined && val !== null && val !== '') {
            return val;
        }
        return fallback !== undefined ? fallback : '';
    }

    function updateButtons(root) {
        var scope = root || document;
        scope.querySelectorAll('[data-gri-lang-switch]').forEach(function (btn) {
            var lang = btn.getAttribute('data-gri-lang-switch');
            var active = lang === currentLang;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    function apply(root) {
        var scope = root || document;
        document.documentElement.lang = currentLang;

        scope.querySelectorAll('[data-gri-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-gri-i18n');
            var val = t(key);
            if (typeof val === 'string' && val !== '') {
                if (el.tagName === 'TITLE') {
                    document.title = val;
                } else {
                    el.textContent = val;
                }
            }
        });

        scope.querySelectorAll('[data-gri-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-gri-i18n-html');
            var val = t(key);
            if (typeof val === 'string' && val !== '') {
                el.innerHTML = val;
            }
        });

        scope.querySelectorAll('[data-gri-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-gri-i18n-placeholder');
            var val = t(key);
            if (typeof val === 'string' && val !== '') {
                el.placeholder = val;
            }
        });

        scope.querySelectorAll('[data-gri-i18n-title]').forEach(function (el) {
            var key = el.getAttribute('data-gri-i18n-title');
            var val = t(key);
            if (typeof val === 'string' && val !== '') {
                el.title = val;
            }
        });

        scope.querySelectorAll('[data-gri-i18n-content]').forEach(function (el) {
            var key = el.getAttribute('data-gri-i18n-content');
            var val = t(key);
            if (typeof val === 'string' && val !== '') {
                el.setAttribute('content', val);
            }
        });

        updateButtons(scope);
    }

    function setLang(lang) {
        var normalized = typeof lang === 'string' ? lang.toLowerCase() : '';
        if (!isSupported(normalized)) return currentLang;

        var changed = normalized !== currentLang;
        currentLang = normalized;

        try {
            localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (e) {}

        apply();

        if (changed) {
            document.dispatchEvent(new CustomEvent('projegri:langchange', {
                detail: { lang: currentLang }
            }));
        }
        return currentLang;
    }

    function getLang() {
        return currentLang;
    }

    document.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('[data-gri-lang-switch]') : null;
        if (!btn) return;
        e.preventDefault();
        setLang(btn.getAttribute('data-gri-lang-switch'));
    });

    window.griI18n = {
        t: t,
        apply: apply,
        setLang: setLang,
        getLang: getLang
    };

    apply();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            apply();
        });
    }
})();
