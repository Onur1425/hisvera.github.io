window.PROJE_GRI_I18N = window.PROJE_GRI_I18N || {};

window.PROJE_GRI_I18N.en = {
    meta: {
        title: 'Project: Grey | Psychological Anomaly Experience - HisVera Studio',
        description: 'Project GREY: Everything you remember might not be real... A mysterious psychological experience bending time and memory.',
        tab_away: "Don't leave me here..."
    },
    topbar: {
        time_title: 'Click to bend time',
        time_hint: 'CLICK',
        sound_on: 'AUDIO: ON',
        sound_off: 'AUDIO: OFF',
        sound_title: 'Toggle atmospheric sound',
        archive_btn: 'FILE: G-2030 // CLASSIFIED',
        archive_short: 'FILE: G-2030'
    },
    loop: {
        badge_fmt: 'LOOP: 0{n}',
        return_toast_fmt: '« You came back. Visit #{n}. You never woke up the first time either. »'
    },
    step1: {
        l1_q: 'Have you been here before?',
        l1_yes: 'Yes',
        l1_no: 'No',
        l2_q: "Haven't you noticed you're still here?",
        l2_q_echo: 'You just said “{mem}”.<br><span class="purple-text">Yet no such record exists in the archive.</span>',
        l2_yes: 'I Remember',
        l2_no: 'Let Me Go',
        l3_q: 'You are here. And that alone carries meaning.',
        l3_yes: 'Accept',
        l3_no: 'Step Forward'
    },
    step2: {
        placeholder: 'Write a word or a brief memory...',
        seal_btn: 'Seal Memory ↵',
        hint_idle: 'Type at least 2 characters and press Enter or tap the button.',
        privacy_note: '🔒 Runs locally in temporary browser RAM only · Never saved, never sent to any server.',
        auto_swallow_toast: '« I heard you go quiet... »'
    },
    paths: {
        l1_yes: {
            q2: 'Then you already know.',
            q2Sub: 'Write down the clearest memory you hold:',
            err: 'YOU NEVER LIVED THIS',
            q3: 'You remember it wrong.',
            q4: 'Time does not flow the same.<br>Be ready when reality begins to repeat.',
            archetype: 'Memory Resistance'
        },
        l1_no: {
            q2: 'You think this is your first time.',
            q2Sub: 'Write a single word you believe belongs to you:',
            err: 'THIS IS NOT YOUR FIRST TIME',
            q3: 'You said the exact same thing before.',
            q4: 'You are deceiving yourself.<br>Be ready when reality begins to repeat.',
            archetype: 'First Denial'
        },
        l2_remember: {
            q2: 'Remember what? This place never existed.',
            q2Sub: 'Push your mind. Write the last thing tying you here:',
            q2SubEcho: '“{mem}” was an illusion. Write something else tying you here:',
            err: 'THIS MOMENT NEVER HAPPENED',
            q3: 'The more you remember, the deeper you sink.',
            q4: 'Time is lying to you.<br><span class="purple-text">Some paths only exist to make you forget.</span>',
            toast: '« Memory is an illusion. »',
            archetype: 'Temporal Fracture'
        },
        l2_leave: {
            q2: 'Nobody is holding you back.',
            q2Sub: 'If you choose to leave, write what you leave behind:',
            q2SubEcho: '“{mem}” stays here. What else will you leave behind?',
            err: 'THERE IS NO WAY OUT',
            q3: 'Leaving is not a choice.<br><span class="purple-text">Forgetting is a loop too.</span>',
            q4: 'Every road you run down leads right back here.<br><span class="red-text">The dark knows you.</span>',
            toast: '« There is no escape. »',
            whisper: "won't let go...",
            archetype: 'Phantom Escape'
        },
        l3_accept: {
            q2: 'Leave a whisper in the silence:',
            q2Sub: 'No one will judge you.',
            err: 'YOUR VOICE WAS HEARD',
            q3: 'Forgetting is a loop too.<br><span class="red-text">Yet some moments never fade.</span>',
            q4: 'You exist.<br>And the world remembers you.',
            archetype: 'Quiet Acceptance'
        },
        l3_step: {
            q2: 'One more step into the quiet dark:',
            q2Sub: 'Close your eyes and type:',
            err: 'THE PATH KNOWS YOU',
            q3: 'Do not be afraid.<br><span class="purple-text">Going unseen never means being unworthy.</span>',
            q4: 'Even as time slips away,<br>you left a trace right here.',
            archetype: 'Deep Resonance'
        }
    },
    step5: {
        title: 'PROJECT: GREY',
        date_main: '2028 — 2030',
        date_sub: 'When time fractures (2028 - 2030)',
        date_glitch_word: 'TIME FRACTURED',
        wake_l1: 'Wake Up',
        wake_l2: 'Break the Loop & Wake',
        wake_l3: 'Wake & Begin',
        deeper_btn: 'Go Deeper (Infinity)',
        card_btn: 'Subject Card (PNG)',
        report_btn: 'Note to Architect',
        card_toast: '« Subject #{id} perception dossier downloaded. »',
        wake_exit_toast: '✨ Timeline restored. Waking up...',
        universe_prefix: 'While you wait — HisVera Universe:',
        universe_his: 'His (Emotion Map)',
        universe_kuytu: 'Kuytu'
    },
    collapse: {
        l2_title: "YOU DIDN'T WAKE UP.",
        l2_sub: 'TIME IS REPEATING ITSELF...',
        l3_title: 'LAYER 3',
        l3_sub: '« GOING UNSEEN NEVER MEANS BEING UNWORTHY »'
    },
    ghost: {
        whispers: [
            'you were just there...',
            'watching you...',
            'your shadow lagged behind...',
            'i remember that step...',
            'something is missing...'
        ],
        tab_return: 'thought you left...',
        shield: 'unauthorized touch...'
    },
    anomalies: [
        { time: '09:47', toast: '« Time does not flow the same. »', speedClass: 'warp-speed' },
        { time: '03:33', toast: '« Some roads remember you. »', speedClass: 'reverse-fast' },
        { time: '12:12', toast: '« Everything feels familiar. Nothing is the same. »', speedClass: '' },
        { time: '23:59', toast: '« When reality begins to repeat... »', speedClass: 'reverse-fast' },
        { time: '00:00', toast: '« Some moments never leave. »', speedClass: '' }
    ],
    archive: {
        stamp: 'CLASSIFIED // TOP SECRET',
        title: 'HISVERA RESEARCH LAB // PROJECT: GREY',
        meta_fmt: 'CASE NO: 2028-2030-B | SUBJECT: MIND #{id} | STATUS: CAUGHT IN LOOP',
        hint_redact: 'Hint: Tap redacted blocks to decode sealed lines.',
        sec1_title: 'STATUS SUMMARY:',
        sec1_body: 'The subject is stranded inside a non-linear layer of consciousness where past and present overlap, walking the same streets, broken clocks, and corridors over and over.',
        sec2_title: 'OBSERVATION LOGS:',
        sec2_line1: '• Subject claims time flow shifts abruptly at specific hours while footsteps repeat.',
        sec2_line2: '• Upon sensing the slightest shift nearby, subject experiences perception fracture: <em>"Something is missing..."</em>',
        sec2_line3_pre: '• Subject navigates unseen corridors without hesitation. It was observed that the route was previously ',
        sec2_redact1_mask: '█████████',
        sec2_redact1_open: 'MEMORIZED',
        sec2_line3_post: ': <em>"I didn’t build this place. Yet it was designed for me."</em>',
        sec2_line4_pre: '• Latest session echo (temporary RAM): ',
        sec2_redact_mem_empty: 'NO ECHO YET',
        sec2_line5_pre: '• The fracture hides within the four digits where the broken clocks fall silent: ',
        sec2_redact2_mask: '████████',
        sec2_redact2_sealed_toast: '« Permanently sealed. The answer ticks in the top-left corner. »',
        sec3_title: 'DIAGNOSIS & PROTOCOL:',
        sec3_pre: 'Subject refuses to wake. Do not force awakening; what the mind holds onto at this stage remains ',
        sec3_redact3_mask: '█████████████',
        sec3_redact3_open: 'UNPREDICTABLE',
        sec3_post: '. Wait for them to break their own loop.',
        sec4_title: 'PROJECTED WINDOW:',
        sec4_body: ' 2028 — 2030 (Subject to temporal fracture)',
        code_box_label: 'SEALED FILE #02 // ENTER ACCESS CODE:',
        code_placeholder: '4-digit frequency...',
        code_btn: 'DECODE',
        code_err_toast: '« ACCESS DENIED. Watch the clock that refuses to stay still in the corner. »',
        code_ok_toast: '« ACCESS GRANTED // LAYER 0 UNLOCKED. »',
        layer0_badge: 'DECODED // LAYER 0: THE FIRST FRACTURE',
        layer0_p1: 'Log 00:00 — If you are reading these lines, you belong to the few who notice the cracks between details.',
        layer0_p2: 'Project: Grey is not a <span class="redacted sealed">████████████</span>. What it truly is remains <span class="redacted sealed">██████████</span>; yet when the door opens, those who touched it first will already know the way.',
        layer0_footer: '— The Architect // HisVera Research Lab',
        layer0_watch_btn: '▶ PLAY LEAKED TAPE #01 (HV-00)',
        tapes_shelf_title: 'LEAKED TAPES',
        tapes_locked: 'LOCKED',
        tapes_play: 'PLAY',
        tape1_name: 'TAPE #01 · RADAR',
        tape2_name: 'TAPE #02 · MONITOR',
        tape3_name: 'TAPE #03 · CASSETTE',
        awakened_badge: '★ 3/3 LOST TAPES DECODED — TRUE AWAKENED',
        report_btn_badge: 'FREQ: HV-LAB',
        report_btn_text: '[ 📡 CREATE OFF-ARCHIVE REPORT // NOTE TO ARCHITECT ]',
        privacy_note: '🔒 Privacy Guarantee: The interactive memory field runs strictly in temporary browser memory (RAM); it vanishes when you close the tab and is never sent to any server. Only notes you voluntarily submit via "Note to Architect" are stored.',
        copyright_title: 'PROTOCOL NOTICE // COPYRIGHT & IP:',
        copyright_body: 'All narrative loop concepts, psychological experiment texts, and the Project: Grey universe are the exclusive intellectual property of <strong>HisVera Studio (Founder: Onur Öztürk)</strong>, protected from creation under international copyright conventions.',
        close_btn: '[ RETURN FILE TO ARCHIVE ]'
    },
    report: {
        stamp: 'ENCRYPTED // TRANSMISSION',
        badge: 'FREQ: HV-LAB // DIRECT LINE',
        title: 'OFF-ARCHIVE REPORT PROTOCOL',
        meta: 'TARGET: HISVERA STUDIO // FOUNDER & ARCHITECT: ONUR ÖZTÜRK',
        notice: 'This channel is open for theories, ideas, or notes regarding the Project: Grey universe. Submitted messages are safely delivered to HisVera Studio.',
        label_name: 'SUBJECT / CALLSIGN:',
        ph_name: 'Alias or Name (Optional)',
        label_email: 'REPLY FREQUENCY (OPTIONAL):',
        ph_email: 'Email only if you want a reply...',
        label_cat: 'REPORT CATEGORY:',
        cat_theory: 'Theory & Observation',
        cat_idea: 'Idea & Suggestion',
        cat_msg: 'Message to Architect',
        cat_bug: 'Perception Glitch (Bug)',
        label_msg: 'TRANSMISSION / REPORT (*):',
        ph_msg: 'Share your thoughts about the timeline, the Project: Grey file, or a note for the Architect...',
        privacy_hint_html: 'Your message is stored solely for review and never shared with third parties. <a href="gizlilik-politikasi" target="_blank" rel="noopener" style="color:#38bdf8; text-decoration:underline;">Privacy Policy</a>',
        btn_send: '[ ENCRYPT & TRANSMIT ]',
        btn_sending: 'ENCRYPTING...',
        btn_cancel: '[ CANCEL ]',
        err_empty: '« ERROR: Report message cannot be empty. »',
        err_email: '« ERROR: Please enter a valid email or leave it blank. »',
        ok_stamp: 'STORED // TRANSMITTED',
        ok_title: 'TRANSMISSION COMPLETE',
        ok_body_fmt: 'Your report has been securely delivered to <strong>HisVera Studio (Onur Öztürk)</strong> under code <strong>{ticket}</strong>.',
        ok_toast: '« Signal received. Your report was delivered to HisVera Studio. »',
        btn_new: '[ NEW TRANSMISSION ]',
        btn_close: '[ CLOSE WINDOW ]'
    },
    shield: {
        prefix: '[SECURITY PROTOCOL]',
        context_msg: '« This memory is sealed. Solve your own loop, not the source code. »',
        devtools_msg: '« Perception breach detected. Sealed code cannot be tampered with. »'
    },
    dossierCard: {
        header: 'HISVERA RESEARCH LAB // PROJECT: GREY',
        stamp: 'CLASSIFIED // FILE',
        subject_fmt: 'SUBJECT: MIND #{id}',
        loop_label: 'LAYER REACHED',
        loop_val_fmt: 'LOOP 0{n}',
        profile_label: 'PERCEPTION PROFILE',
        time_label: 'TIME ANOMALY',
        status_label: 'STATUS',
        status_l1: 'DID NOT WAKE · IN LOOP',
        status_l2: 'TEMPORAL FRACTURE DETECTED',
        status_l3: 'LAYER 3 · LEFT A TRACE',
        tapes_label: 'LOST TAPES RECOVERED',
        tapes_val_fmt: '{n} / 3 DECODED',
        awakened_stamp: '★ 3/3 LOST TAPES DECODED // TRUE AWAKENED',
        quote: '“Everything you remember might not be real.”',
        cta_top: 'WHICH LOOP WILL TRAP YOU?',
        cta_url: 'hisvera.com/proje-gri',
        footer: 'PROJECT: GREY · 2028 — 2030 · HISVERA STUDIO'
    },
    footer: {
        stamp: '[ PROJECT: GREY © 2026 HISVERA STUDIO // ALL RIGHTS RESERVED ]'
    }
};
