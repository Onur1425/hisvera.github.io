window.PROJE_GRI_I18N = window.PROJE_GRI_I18N || {};

window.PROJE_GRI_I18N.tr = {
    meta: {
        title: 'Proje: Gri | Gizemli Psikolojik Deneyim - HisVera Studio',
        description: 'Proje GRİ: Hatırladığın her şey gerçek olmayabilir... Zamanın ve hafızanın sınırlarını zorlayacak, sırlarla dolu yeni psikolojik deneyim.',
        tab_away: 'Beni burada bırakma...'
    },
    topbar: {
        time_title: 'Zamanı bükmek için tıkla',
        time_hint: 'TIKLA',
        sound_on: 'SES: AÇIK',
        sound_off: 'SES: KAPALI',
        sound_title: 'Atmosfer sesini aç / kapat',
        archive_btn: 'DOSYA: G-2030 // GİZLİ',
        archive_short: 'DOSYA: G-2030'
    },
    loop: {
        badge_fmt: 'DÖNGÜ: 0{n}',
        return_toast_fmt: '« Geri döndün. Bu {n}. gelişin. İlk seferinde de uyanamadın. »'
    },
    step1: {
        l1_q: 'Daha önce burada mıydın?',
        l1_yes: 'Evet',
        l1_no: 'Hayır',
        l2_q: 'Hâlâ burada olduğunu fark etmedin mi?',
        l2_q_echo: 'Az önce “{mem}” demiştin.<br><span class="purple-text">Oysa arşivde öyle bir kayıt yok.</span>',
        l2_yes: 'Hatırlıyorum',
        l2_no: 'Beni Bırak',
        l3_q: 'Buradasın. Ve bu, başlı başına bir anlam taşır.',
        l3_yes: 'Kabul Et',
        l3_no: 'Adım At'
    },
    step2: {
        placeholder: 'Bir kelime veya kısa bir anı yaz...',
        seal_btn: 'Anıyı Mühürle ↵',
        hint_idle: 'En az 2 karakter yazıp Enter’a bas veya butona dokun.',
        privacy_note: '🔒 Yalnızca tarayıcında (geçici bellek) işlenir · Yazdıkların kaydedilmez, sunucuya gönderilmez.',
        auto_swallow_toast: '« Sessizleştiğini duydum... »'
    },
    paths: {
        l1_yes: {
            q2: 'Öyleyse biliyorsun.',
            q2Sub: 'Bana en net hatırladığın bir anıyı yaz:',
            err: 'BUNU SEN YAŞAMADIN',
            q3: 'Yanlış hatırlıyorsun.',
            q4: 'Zaman aynı akmaz.<br>Gerçeklik tekrar etmeye başladığında hazır ol.',
            archetype: 'Hafıza Direnci'
        },
        l1_no: {
            q2: 'İlk kez geldiğini sanıyorsun.',
            q2Sub: 'Sana ait olduğunu düşündüğün bir kelime yaz:',
            err: 'BURAYA İLK GELİŞİN DEĞİL',
            q3: 'Daha önce de tam bunu söylemiştin.',
            q4: 'Kendini kandırıyorsun.<br>Gerçeklik tekrar etmeye başladığında hazır ol.',
            archetype: 'İlk İnkâr'
        },
        l2_remember: {
            q2: 'Neyi hatırlıyorsun? Burası hiç var olmadı ki.',
            q2Sub: 'Zihnini zorla. Seni buraya bağlayan son şeyi yaz:',
            q2SubEcho: '“{mem}” bir yanılsamaydı. Seni buraya bağlayan başka bir şey yaz:',
            err: 'BU ANIN HİÇ YAŞANMADI',
            q3: 'Hatırladıkça daha çok batıyorsun.',
            q4: 'Zaman sana yalan söylüyor.<br><span class="purple-text">Bazı yollar seni unutmak için var.</span>',
            toast: '« Hafıza bir yanılsamadır. »',
            archetype: 'Zaman Kırılması'
        },
        l2_leave: {
            q2: 'Seni kimse tutmuyor.',
            q2Sub: 'Gitmeyi seçiyorsan, geride neyi bırakacağını yaz:',
            q2SubEcho: '“{mem}” burada kalacak. Gitmeden geride başka ne bırakacaksın?',
            err: 'BURADAN ÇIKIŞ YOK',
            q3: 'Bırakmak bir seçim değil.<br><span class="purple-text">Unutmak da bir döngüdür.</span>',
            q4: 'Kaçtığın her yol yine buraya çıkıyor.<br><span class="red-text">Karanlık seni tanıyor.</span>',
            toast: '« Kaçış yok. »',
            whisper: 'bırakmam...',
            archetype: 'Kayıp Kaçış'
        },
        l3_accept: {
            q2: 'Sessizliğe bir fısıltı bırak:',
            q2Sub: 'Kimse yargılamayacak.',
            err: 'SESİN DUYULDU',
            q3: 'Unutmak da bir döngüdür.<br><span class="red-text">Ama bazı anlar gitmez.</span>',
            q4: 'Sen varsın.<br>Ve dünya seni hatırlıyor.',
            archetype: 'Sessiz Kabulleniş'
        },
        l3_step: {
            q2: 'Karanlığa doğru bir adım daha:',
            q2Sub: 'Gözlerini kapat ve yaz:',
            err: 'YOL SENİ BİLİYOR',
            q3: 'Korkma.<br><span class="purple-text">Görülmemek, değersiz olmak demek değildir.</span>',
            q4: 'Zaman akıp gitse de,<br>sen burada iz bıraktın.',
            archetype: 'Derin Yankı'
        }
    },
    step5: {
        title: 'PROJE: GRİ',
        date_main: '2028 — 2030',
        date_sub: 'Zaman kırıldığında (2028 - 2030)',
        date_glitch_word: 'ZAMAN KIRILDI',
        wake_l1: 'Uyan',
        wake_l2: 'Döngüyü Kır ve Uyan',
        wake_l3: 'Uyan ve Başla',
        deeper_btn: 'Daha Derine İn (Sonsuzluk)',
        card_btn: 'Raporu İndir (PNG)',
        report_btn: 'Mimara Not',
        card_toast: '« Denek #{id} algı raporu indirildi. »',
        wake_exit_toast: '✨ Zaman çizgisi geri yüklendi. Uyanıyorsun...',
        universe_prefix: 'Beklerken HisVera Evreni:',
        universe_his: 'His (Duygu Haritası)',
        universe_kuytu: 'Kuytu'
    },
    collapse: {
        l2_title: 'UYANAMADIN.',
        l2_sub: 'ZAMAN KENDİNİ TEKRAR EDİYOR...',
        l3_title: 'KATMAN 3',
        l3_sub: '« GÖRÜLMEMEK, DEĞERSİZ OLMAK DEMEK DEĞİLDİR »'
    },
    ghost: {
        whispers: [
            'az önce oradaydın...',
            'seni izliyorum...',
            'gölgen geride kaldı...',
            'bu adımını hatırlıyorum...',
            'bir şey eksik...'
        ],
        tab_return: 'gittiğini sandım...',
        shield: 'izinsiz dokunuş...'
    },
    anomalies: [
        { time: '09:47', toast: '« Zaman aynı akmaz. »', speedClass: 'warp-speed' },
        { time: '03:33', toast: '« Bazı yollar seni hatırlar. »', speedClass: 'reverse-fast' },
        { time: '12:12', toast: '« Her şey tanıdık. Hiçbir şey aynı değil. »', speedClass: '' },
        { time: '23:59', toast: '« Gerçeklik tekrar etmeye başladığında... »', speedClass: 'reverse-fast' },
        { time: '00:00', toast: '« Bazı anlar gitmez. »', speedClass: '' }
    ],
    archive: {
        stamp: 'GİZLİ // CLASSIFIED',
        title: 'HISVERA ARAŞTIRMA LAB // PROJE: GRİ',
        meta_fmt: 'VAKA NO: 2028-2030-B | DENEK: BİLİNÇ #{id} | STATÜ: DÖNGÜDE SIKIŞMIŞ',
        hint_redact: 'İpucu: Sansürlü bloklara dokunarak mühürlü satırları çözebilirsin.',
        sec1_title: 'DURUM ÖZETİ:',
        sec1_body: 'Denek, zamanın doğrusal akmadığı ve geçmiş ile şimdinin iç içe geçtiği bir bilinç katmanında mahsur kaldı. Aynı sokakları, aynı kırık saatleri ve koridorları tekrar tekrar yürüyor.',
        sec2_title: 'GÖZLEM NOTLARI:',
        sec2_line1: '• Denek zaman akışının bazı saatlerde aniden değiştiğini, adımlarının tekrar ettiğini iddia ediyor.',
        sec2_line2: '• Çevresindeki en ufak bir değişimi sezdiğinde şiddetli bir algı kırılması yaşıyor: <em>"Bir şey eksik..."</em>',
        sec2_line3_pre: '• Denek, henüz keşfetmediği koridorlarda yönünü kaybetmeden ilerliyor. Güzergâhı daha önce ',
        sec2_redact1_mask: '██████████',
        sec2_redact1_open: 'EZBERLEDİĞİ',
        sec2_line3_post: ' gözlemlendi: <em>"Burayı ben inşa etmedim. Ama burası benim için tasarlanmış."</em>',
        sec2_line4_pre: '• Son oturum yankısı (geçici RAM): ',
        sec2_redact_mem_empty: 'HENÜZ YANKI YOK',
        sec2_line5_pre: '• Kırılma anı, ekranın köşesinde durmayan saatlerin sustuğu 4 hanede gizlidir: ',
        sec2_redact2_mask: '████████',
        sec2_redact2_sealed_toast: '« Bu satır kalıcı olarak mühürlü. Cevap ekranın köşesinde akıyor. »',
        sec3_title: 'TEŞHİS & TALİMAT:',
        sec3_pre: 'Denek uyanmayı reddediyor. Onu zorla uyandırmaya çalışmayın; zira bilincin bu aşamada neye tutunduğu ',
        sec3_redact3_mask: '████████████',
        sec3_redact3_open: 'ÖNGÖRÜLEMİYOR',
        sec3_post: '. Kendi döngüsünü kırmasını bekleyin.',
        sec4_title: 'ÖNGÖRÜLEN SALINIM:',
        sec4_body: ' 2028 — 2030 (Zaman kırılmasına bağlı olarak değişken)',
        code_box_label: 'KİLİTLİ DOSYA #02 // ERİŞİM KODU GİR:',
        code_placeholder: '4 haneli frekans...',
        code_btn: 'KİLİDİ ÇÖZ',
        code_err_toast: '« ERİŞİM REDDEDİLDİ. Sol üstte akıp duran saatlere dikkat et. »',
        code_ok_toast: '« ERİŞİM ONAYLANDI // KATMAN 0 AÇILDI. »',
        layer0_badge: 'ŞİFRE ÇÖZÜLDÜ // KATMAN 0: İLK KIRILMA',
        layer0_p1: 'Kayıt 00:00 — Eğer bu satırları okuyorsan, detayların arasındaki çatlakları fark eden azınlıktansın.',
        layer0_p2: 'Proje: Gri bir <span class="redacted sealed">████████████</span> değildir. Ne olduğu hâlâ <span class="redacted sealed">██████████</span>; ama kapı açıldığında buraya ilk dokunanlar yolu zaten biliyor olacak.',
        layer0_footer: '— Mimar // HisVera Araştırma Lab',
        layer0_watch_btn: '▶ SIZDIRILMIŞ KAYIT #01’İ OYNAT (HV-00)',
        tapes_shelf_title: 'SIZDIRILMIŞ KAYITLAR',
        tapes_locked: 'KİLİTLİ',
        tapes_play: 'OYNAT',
        tape1_name: 'KAYIT #01 · RADAR',
        tape2_name: 'KAYIT #02 · MONİTÖR',
        tape3_name: 'KAYIT #03 · KASET',
        awakened_badge: '★ 3/3 KAYIP KAYIT ÇÖZÜLDÜ — GERÇEK UYANAN',
        report_btn_badge: 'FREKANS: HV-LAB',
        report_btn_text: '[ 📡 ARŞİV DIŞI BİLDİRİM OLUŞTUR // MİMARA NOT YAZ ]',
        privacy_note: '🔒 Gizlilik Güvencesi: Sayfadaki etkileşimli anı alanı yalnızca geçici tarayıcı belleğinde (RAM) işlenir; sekme kapandığında silinir ve sunucuya gönderilmez. Yalnızca kendi isteğinle gönderdiğin “Mimara Not” iletileri saklanır.',
        copyright_title: 'PROTOKOL BİLDİRİMİ // TELİF VE FİKRİ MÜLKİYET:',
        copyright_body: 'Bu arşiv dosyasında yer alan zihinsel döngü kurgusu, psikolojik deney metinleri, karakter profilleri ve Proje: Gri evreni; 5846 Sayılı Fikir ve Sanat Eserleri Kanunu ile uluslararası Berne Konvansiyonu uyarınca, eserin üretildiği andan itibaren <strong>HisVera Studio (Kurucu: Onur Öztürk)</strong> mülkiyetindedir ve koruma altındadır.',
        close_btn: '[ DOSYAYI ARŞİVE KALDIR ]'
    },
    report: {
        stamp: 'ŞİFRELİ // TRANSMISSION',
        badge: 'FREKANS: HV-LAB // DOĞRUDAN HAT',
        title: 'ARŞİV DIŞI BİLDİRİM PROTOKOLÜ',
        meta: 'HEDEF: HISVERA STUDIO // KURUCU & MİMAR: ONUR ÖZTÜRK',
        notice: 'Bu kanal, Proje: Gri evrenine dair teorilerin, fikirlerin veya geliştiriciye iletmek istediğin notlar için açıktır. Gönderilen iletiler güvenle HisVera Studio’ya ulaşır.',
        label_name: 'DENEK / ÇAĞRI KODU:',
        ph_name: 'Rumuz veya İsim (Opsiyonel)',
        label_email: 'İLETİŞİM FREKANSI (OPSİYONEL):',
        ph_email: 'Sadece yanıt istersen e-posta adresi...',
        label_cat: 'BİLDİRİM KATEGORİSİ:',
        cat_theory: 'Teori & Gözlem',
        cat_idea: 'Fikir & Öneri',
        cat_msg: 'Mimara Mesaj',
        cat_bug: 'Algı Kırılması (Hata)',
        label_msg: 'İLETİ / GÖZLEM RAPORU (*):',
        ph_msg: 'Zaman çizgisine, Proje: Gri dosyasına veya Mimara iletmek istediğin düşüncelerini buraya yaz...',
        privacy_hint_html: 'Gönderdiğin ileti yalnızca inceleme amacıyla saklanır; üçüncü taraflarla paylaşılmaz. <a href="gizlilik-politikasi" target="_blank" rel="noopener" style="color:#38bdf8; text-decoration:underline;">Gizlilik Politikası</a>',
        btn_send: '[ İLETİYİ ŞİFRELE VE GÖNDER ]',
        btn_sending: 'ŞİFRELENİYOR...',
        btn_cancel: '[ İPTAL ET ]',
        err_empty: '« HATA: İleti metni boş bırakılamaz. »',
        err_email: '« HATA: Lütfen geçerli bir e-posta adresi yaz veya boş bırak. »',
        ok_stamp: 'KAYDEDİLDİ // TRANSMITTED',
        ok_title: 'İLETİ PROTOKOLÜ TAMAMLANDI',
        ok_body_fmt: 'Bildirimin <strong>{ticket}</strong> koduyla <strong>HisVera Studio (Onur Öztürk)</strong> arşivine güvenle ulaştırıldı.',
        ok_toast: '« Sinyal alındı. Bildirimin HisVera Studio’ya ulaştırıldı. »',
        btn_new: '[ YENİ BİLDİRİM OLUŞTUR ]',
        btn_close: '[ PENCEREYİ KAPAT ]'
    },
    shield: {
        prefix: '[GÜVENLİK PROTOKOLÜ]',
        context_msg: '« Bu hafıza mühürlenmiştir. Kaynak kodunu değil, kendi döngünü çöz. »',
        devtools_msg: '« Algı ihlali tespit edildi. Mühürlü kodları kurcalayamazsın. »'
    },
    dossierCard: {
        header: 'HISVERA ARAŞTIRMA LAB // PROJE: GRİ',
        stamp: 'GİZLİ // CLASSIFIED',
        subject_fmt: 'DENEK: BİLİNÇ #{id}',
        loop_label: 'ULAŞILAN KATMAN',
        loop_val_fmt: 'DÖNGÜ 0{n}',
        profile_label: 'ALGI PROFİLİ',
        time_label: 'ZAMAN ANOMALİSİ',
        status_label: 'DURUM',
        status_l1: 'UYANAMADI · DÖNGÜDE',
        status_l2: 'ZAMAN KIRILMASI TESPİT EDİLDİ',
        status_l3: 'KATMAN 3 · İZ BIRAKTI',
        tapes_label: 'BULUNAN KAYIP KAYITLAR',
        tapes_val_fmt: '{n} / 3 ÇÖZÜLDÜ',
        awakened_stamp: '★ 3/3 KAYIP KAYIT ÇÖZÜLDÜ // GERÇEK UYANAN',
        quote: '“Hatırladığın her şey gerçek olmayabilir.”',
        cta_top: 'SEN HANGİ DÖNGÜDE KALACAKSIN?',
        cta_url: 'hisvera.com/proje-gri',
        footer: 'PROJE: GRİ · 2028 — 2030 · HISVERA STUDIO'
    },
    footer: {
        stamp: '[ PROJE: GRİ © 2026 HISVERA STUDIO // TÜM HAKLARI SAKLIDIR ]'
    }
};
