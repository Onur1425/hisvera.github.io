/* ============================================================================
 * PROJE: GRİ — Cross-Site HisVera Universe ARG Tape Player & Rivalry Module
 * Shared cleanly across proje-gri.html, his-noktasi.html, kuytu.html,
 * chronovera.html & index.html. Zero personal data collected; stores only
 * unlocked tape IDs ([1,2,3]) in localStorage under 'gri_tapes_found'.
 * ============================================================================ */
(function () {
    'use strict';

    var STORAGE_KEY = 'gri_tapes_found';

    var TAPES = {
        1: {
            id: 1,
            srcTr: 'assets/video/gri-tape-01-corridor-tr.mp4',
            posterTr: 'assets/video/gri-tape-01-poster-tr.jpg',
            srcEn: 'assets/video/gri-tape-01-corridor.mp4',
            posterEn: 'assets/video/gri-tape-01-poster.jpg',
            code: 'HV-00 // 09:47',
            accent: '#f43f5e',
            tr: {
                badge: 'SIZDIRILMIŞ KAYIT #01 // KATMAN 0',
                title: 'HV-00: Zaman Kırılması',
                lines: [
                    { at: 0.0, text: '[09:47] Akış başta normal görünür. Saatler aynı ritimde işler.' },
                    { at: 4.1, text: '[SİNYAL KIRILMASI // 03:33] Sapma tespit edildi — ibreler geriye sıçradı, gölge arkada kaldı.' },
                    { at: 11.2, text: '“Zaman aynı akmaz. Gerçeklik tekrar etmeye başladığında hazır ol.”' }
                ],
                clueLabel: 'ŞİFRELİ İZ // KAYIT #02',
                clueText: '“İkinci yankı burada değil… İnsanların iz bıraktığı yerlerde 03:33’ü arayanlar bulur.”'
            },
            en: {
                badge: 'LEAKED TAPE #01 // LAYER 0',
                title: 'HV-00: Temporal Fracture',
                lines: [
                    { at: 0.0, text: '[09:47] At first the flow appears stable. The clocks tick in order.' },
                    { at: 4.1, text: '[SIGNAL FRACTURE // 03:33] Drift detected — the hands snapped backward while a shadow lagged behind.' },
                    { at: 11.2, text: '“Time does not flow the same. Be ready when reality begins to repeat.”' }
                ],
                clueLabel: 'ENCRYPTED TRACE // TAPE #02',
                clueText: '“The second echo does not belong here… Those who watch where people leave their traces will catch 03:33.”'
            }
        },
        2: {
            id: 2,
            srcTr: 'assets/video/gri-tape-02-monitor-tr.mp4',
            posterTr: 'assets/video/gri-tape-02-poster-tr.jpg',
            srcEn: 'assets/video/gri-tape-02-monitor.mp4',
            posterEn: 'assets/video/gri-tape-02-poster.jpg',
            code: 'EEG-049 // 03:33',
            accent: '#c084fc',
            tr: {
                badge: 'SIZDIRILMIŞ KAYIT #02 // BİLİNÇ MONİTÖRÜ',
                title: 'Denek #049: Algı Kırılması',
                lines: [
                    { at: 0.0, text: '[FAZ 01] Denek #049 ilk başta sakin. Kalp ritmi normal, döngüye direniyor.' },
                    { at: 5.5, text: '[03:33 KIRILMASI] Hafıza korteksi aniden sıçradı — denek daha önce hiç yaşamadığı bir anıyı hatırlıyor.' },
                    { at: 11.3, text: '[DÜZ ÇİZGİ] Onu zorla uyandırmayın. Kendi sessizliğini bulmadan dönemez.' }
                ],
                clueLabel: 'ŞİFRELİ İZ // KAYIT #03',
                clueText: '“Son kaset seslerin içinde değil… Gecenin sustuğu yerde, eski makaraların döndüğü 00:00 sessizliğine dokun.”'
            },
            en: {
                badge: 'LEAKED TAPE #02 // NEURAL MONITOR',
                title: 'Subject #049: Perception Fracture',
                lines: [
                    { at: 0.0, text: '[PHASE 01] Subject #049 begins calm. Heart rate steady, resisting the loop.' },
                    { at: 5.5, text: '[03:33 FRACTURE] Memory cortex spikes violently — the subject recalls a moment they never lived.' },
                    { at: 11.3, text: '[FLATLINE] Do not force awakening. They cannot return until they find their own silence.' }
                ],
                clueLabel: 'ENCRYPTED TRACE // TAPE #03',
                clueText: '“The final tape is not hidden in the noise… Touch 00:00 where the night falls silent and old reels still spin.”'
            }
        },
        3: {
            id: 3,
            srcTr: 'assets/video/gri-tape-03-cassette-tr.mp4',
            posterTr: 'assets/video/gri-tape-03-poster-tr.jpg',
            srcEn: 'assets/video/gri-tape-03-cassette.mp4',
            posterEn: 'assets/video/gri-tape-03-poster.jpg',
            code: 'LOG-00 // 00:00',
            accent: '#fbbf24',
            tr: {
                badge: 'SIZDIRILMIŞ KAYIT #03 // MİMARIN KASETİ',
                title: 'Gece Yarısı Kaydı: 00:00',
                lines: [
                    { at: 0.0, text: '“Zamanı geri alamazsın dediler. Oysa bazı anlar hiç geçmedi.”' },
                    { at: 6.2, text: '“Ne gördüğünü kimseye tam anlatamayacaksın… Çünkü henüz bitmedi.”' },
                    { at: 11.8, text: '“Kapı açıldığında… buraya ilk ulaşanlar yolu zaten biliyor olacak.”' }
                ],
                clueLabel: 'SON DİPNOT // ZAMAN REKABETİ',
                clueText: '“Not: Altın saatlerle zamanı ehlileştirdiğini sanan o diğerine söyle… Zamanı ilk kıran bendim.”'
            },
            en: {
                badge: 'LEAKED TAPE #03 // ARCHITECT TAPE',
                title: 'Midnight Voice Log: 00:00',
                lines: [
                    { at: 0.0, text: '“They said you can never rewind time. Yet some moments never actually passed.”' },
                    { at: 6.2, text: '“You won’t be able to explain what you saw… Because it hasn’t ended yet.”' },
                    { at: 11.8, text: '“When the door finally opens… those who reached it first will already know the way.”' }
                ],
                clueLabel: 'FINAL FOOTNOTE // RIVAL FREQUENCY',
                clueText: '“Note: Tell the other one — the one trying to tame time with golden clocks… I was the first to break it.”'
            }
        }
    };

    var UI_COPY = {
        tr: {
            progress_fmt: 'BULUNAN KAYIT: {n} / 3',
            awakened_title: '★ 3 / 3 KAYIP KAYIT ÇÖZÜLDÜ // GERÇEK UYANAN',
            awakened_sub: 'Tüm sızdırılmış kayıtları topladın. Proje: Gri’deki 9:16 Denek Raporu kartında artık nadir altın UYANAN mührü aktif!',
            go_gri_btn: 'Proje: Gri Arşivine Dön →',
            close_btn: '[ KAYDI KAPAT ]',
            transcript_label: 'CANLI DEŞİFRE // TRANSKRİPT',
            rivalry_stamp: 'SIZMA TESPİT EDİLDİ // 09:47',
            rivalry_title: 'ZAMAN FREKANSI ÇAKIŞMASI',
            rivalry_gri_tag: '⚡ YABANCI SİNYAL // PROJE: GRİ',
            rivalry_gri_msg: '“İki parmakla zamanı yönettiğini sanıyor… Oysa saatler 09:47’de çoktan kırıldı. Ben varken sen sadece altın bir aynasın.”',
            rivalry_cv_tag: '✦ SİSTEM SAVUNMASI // CHRONOVERA',
            rivalry_cv_msg: '“Gürültü zamanı parçalar; ahenk onu iyileştirir. Proje: Gri kaynaklı yetkisiz sızma girişimi mühürlendi.”',
            rivalry_cta: 'Sızmanın Kaynağını İncele → Proje: Gri',
            rivalry_close: '[ FREKANSI MÜHÜRLE ]'
        },
        en: {
            progress_fmt: 'TAPES FOUND: {n} / 3',
            awakened_title: '★ 3 / 3 LOST TAPES DECODED // TRUE AWAKENED',
            awakened_sub: 'You recovered every leaked tape across the HisVera universe. Your 9:16 Subject Dossier on Project: Grey now carries the rare golden AWAKENED seal!',
            go_gri_btn: 'Return to Project: Grey Archive →',
            close_btn: '[ CLOSE TAPE ]',
            transcript_label: 'LIVE TRANSCRIPT',
            rivalry_stamp: 'INTRUSION DETECTED // 09:47',
            rivalry_title: 'TEMPORAL FREQUENCY COLLISION',
            rivalry_gri_tag: '⚡ ROGUE SIGNAL // PROJECT: GREY',
            rivalry_gri_msg: '“It thinks two fingertips can tame time… Yet the clocks already fractured at 09:47. Beside me, you are merely a golden mirror.”',
            rivalry_cv_tag: '✦ CORE DEFENSE // CHRONOVERA',
            rivalry_cv_msg: '“Noise shatters time; harmony heals it. Unauthorized intrusion from Project: Grey has been sealed.”',
            rivalry_cta: 'Trace the Intrusion Source → Project: Grey',
            rivalry_close: '[ SEAL FREQUENCY ]'
        }
    };

    function getLang() {
        if (window.griI18n && typeof window.griI18n.getLang === 'function') {
            return window.griI18n.getLang() === 'en' ? 'en' : 'tr';
        }
        if (window.cvI18n && typeof window.cvI18n.getLang === 'function') {
            return window.cvI18n.getLang() === 'en' ? 'en' : 'tr';
        }
        var docLang = (document.documentElement.lang || '').toLowerCase();
        if (docLang.indexOf('en') === 0) return 'en';
        try {
            var sl = (localStorage.getItem('site_lang') || '').toLowerCase();
            if (sl === 'en') return 'en';
        } catch (e) {}
        return 'tr';
    }

    function getFound() {
        try {
            var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            if (!Array.isArray(raw)) return [];
            var clean = [];
            [1, 2, 3].forEach(function (id) {
                if (raw.indexOf(id) !== -1) clean.push(id);
            });
            return clean;
        } catch (e) {
            return [];
        }
    }

    function markFound(id) {
        var num = Number(id);
        if (num !== 1 && num !== 2 && num !== 3) return getFound();
        var list = getFound();
        if (list.indexOf(num) === -1) {
            list.push(num);
            list.sort();
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
            } catch (e) {}
        }
        document.dispatchEvent(new CustomEvent('gri:tapesupdated', { detail: { found: list } }));
        return list;
    }

    function injectStyles() {
        if (document.getElementById('griArgStyles')) return;
        var css = '' +
            '.gri-arg-overlay{position:fixed;inset:0;z-index:9990;background:rgba(2,4,10,0.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);display:none;align-items:center;justify-content:center;padding:18px;font-family:"Courier Prime","Courier New",monospace;}' +
            '.gri-arg-overlay.open{display:flex;animation:griArgFade 0.28s ease;}' +
            '@keyframes griArgFade{from{opacity:0}to{opacity:1}}' +
            '.gri-arg-modal{width:100%;max-width:740px;max-height:92vh;overflow-y:auto;background:#070a12;border:1px solid rgba(192,132,252,0.42);border-radius:16px;padding:24px 24px 22px;color:#e2e8f0;box-shadow:0 28px 80px rgba(0,0,0,0.92),0 0 40px rgba(192,132,252,0.18);position:relative;}' +
            '.gri-arg-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;}' +
            '.gri-arg-badge{font-size:0.72rem;font-weight:700;letter-spacing:1.8px;padding:4px 11px;border-radius:999px;background:rgba(244,63,94,0.14);border:1px solid rgba(244,63,94,0.45);color:#fda4af;}' +
            '.gri-arg-prog{font-size:0.72rem;font-weight:700;letter-spacing:1.5px;padding:4px 11px;border-radius:999px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.38);color:#7dd3fc;}' +
            '.gri-arg-prog.all-done{background:rgba(251,191,36,0.16);border-color:rgba(251,191,36,0.65);color:#fde68a;}' +
            '.gri-arg-title{margin:0 0 14px;font-size:1.25rem;letter-spacing:1.4px;color:#ffffff;}' +
            '.gri-arg-video-wrap{position:relative;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.16);background:#000;aspect-ratio:16/9;margin-bottom:14px;}' +
            '.gri-arg-video-wrap video{width:100%;height:100%;display:block;object-fit:cover;}' +
            '.gri-arg-transcript{background:rgba(15,23,42,0.65);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:12px 14px;margin-bottom:14px;}' +
            '.gri-arg-tr-label{font-size:0.68rem;letter-spacing:1.8px;color:#94a3b8;margin-bottom:8px;font-weight:700;}' +
            '.gri-arg-line{font-size:0.84rem;line-height:1.55;color:rgba(203,213,225,0.62);padding:4px 8px;border-left:2px solid transparent;border-radius:4px;transition:all 0.25s;margin-bottom:4px;}' +
            '.gri-arg-line.active{color:#ffffff;border-left-color:#38bdf8;background:rgba(56,189,248,0.09);}' +
            '.gri-arg-clue{padding:12px 14px;border-radius:10px;background:linear-gradient(135deg,rgba(192,132,252,0.1),rgba(244,63,94,0.08));border-left:3px solid #c084fc;margin-bottom:14px;}' +
            '.gri-arg-clue-label{font-size:0.7rem;font-weight:700;letter-spacing:1.6px;color:#c084fc;margin-bottom:6px;}' +
            '.gri-arg-clue-text{font-size:0.86rem;line-height:1.58;color:#f1f5f9;font-style:italic;margin:0;}' +
            '.gri-arg-awakened{padding:13px 15px;border-radius:12px;background:linear-gradient(135deg,rgba(251,191,36,0.15),rgba(245,158,11,0.08));border:1px solid rgba(251,191,36,0.55);margin-bottom:14px;text-align:center;}' +
            '.gri-arg-awakened h4{margin:0 0 6px;font-size:0.9rem;letter-spacing:1.6px;color:#fde68a;}' +
            '.gri-arg-awakened p{margin:0;font-size:0.8rem;line-height:1.5;color:#fef3c7;}' +
            '.gri-arg-actions{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:6px;}' +
            '.gri-arg-btn{background:transparent;border:1px solid rgba(255,255,255,0.28);color:#fff;padding:9px 16px;border-radius:8px;font-family:inherit;font-size:0.82rem;font-weight:700;letter-spacing:1.4px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:8px;transition:all 0.22s;}' +
            '.gri-arg-btn:hover{background:#fff;color:#05070a;}' +
            '.gri-arg-btn.primary{border-color:rgba(251,191,36,0.65);color:#fde68a;background:rgba(251,191,36,0.1);}' +
            '.gri-arg-btn.primary:hover{background:#fbbf24;color:#05070a;}' +
            '.gri-rival-box{padding:14px 16px;border-radius:12px;margin-bottom:12px;}' +
            '.gri-rival-box.gri{background:rgba(244,63,94,0.09);border:1px dashed rgba(244,63,94,0.45);}' +
            '.gri-rival-box.cv{background:rgba(245,158,11,0.09);border:1px solid rgba(245,158,11,0.45);}' +
            '.gri-rival-tag{font-size:0.7rem;font-weight:700;letter-spacing:1.8px;margin-bottom:7px;}' +
            '.gri-rival-box.gri .gri-rival-tag{color:#fda4af;}' +
            '.gri-rival-box.cv .gri-rival-tag{color:#fde68a;}' +
            '.gri-rival-msg{font-size:0.9rem;line-height:1.6;color:#f8fafc;margin:0;font-style:italic;}' +
            '.gri-crack-trigger{position:absolute;top:12px;right:12px;z-index:5;display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;background:rgba(15,23,42,0.82);border:1px dashed rgba(192,132,252,0.5);color:#c084fc;font-family:"Courier Prime",monospace;font-size:0.7rem;font-weight:700;letter-spacing:1.2px;cursor:pointer;transition:all 0.25s;opacity:0.78;}' +
            '.gri-crack-trigger:hover{opacity:1;border-color:#f43f5e;color:#fda4af;box-shadow:0 0 14px rgba(192,132,252,0.45);transform:scale(1.04);}' +
            '.gri-crack-dot{width:6px;height:6px;border-radius:50%;background:#c084fc;animation:griCrackPulse 2.2s infinite;}' +
            '.gri-crack-trigger.found{border-color:rgba(52,211,153,0.55);color:#6ee7b7;}' +
            '.gri-crack-trigger.found .gri-crack-dot{background:#34d399;}' +
            '.gri-crack-trigger.stealth-his{background:rgba(15,23,42,0.28);border:1px dashed rgba(192,132,252,0.2);color:rgba(192,132,252,0.44);opacity:0.46;}' +
            '.gri-crack-trigger.stealth-his:hover{background:rgba(15,23,42,0.82);border-color:#f43f5e;color:#fda4af;opacity:1;box-shadow:0 0 14px rgba(192,132,252,0.45);}' +
            '.gri-crack-trigger.stealth-his.found{opacity:0.78;border-color:rgba(52,211,153,0.42);color:#6ee7b7;}' +
            '.gri-crack-trigger.stealth{top:auto;bottom:14px;right:16px;background:transparent;border:1px solid transparent;color:rgba(148,163,184,0.34);opacity:0.65;padding:3px 8px;letter-spacing:1.8px;font-size:0.68rem;}' +
            '.gri-crack-trigger.stealth:hover{background:rgba(15,23,42,0.82);border:1px dashed rgba(251,191,36,0.55);color:#fde68a;opacity:1;box-shadow:0 0 14px rgba(251,191,36,0.28);}' +
            '.gri-crack-trigger.stealth.found{color:rgba(110,231,183,0.72);border-color:rgba(52,211,153,0.3);}' +
            '@keyframes griCrackPulse{0%,100%{opacity:0.35;transform:scale(0.85)}50%{opacity:1;transform:scale(1.25)}}';

        var style = document.createElement('style');
        style.id = 'griArgStyles';
        style.textContent = css;
        document.head.appendChild(style);
    }

    var currentTapeId = null;
    var activeModalMode = null; // 'tape' | 'rivalry'

    function ensureOverlay() {
        injectStyles();
        var el = document.getElementById('griArgOverlay');
        if (!el) {
            el = document.createElement('div');
            el.id = 'griArgOverlay';
            el.className = 'gri-arg-overlay';
            el.setAttribute('role', 'dialog');
            el.setAttribute('aria-modal', 'true');
            el.addEventListener('click', function (e) {
                if (e.target === el) closeOverlay();
            });
            document.body.appendChild(el);
        }
        return el;
    }

    function duckBackgroundAudio(ducking) {
        if (window.GriAudio && typeof window.GriAudio.duck === 'function') {
            window.GriAudio.duck(ducking);
        }
    }

    function closeOverlay() {
        var el = document.getElementById('griArgOverlay');
        if (!el) return;
        var vid = el.querySelector('video');
        if (vid) {
            try { vid.pause(); } catch (e) {}
        }
        duckBackgroundAudio(false);
        el.classList.remove('open');
        currentTapeId = null;
        activeModalMode = null;
    }

    function renderTapeModal(id) {
        var tape = TAPES[id];
        if (!tape) return;
        var overlay = ensureOverlay();
        var lang = getLang();
        var copy = tape[lang] || tape.tr;
        var ui = UI_COPY[lang] || UI_COPY.tr;
        var found = getFound();
        var isAllDone = found.length >= 3;
        var isOnGriPage = window.location.pathname.indexOf('proje-gri') !== -1;

        var linesHtml = copy.lines.map(function (ln, idx) {
            return '<div class="gri-arg-line' + (idx === 0 ? ' active' : '') + '" data-at="' + ln.at + '">' + ln.text + '</div>';
        }).join('');

        var awakenedHtml = isAllDone
            ? '<div class="gri-arg-awakened"><h4>' + ui.awakened_title + '</h4><p>' + ui.awakened_sub + '</p></div>'
            : '';

        var goGriHtml = !isOnGriPage
            ? '<a href="proje-gri.html" class="gri-arg-btn primary">' + ui.go_gri_btn + '</a>'
            : '';

        var videoSrc = lang === 'en' ? tape.srcEn : tape.srcTr;
        var videoPoster = lang === 'en' ? tape.posterEn : tape.posterTr;

        overlay.innerHTML =
            '<div class="gri-arg-modal" style="border-color:' + tape.accent + '66;">' +
                '<div class="gri-arg-head">' +
                    '<span class="gri-arg-badge">' + copy.badge + '</span>' +
                    '<span class="gri-arg-prog' + (isAllDone ? ' all-done' : '') + '">' + ui.progress_fmt.replace('{n}', String(found.length)) + '</span>' +
                '</div>' +
                '<h3 class="gri-arg-title">' + copy.title + ' <span style="font-size:0.78rem;color:#94a3b8;font-weight:400;">[' + tape.code + ']</span></h3>' +
                '<div class="gri-arg-video-wrap">' +
                    '<video id="griArgVideo" controls controlsList="nodownload noplaybackrate" disablePictureInPicture oncontextmenu="return false;" playsinline preload="metadata" poster="' + videoPoster + '">' +
                        '<source src="' + videoSrc + '" type="video/mp4">' +
                    '</video>' +
                '</div>' +
                '<div class="gri-arg-transcript">' +
                    '<div class="gri-arg-tr-label">' + ui.transcript_label + '</div>' +
                    linesHtml +
                '</div>' +
                '<div class="gri-arg-clue">' +
                    '<div class="gri-arg-clue-label">' + copy.clueLabel + '</div>' +
                    '<p class="gri-arg-clue-text">' + copy.clueText + '</p>' +
                '</div>' +
                awakenedHtml +
                '<div class="gri-arg-actions">' +
                    goGriHtml +
                    '<button type="button" class="gri-arg-btn" id="griArgCloseBtn">' + ui.close_btn + '</button>' +
                '</div>' +
            '</div>';

        var closeBtn = document.getElementById('griArgCloseBtn');
        if (closeBtn) closeBtn.addEventListener('click', closeOverlay);

        var vid = document.getElementById('griArgVideo');
        if (vid) {
            vid.addEventListener('play', function () { duckBackgroundAudio(true); });
            vid.addEventListener('pause', function () { duckBackgroundAudio(false); });
            vid.addEventListener('ended', function () { duckBackgroundAudio(false); });
            vid.addEventListener('timeupdate', function () {
                var ct = vid.currentTime || 0;
                var els = overlay.querySelectorAll('.gri-arg-line');
                var activeIdx = 0;
                els.forEach(function (lineEl, idx) {
                    var at = parseFloat(lineEl.getAttribute('data-at') || '0');
                    if (ct >= at) activeIdx = idx;
                });
                els.forEach(function (lineEl, idx) {
                    lineEl.classList.toggle('active', idx === activeIdx);
                });
            });
            vid.play().catch(function () {});
        }
    }

    function openTape(id) {
        var num = Number(id);
        if (!TAPES[num]) return;
        markFound(num);
        currentTapeId = num;
        activeModalMode = 'tape';
        renderTapeModal(num);
        ensureOverlay().classList.add('open');
        syncCrackTriggers();
    }

    function renderRivalryModal() {
        var overlay = ensureOverlay();
        var lang = getLang();
        var ui = UI_COPY[lang] || UI_COPY.tr;

        overlay.innerHTML =
            '<div class="gri-arg-modal" style="max-width:600px;border-color:rgba(244,63,94,0.45);">' +
                '<div class="gri-arg-head">' +
                    '<span class="gri-arg-badge">' + ui.rivalry_stamp + '</span>' +
                '</div>' +
                '<h3 class="gri-arg-title">' + ui.rivalry_title + '</h3>' +
                '<div class="gri-rival-box gri">' +
                    '<div class="gri-rival-tag">' + ui.rivalry_gri_tag + '</div>' +
                    '<p class="gri-rival-msg">' + ui.rivalry_gri_msg + '</p>' +
                '</div>' +
                '<div class="gri-rival-box cv">' +
                    '<div class="gri-rival-tag">' + ui.rivalry_cv_tag + '</div>' +
                    '<p class="gri-rival-msg">' + ui.rivalry_cv_msg + '</p>' +
                '</div>' +
                '<div class="gri-arg-actions">' +
                    '<a href="proje-gri.html" class="gri-arg-btn primary">' + ui.rivalry_cta + '</a>' +
                    '<button type="button" class="gri-arg-btn" id="griArgCloseBtn">' + ui.rivalry_close + '</button>' +
                '</div>' +
            '</div>';

        var closeBtn = document.getElementById('griArgCloseBtn');
        if (closeBtn) closeBtn.addEventListener('click', closeOverlay);
    }

    function openRivalry() {
        currentTapeId = null;
        activeModalMode = 'rivalry';
        renderRivalryModal();
        ensureOverlay().classList.add('open');
    }

    function syncCrackTriggers() {
        var found = getFound();
        document.querySelectorAll('[data-gri-tape-trigger]').forEach(function (el) {
            var id = Number(el.getAttribute('data-gri-tape-trigger'));
            el.classList.toggle('found', found.indexOf(id) !== -1);
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeOverlay();
    });

    ['projegri:langchange', 'i18n:updated', 'chronovera:langchange'].forEach(function (evName) {
        document.addEventListener(evName, function () {
            var ov = document.getElementById('griArgOverlay');
            if (!ov || !ov.classList.contains('open')) return;
            if (activeModalMode === 'tape' && currentTapeId) {
                var vid = document.getElementById('griArgVideo');
                var wasTime = vid ? vid.currentTime : 0;
                var wasPaused = vid ? vid.paused : true;
                renderTapeModal(currentTapeId);
                var newVid = document.getElementById('griArgVideo');
                if (newVid) {
                    newVid.currentTime = wasTime;
                    if (wasPaused) newVid.pause();
                }
            } else if (activeModalMode === 'rivalry') {
                renderRivalryModal();
            }
        });
    });

    document.addEventListener('DOMContentLoaded', function () {
        injectStyles();
        syncCrackTriggers();
    });

    window.GriARG = {
        getFound: getFound,
        markFound: markFound,
        openTape: openTape,
        openRivalry: openRivalry,
        close: closeOverlay,
        syncCrackTriggers: syncCrackTriggers
    };
})();
