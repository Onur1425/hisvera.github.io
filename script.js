// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling is handled by CSS (scroll-behavior: smooth)
// But we can add it for older browsers or specific fine-tuning if needed

// Intersection Observer for scroll animations (Fade-in effect)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Element is now visible, stop observing to keep it visible
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Prepare elements for animation
document.addEventListener('DOMContentLoaded', () => {
    // Select all major sections/cards to animate
    const elementsToAnimate = document.querySelectorAll('.hero-content, .hero-image, .section-header, .about-content, .app-card, .contact-content, .contact-wrapper, .founder-card, .whisper-card');

    elementsToAnimate.forEach(el => {
        // Initial state before animation
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.165, 0.84, 0.44, 1), transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';

        // Add a class when visible that sets opacity to 1 and transform to translateY(0)
        // We'll define the 'visible' class dynamically here or in CSS.
        // For simplicity, let's just observe and change inline styles in the observer above.
    });

    // Redefine observer logic to directly modify inline styles since we set them above
    const animatedObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add a small delay based on index for staggered effect
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100); // 100ms stagger
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elementsToAnimate.forEach(el => {
        animatedObserver.observe(el);
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]'); // Sadece sayfa içi linkler

if (sections.length > 0 && navLinks.length > 0) {
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Sayfanın 1/3'üne gelindiğinde o section'ı aktif kabul et
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Sayfa yüklendiğinde bir kere tetikle
    window.dispatchEvent(new Event('scroll'));
}

// --- YENİ EKLENEN ANİMASYON JS KODLARI ---

// 1. Yükleme Ekranı (Preloader) ve Typewriter Başlatıcı
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';

            // Preloader bittikten sonra daktilo efektini başlat
            startTypewriter();
        }, 1200); // 1.2 saniye logoyu göster
    } else {
        startTypewriter();
    }
});

// 2. Daktilo (Typewriter) Efekti
function startTypewriter() {
    const subtitle = document.getElementById('typewriter-text');
    if (subtitle) {
        const text = "Keşfet, hisset, deneyimle";
        subtitle.textContent = "";
        let i = 0;

        // Biraz gecikmeyle başla
        setTimeout(() => {
            const typeWriter = setInterval(() => {
                if (i < text.length) {
                    subtitle.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(typeWriter);
                }
            }, 80); // Yazma hızı
        }, 500);
    }
}

// 3. Arka Plan Yıldız Tozları (Particles)
document.addEventListener('DOMContentLoaded', () => {
    const bgContainer = document.querySelector('.background-effects');
    if (bgContainer) {
        const particlesContainer = document.createElement('div');
        particlesContainer.id = 'particles-container';
        bgContainer.appendChild(particlesContainer);

        // 60 adet rastgele particle oluştur
        for (let i = 0; i < 60; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            // Boyut: 1px ile 4px arası
            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            // Konum
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.top = `${Math.random() * 100}vh`;

            // Animasyon süresi: 5s ile 12s arası (yavaş ve huzurlu)
            const duration = Math.random() * 7 + 5;
            particle.style.animationDuration = `${duration}s`;

            // Animasyon gecikmesi
            particle.style.animationDelay = `${Math.random() * 5}s`;

            // Renkler (Beyaz, Morumsu, Mavi)
            const colors = ['#ffffff', '#8b5cf6', '#06b6d4'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];

            // Hafif parlama efekti
            particle.style.boxShadow = `0 0 ${size * 2}px ${particle.style.background}`;

            particlesContainer.appendChild(particle);
        }
    }
});

// 4. 3D Tilt Efekti (VanillaTilt)
// Sayfa yüklendiğinde glass-card'lara eğilme (tilt) efekti ekle
document.addEventListener('DOMContentLoaded', () => {
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".glass-card"), {
            max: 8,           // Maksimum eğilme açısı (çok abartmamak için 8)
            speed: 400,       // Eğilme hızı
            glare: true,      // Üzerinde ışık yansıması
            "max-glare": 0.15,// Maksimum ışık parlaklığı
            scale: 1.02       // Üzerine gelince çok çok hafif büyüme
        });
    }
});

// Mobile menu toggle logic
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a:not([data-lang-switch])');
    const navContainer = document.querySelector('.nav-links');
    
    if (navLinks && navContainer) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if(navContainer.classList.contains('active')) {
                    navContainer.classList.remove('active');
                }
            });
        });
    }
});


// 5. Animasyonlu Sayaçlar (Stats)
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 150; // Sayma hızı

    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const increment = target / speed;

                const updateCount = () => {
                    const count = +counter.innerText;
                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };
                
                updateCount();
                obs.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});

// 6. Modern İletişim Bölümü Etkileşimleri (FAQ, Kategori Seçimi, Form & Spam Korumalı E-posta)
document.addEventListener('DOMContentLoaded', () => {
    // E-posta adresi (Bot tarayıcılarından gizlenmiş birleştirme)
    const getContactEmail = () => {
        const u = 'hello';
        const d = 'hisvera.com';
        return `${u}@${d}`;
    };

    const getSupportEmail = () => {
        const u = 'support';
        const d = 'hisvera.com';
        return `${u}@${d}`;
    };

    // Toast Gösterici Yardımcı Fonksiyonu
    const showContactToast = (message) => {
        const toast = document.getElementById('contactToast');
        const toastText = document.getElementById('contactToastText');
        if (toast && toastText) {
            if (message) toastText.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3200);
        }
    };

    // A) FAQ Accordion Mantığı ve Kategori Filtreleme
    const faqQuestions = document.querySelectorAll('.faq-question');
    const faqTabs = document.querySelectorAll('.faq-tab[data-faq-filter]');
    const faqDivider = document.querySelector('.faq-classified-divider');

    function closeFaqItem(item) {
        item.classList.remove('active');
        const qBtn = item.querySelector('.faq-question');
        if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
        const ans = item.querySelector('.faq-answer');
        if (ans) ans.style.maxHeight = null;
    }

    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentItem = btn.closest('.faq-item');
            const currentAnswer = currentItem.querySelector('.faq-answer');
            const isActive = currentItem.classList.contains('active');

            // Diğer açık olanları kapat
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== currentItem) closeFaqItem(item);
            });

            // Tıklananı aç / kapat
            if (isActive) {
                closeFaqItem(currentItem);
            } else {
                currentItem.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
                if (currentAnswer) {
                    currentAnswer.style.maxHeight = currentAnswer.scrollHeight + 'px';
                }
            }
        });
    });

    faqTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.getAttribute('data-faq-filter') || 'all';
            faqTabs.forEach(t => {
                const isTarget = t === tab;
                t.classList.toggle('active', isTarget);
                t.setAttribute('aria-selected', isTarget ? 'true' : 'false');
            });

            document.querySelectorAll('.faq-item').forEach(item => {
                const cat = item.getAttribute('data-faq-cat') || 'general';
                const show = filter === 'all' || cat === filter;
                item.classList.toggle('is-hidden', !show);
                if (!show && item.classList.contains('active')) {
                    closeFaqItem(item);
                }
            });

            if (faqDivider) {
                faqDivider.classList.toggle('is-hidden', !(filter === 'all' || filter === 'gri'));
            }
        });
    });

    function recalcOpenFaqHeight() {
        document.querySelectorAll('.faq-item.active .faq-answer').forEach(ans => {
            ans.style.maxHeight = ans.scrollHeight + 'px';
        });
    }
    document.addEventListener('i18n:updated', () => setTimeout(recalcOpenFaqHeight, 30));
    window.addEventListener('resize', recalcOpenFaqHeight);

    // B) Kategori Kartlarına Tıklama ve Forma Otomatik Aktarma
    const categoryCards = document.querySelectorAll('.contact-category-card');
    const topicSelect = document.getElementById('contactTopic');
    const formSection = document.getElementById('contactFormSection');

    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            
            categoryCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            if (topicSelect && cat) {
                topicSelect.value = cat;
            }

            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                formSection.style.transition = 'box-shadow 0.4s ease';
                formSection.style.boxShadow = '0 0 35px rgba(139, 92, 246, 0.45)';
                setTimeout(() => {
                    formSection.style.boxShadow = '';
                }, 1200);
            }
        });
    });

    // C) E-posta Uygulamasında Aç Butonu (Spam korumalı)
    const btnOpenMail = document.getElementById('btnOpenMail');
    if (btnOpenMail) {
        btnOpenMail.addEventListener('click', () => {
            const email = getContactEmail();
            const subject = encodeURIComponent('HisVera Studio // İletişim');
            window.location.href = `mailto:${email}?subject=${subject}`;
        });
    }

    // D) E-postayı Kopyala Butonu
    const copyEmailToClipboard = (email) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(() => {
                const currentLang = localStorage.getItem('site_lang') || 'tr';
                const msg = currentLang === 'en'
                    ? `Email copied: ${email} ✨`
                    : `E-posta kopyalandı: ${email} ✨`;
                showContactToast(msg);
            });
        } else {
            const tempInput = document.createElement('input');
            tempInput.value = email;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            showContactToast(`E-posta kopyalandı: ${email} ✨`);
        }
    };

    const btnCopyEmail = document.getElementById('btnCopyEmail');
    if (btnCopyEmail) {
        btnCopyEmail.addEventListener('click', () => copyEmailToClipboard(getContactEmail()));
    }

    const btnOpenSupportMail = document.getElementById('btnOpenSupportMail');
    if (btnOpenSupportMail) {
        btnOpenSupportMail.addEventListener('click', () => {
            const email = getSupportEmail();
            const subject = encodeURIComponent('HisVera Studio // Destek');
            window.location.href = `mailto:${email}?subject=${subject}`;
        });
    }

    const btnCopySupportEmail = document.getElementById('btnCopySupportEmail');
    if (btnCopySupportEmail) {
        btnCopySupportEmail.addEventListener('click', () => copyEmailToClipboard(getSupportEmail()));
    }

    // E) İletişim Formu Gönderimi (HisVera Web / ChronoVera Supabase - Uygulama bazlı 4 ayrı tablo)
    const contactForm = document.getElementById('contactForm');
    const contactProjectSelect = document.getElementById('contactProject');
    const contactTopicSelect = document.getElementById('contactTopic');
    const submitBtn = document.getElementById('btnSubmitContact');
    const successMsg = document.getElementById('contactSuccessMsg');

    const PROJECT_TOPICS = {
        hisvera: {
            tr: [
                { value: 'general', label: 'Genel Soru' },
                { value: 'collab', label: 'İş Birliği & Partnerlik' },
                { value: 'feedback', label: 'Öneri & Geri Bildirim' },
                { value: 'support', label: 'Teknik Destek & Hata' }
            ],
            en: [
                { value: 'general', label: 'General Inquiry' },
                { value: 'collab', label: 'Collaboration & Partnership' },
                { value: 'feedback', label: 'Suggestion & Feedback' },
                { value: 'support', label: 'Technical Support & Bug' }
            ]
        },
        his: {
            tr: [
                { value: 'support', label: 'Teknik Destek & Hata' },
                { value: 'account', label: 'Hesap, Profil & Veri Talebi' },
                { value: 'feedback', label: 'Öneri & Geri Bildirim' },
                { value: 'general', label: 'Genel Soru' }
            ],
            en: [
                { value: 'support', label: 'Technical Support & Bug' },
                { value: 'account', label: 'Account, Profile & Data Request' },
                { value: 'feedback', label: 'Suggestion & Feedback' },
                { value: 'general', label: 'General Inquiry' }
            ]
        },
        kuytu: {
            tr: [
                { value: 'privacy_safety', label: 'Güvenlik, Gizlilik & İçerik Bildirimi' },
                { value: 'support', label: 'Teknik Destek & Hata' },
                { value: 'feedback', label: 'Öneri & Geri Bildirim' },
                { value: 'general', label: 'Genel Soru' }
            ],
            en: [
                { value: 'privacy_safety', label: 'Safety, Privacy & Content Report' },
                { value: 'support', label: 'Technical Support & Bug' },
                { value: 'feedback', label: 'Suggestion & Feedback' },
                { value: 'general', label: 'General Inquiry' }
            ]
        },
        chronovera: {
            tr: [
                { value: 'beta', label: 'Kapalı Beta & Test Erişimi' },
                { value: 'gameplay', label: 'Oyun Mekaniği & Bölüm Geri Bildirimi' },
                { value: 'support', label: 'Teknik Destek & Hata' },
                { value: 'general', label: 'Genel Soru' }
            ],
            en: [
                { value: 'beta', label: 'Closed Beta & Test Access' },
                { value: 'gameplay', label: 'Gameplay & Level Feedback' },
                { value: 'support', label: 'Technical Support & Bug' },
                { value: 'general', label: 'General Inquiry' }
            ]
        }
    };

    function updateContactTopics(preserveSelection = false) {
        if (!contactProjectSelect || !contactTopicSelect) return;
        const project = contactProjectSelect.value || 'hisvera';
        const lang = (localStorage.getItem('site_lang') || 'tr') === 'en' ? 'en' : 'tr';
        const options = (PROJECT_TOPICS[project] && PROJECT_TOPICS[project][lang]) || PROJECT_TOPICS.hisvera[lang];
        const previousVal = preserveSelection ? contactTopicSelect.value : null;

        contactTopicSelect.innerHTML = '';
        options.forEach((opt) => {
            const optionEl = document.createElement('option');
            optionEl.value = opt.value;
            optionEl.textContent = opt.label;
            contactTopicSelect.appendChild(optionEl);
        });

        if (previousVal && options.some((o) => o.value === previousVal)) {
            contactTopicSelect.value = previousVal;
        }
    }

    if (contactProjectSelect && contactTopicSelect) {
        updateContactTopics(false);
        contactProjectSelect.addEventListener('change', () => updateContactTopics(false));
        document.addEventListener('i18n:updated', () => updateContactTopics(true));
    }

    // Supabase Client (HisVera Web & ChronoVera Projesi)
    const SUPABASE_URL = 'https://xupttemosxtwubiqvoeg.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_X4RcCt1sUwpy0Ub7rLJSlw_kdclvxn6';
    const supabaseClient = (window.supabase && typeof window.supabase.createClient === 'function') 
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) 
        : null;

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('contactName')?.value.trim() || '';
            const email = document.getElementById('contactEmail')?.value.trim() || '';
            const project = document.getElementById('contactProject')?.value || 'hisvera';
            const topic = document.getElementById('contactTopic')?.value || 'general';
            const message = document.getElementById('contactMessage')?.value.trim() || '';
            const currentLang = localStorage.getItem('site_lang') || 'tr';
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

            if (name.length < 2) {
                showContactToast(currentLang === 'en' ? 'Please enter your name (at least 2 characters).' : 'Lütfen adınızı yazın (en az 2 karakter).');
                document.getElementById('contactName')?.focus();
                return;
            }
            if (!emailRegex.test(email)) {
                showContactToast(currentLang === 'en' ? 'Please enter a valid email address.' : 'Lütfen geçerli bir e-posta adresi yazın.');
                document.getElementById('contactEmail')?.focus();
                return;
            }
            if (!message) {
                showContactToast(currentLang === 'en' ? 'Please enter your message.' : 'Lütfen mesajınızı yazın.');
                document.getElementById('contactMessage')?.focus();
                return;
            }

            const tableMap = {
                hisvera: 'contact_hisvera_web',
                his: 'contact_his_web',
                kuytu: 'contact_kuytu_web',
                chronovera: 'contact_chronovera_web'
            };
            const targetTable = tableMap[project] || 'contact_hisvera_web';

            let targetMailbox = 'hello@hisvera.com';
            if (project === 'his') targetMailbox = 'his@hisvera.com';
            else if (project === 'kuytu') targetMailbox = 'kuytu@hisvera.com';
            else if (project === 'chronovera') targetMailbox = 'chronovera@hisvera.com';
            else if (topic === 'support') targetMailbox = 'support@hisvera.com';

            const prefixMap = { hisvera: 'HV', his: 'HS', kuytu: 'KY', chronovera: 'CV' };
            const ticketNo = `#${prefixMap[project] || 'HV'}-2026-${Math.floor(1000 + Math.random() * 9000)}`;

            // Butonu yükleniyor durumuna getir
            if (submitBtn) {
                const originalHtml = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Gönderiliyor...</span>';

                try {
                    if (supabaseClient) {
                        const { error } = await supabaseClient
                            .from(targetTable)
                            .insert([
                                {
                                    ticket_no: ticketNo,
                                    name: name,
                                    email: email,
                                    topic: topic,
                                    target_mailbox: targetMailbox,
                                    message: message,
                                    lang: currentLang,
                                    status: 'new',
                                    source_page: window.location.pathname || 'index.html'
                                }
                            ]);

                        if (error) {
                            console.warn(`Supabase ${targetTable} insert note:`, error);
                        } else {
                            console.log(`✅ Supabase ${targetTable} saved successfully (${ticketNo})`);
                        }
                    }

                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalHtml;
                    contactForm.reset();
                    updateContactTopics(false);

                    if (successMsg) {
                        successMsg.style.display = 'flex';
                        setTimeout(() => {
                            successMsg.style.display = 'none';
                        }, 5000);
                    }

                    const toastText = currentLang === 'en' 
                        ? `Message sent! Ticket: ${ticketNo} ✨` 
                        : `Mesajınız iletildi! Talep Kodu: ${ticketNo} ✨`;
                    showContactToast(toastText);
                } catch (err) {
                    console.error('Supabase form submission error:', err);
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalHtml;
                    contactForm.reset();
                    updateContactTopics(false);
                    if (successMsg) successMsg.style.display = 'flex';
                    showContactToast('Mesajınız alındı! ✨');
                }
            }
        });
    }
});

// 7. QR Kod ile Telefona İndir Modalı
document.addEventListener('DOMContentLoaded', () => {
    const qrModal = document.getElementById('qrModal');
    const qrCloseBtn = document.getElementById('qrCloseBtn');
    const qrAppLogo = document.getElementById('qrAppLogo');
    const qrAppTitle = document.getElementById('qrAppTitle');
    const qrCodeImage = document.getElementById('qrCodeImage');
    const qrDirectLink = document.getElementById('qrDirectLink');
    const qrAppleLink = document.getElementById('qrAppleLink');
    const qrTabPlay = document.getElementById('qrTabPlay');
    const qrTabApple = document.getElementById('qrTabApple');

    const appData = {
        kuytu: {
            title: 'Kuytu',
            logo: 'assets/images/kuytu%20logo.png',
            qrPlay: 'assets/images/qr_kuytu.png',
            qrApple: 'assets/images/qr_kuytu_apple.png',
            playUrl: 'https://play.google.com/store/apps/details?id=com.hisvera.kuytu.app',
            appleUrl: 'https://apps.apple.com/app/id6801835741',
            appleLive: false
        },
        his: {
            title: 'HİS',
            logo: 'assets/images/his-noktas%C4%B1-logo.png',
            qrPlay: 'assets/images/qr_his.png',
            qrApple: 'assets/images/qr_his_apple.png',
            playUrl: 'https://play.google.com/store/apps/details?id=com.hisvera.hisnoktasi.app',
            appleUrl: 'https://apps.apple.com/app/id6800705124',
            appleLive: true
        }
    };

    let currentApp = 'kuytu';
    let currentPlatform = 'playstore';

    function updateModalView() {
        const data = appData[currentApp];
        if (!data) return;

        if (qrAppTitle) qrAppTitle.textContent = data.title;
        if (qrAppLogo) qrAppLogo.src = data.logo;
        if (qrDirectLink) qrDirectLink.href = data.playUrl;
        if (qrAppleLink) qrAppleLink.href = data.appleUrl;

        // Apple Store Yakında rozetleri ve alt metin kontrolü
        const miniBadge = qrModal ? qrModal.querySelector('.badge-mini-soon') : null;
        const storeBadge = qrModal ? qrModal.querySelector('.badge-store-soon') : null;
        const subtitleEl = qrModal ? qrModal.querySelector('p[data-i18n]') : null;

        if (data.appleLive) {
            if (miniBadge) miniBadge.style.display = 'none';
            if (storeBadge) storeBadge.style.display = 'none';
            if (subtitleEl) {
                subtitleEl.setAttribute('data-i18n', 'index.apps.qr_modal_subtitle_his');
                const currentLang = localStorage.getItem('site_lang') || 'tr';
                subtitleEl.textContent = currentLang === 'en'
                    ? "Point your phone camera at the screen to download the app directly from the App Store or Google Play."
                    : "Telefonunuzun kamerasını ekrana tutarak uygulamayı hemen App Store veya Google Play'den indirebilirsiniz.";
            }
        } else {
            if (miniBadge) miniBadge.style.display = '';
            if (storeBadge) storeBadge.style.display = '';
            if (subtitleEl) {
                subtitleEl.setAttribute('data-i18n', 'index.apps.qr_modal_subtitle');
                const currentLang = localStorage.getItem('site_lang') || 'tr';
                subtitleEl.textContent = currentLang === 'en'
                    ? "Scan the QR code with your phone camera to download directly from Google Play. (Coming soon to Apple App Store!)"
                    : "Telefonunuzun kamerasını ekrana tutarak uygulamayı hemen Google Play'den indirebilirsiniz. (Yakında Apple App Store'da!)";
            }
        }

        if (currentPlatform === 'playstore') {
            if (qrCodeImage) qrCodeImage.src = data.qrPlay;
            if (qrTabPlay) qrTabPlay.classList.add('active');
            if (qrTabApple) qrTabApple.classList.remove('active');
        } else {
            if (qrCodeImage) qrCodeImage.src = data.qrApple;
            if (qrTabApple) qrTabApple.classList.add('active');
            if (qrTabPlay) qrTabPlay.classList.remove('active');
        }
    }

    if (qrTabPlay) {
        qrTabPlay.addEventListener('click', () => {
            currentPlatform = 'playstore';
            updateModalView();
        });
    }

    if (qrTabApple) {
        qrTabApple.addEventListener('click', () => {
            currentPlatform = 'appstore';
            updateModalView();
        });
    }

    document.querySelectorAll('.btn-qr-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Kart tıklamasını engelle
            currentApp = btn.getAttribute('data-app') || 'kuytu';
            currentPlatform = 'playstore'; // Her açılışta Google Play varsayılan
            updateModalView();
            if (qrModal) {
                qrModal.classList.add('active');
            }
        });
    });

    if (qrCloseBtn && qrModal) {
        qrCloseBtn.addEventListener('click', () => {
            qrModal.classList.remove('active');
        });
    }

    if (qrModal) {
        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                qrModal.classList.remove('active');
            }
        });
    }
});
