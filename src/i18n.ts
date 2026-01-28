import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation Resources
const resources = {
  en: {
    translation: {
      header: {
        title: "Khanqah Abu Al-Ata",
        subtitle: "Center for Spiritual Healing",
        services: "Services",
        about: "About",
        articles: "Articles",
        contact: "Contact",
        donate: "Donate / Gift"
      },
      hero: {
        bismillah: "In the name of Allah, the Most Gracious, the Most Merciful",
        mainTitle: "Spiritual Healing",
        subTitle: "In the light of Quran & Sunnah",
        categories: {
          zaicha: "Horoscope",
          istikhara: "Istikhara",
          domestic: "Domestic Issues",
          business: "Business Blockage"
        },
        description: "Solution to all kinds of spiritual problems, Black Magic, Evil Eye, and Jinn treatment with 100% privacy and trust.",
        whatsapp: "Contact on WhatsApp",
        call: "03421418986",
        trustBadge: "Khanqah Abu Al-Ata",
        trust: {
            title: "According to Islamic Principles",
            subtitle: "Halal • Noorani Knowledge • Ethical"
        }
      },
      servicesSection: {
        tag: "Our Services",
        title: "Spiritual Healing & Guidance",
        description: "Solution to all your problems in the light of Quran & Sunnah. We only treat through Shariah-compliant and Noorani knowledge.",
        items: {
            zaicha: { title: "Horoscope (Zaicha)", desc: "Know about your future and personality in the light of stars." },
            istikhara: { title: "Istikhara", desc: "Seek guidance from Allah for important decisions." },
            spiritual: { title: "Spiritual Problems", desc: "Shariah treatment for Black Magic, Evil Eye, and other spiritual ailments." },
            marriage: { title: "Marriage & Family", desc: "Solution for domestic disputes, relationship blockages, and love problems." }
        }
      },
      aboutSection: {
        tag: "About Us",
        title: "The Sacred Journey of Spiritual Peace",
        p1: "Khanqah Abu Al-Ata is a spiritual center where hearts find peace and souls find freshness. Our mission is to serve suffering humanity in the light of Quran and Sunnah.",
        p2: "We provide spiritual treatment keeping in mind ancient Sufi traditions and modern requirements. Here every individual is listened to with dignity, respect, and complete privacy.",
        features: {
            quran: "Treatment based on Quran & Sunnah",
            sufi: "Continuation of Sufi Tradition",
            people: "Thousands of Satisfied People",
            halal: "100% Halal and Ethical"
        },
        cta: "Learn More",
        overlay: {
            title: "Peace of Heart",
            subtitle: "Verily, in the remembrance of Allah do hearts find rest"
        }
      },
      articlesSection: {
        tag: "Writings",
        title: "Latest Articles",
        viewAll: "View All Articles",
        readMore: "Read More",
        items: [
            { title: "Spiritual Peace and Remembrance of Allah", excerpt: "The best way to achieve mental peace in this turbulent era is the remembrance of Allah...", category: "Sufism" },
            { title: "Importance and Method of Istikhara", excerpt: "Istikhara is the name of consulting Allah. How to perform Istikhara according to Sunnah?...", category: "Issues" },
            { title: "Virtues and Blessings of Charity", excerpt: "Charity wards off calamities and causes increase in sustenance. In the light of Quran & Hadith...", category: "Virtues" }
        ]
      },
      contact: {
        title: "Contact Us",
        subtitle: "Contact us for spiritual guidance and solutions.",
        form: {
          name: "Name",
          problemType: "Problem Type",
          dob: "Date of Birth",
          message: "Message",
          send: "Send Message",
          placeholderName: "Enter your name",
          placeholderMessage: "Describe your problem...",
          select: "Select"
        },
        info: {
          address: "Khanqah Abu Al-Ata, Bahria Town Karachi",
          call: "Call Us",
          whatsapp: "WhatsApp",
          email: "info@roohani-light.com"
        }
      },
      problemTypes: {
        zaicha: "Horoscope / Zaicha",
        istikhara: "Istikhara",
        marriage: "Marriage Proposals",
        family: "Domestic Disputes",
        business: "Business Blockage",
        health: "Physical/Spiritual Health",
        blackmagic: "Black Magic / Evil Eye",
        other: "Other Issue"
      },
      footer: {
        brand: {
          title: "Khanqah Abu Al-Ata",
          subtitle: "Center for Spiritual Healing"
        },
        about: "Our mission is to serve suffering humanity in the light of Quran and Sunnah. We are always striving for the solution of spiritual problems and religious guidance.",
        quickLinks: "Quick Links",
        contactDetails: "Contact Details",
        address: "Khanqah Abu Al-Ata, Bahria Town Karachi",
        rights: "© 2024 Khanqah Abu Al-Ata - All Rights Reserved"
      }
    }
  },
  ur: {
    translation: {
      header: {
        title: "خانقاہ ابو العطا",
        subtitle: "مرکز مطب روحانی",
        services: "خدمات",
        about: "تعارف",
        articles: "مضامین",
        contact: "رابطہ",
        donate: "عطیات"
      },
      hero: {
        bismillah: "بسم اللہ الرحمن الرحیم",
        mainTitle: "روحانی علاج",
        subTitle: "قرآن و سنت کی روشنی میں",
        categories: {
          zaicha: "زائچہ",
          istikhara: "استخارہ",
          domestic: "گھریلو مسائل",
          business: "کاروباری بندش"
        },
        description: "ہر قسم کے روحانی مسائل، کالا جادو، نظر بد اور جنات کا علاج 100٪ رازداری اور اعتماد کے ساتھ۔",
        whatsapp: "واٹس ایپ پر رابطہ کریں",
        call: "03421418986",
        trustBadge: "خانقاہ ابو العطا",
        trust: {
            title: "اسلامی اصولوں کے مطابق",
            subtitle: "حلال • نورانی علم • باعمل"
        }
      },
      servicesSection: {
        tag: "ہماری خدمات",
        title: "روحانی علاج اور رہنمائی",
        description: "آپ کے تمام مسائل کا حل قرآن و سنت کی روشنی میں۔ ہم صرف شرعی اور نورانی علم کے ذریعے علاج کرتے ہیں۔",
        items: {
            zaicha: { title: "زائچہ (ستاروں کا علم)", desc: "ستاروں کی روشنی میں اپنے مستقبل اور شخصیت کے بارے میں جانیں۔" },
            istikhara: { title: "استخارہ", desc: "اہم فیصلوں کے لیے اللہ تعالیٰ سے رہنمائی حاصل کریں۔" },
            spiritual: { title: "روحانی مسائل", desc: "کالا جادو، نظر بد اور دیگر روحانی امراض کا شرعی علاج۔" },
            marriage: { title: "شادی اور خاندانی مسائل", desc: "گھریلو جھگڑے، رشتوں کی بندش اور محبت کے مسائل کا حل۔" }
        }
      },
      aboutSection: {
        tag: "ہمارا تعارف",
        title: "روحانی سکون کا مقدس سفر",
        p1: "خانقاہ ابو العطا ایک ایسا روحانی مرکز ہے جہاں دلوں کو سکون اور روحوں کو تازگی ملتی ہے۔ ہمارا مقصد قرآن و سنت کی روشنی میں دکھی انسانیت کی خدمت کرنا ہے۔",
        p2: "ہم قدیم صوفیانہ روایات اور جدید تقاضوں کو مدنظر رکھتے ہوئے روحانی علاج فراہم کرتے ہیں۔ یہاں ہر فرد کو عزت، احترام اور مکمل رازداری کے ساتھ سنا جاتا ہے۔",
        features: {
            quran: "قرآن و سنت پر مبنی علاج",
            sufi: "صوفیانہ روایات کا تسلسل",
            people: "ہزاروں مطمئن افراد",
            halal: "100٪ حلال اور اخلاقی"
        },
        cta: "مزید جانیں",
        overlay: {
            title: "قلب کا سکون",
            subtitle: "بے شک اللہ کے ذکر سے ہی دلوں کو سکون ملتا ہے"
        }
      },
      articlesSection: {
        tag: "تحریریں",
        title: "تازہ ترین مضامین",
        viewAll: "تمام مضامین دیکھیں",
        readMore: "مزید پڑھیں",
        items: [
            { title: "روحانی سکون اور ذکر الٰہی", excerpt: "اس پرفتن دور میں ذہنی سکون حاصل کرنے کا بہترین طریقہ اللہ کا ذکر ہے...", category: "تصوف" },
            { title: "استخارہ کی اہمیت اور طریقہ", excerpt: "استخارہ اللہ سے مشورہ کرنے کا نام ہے۔ سنت کے مطابق استخارہ کیسے کریں؟...", category: "مسائل" },
            { title: "صدقہ کے فضائل و برکات", excerpt: "صدقہ بلاؤں کو ٹالتا ہے اور رزق میں اضافے کا باعث ہے۔ قرآن و حدیث کی روشنی میں...", category: "فضائل" }
        ]
      },
      contact: {
        title: "ہم سے رابطہ کریں",
        subtitle: "روحانی رہنمائی اور مسائل کے حل کے لیے رابطہ کریں۔",
        form: {
          name: "نام",
          problemType: "مسئلے کی نوعیت",
          dob: "تاریخ پیدائش",
          message: "پیغام",
          send: "پیغام بھیجیں",
          placeholderName: "اپنا نام لکھیں",
          placeholderMessage: "اپنا مسئلہ بیان کریں...",
          select: "منتخب کریں"
        },
        info: {
          address: "مرکز خانقاہ ابو العطا، بحریہ ٹاؤن کراچی",
          call: "کال کریں",
          whatsapp: "واٹس ایپ",
          email: "info@roohani-light.com"
        }
      },
      problemTypes: {
        zaicha: "زائچہ / سٹار",
        istikhara: "استخارہ",
        marriage: "پسند کی شادی / رشتہ",
        family: "گھریلو جھگڑے",
        business: "کاروباری بندش",
        health: "جسمانی / روحانی صحت",
        blackmagic: "کالا جادو / نظر بد",
        other: "دیگر مسئلہ"
      },
      footer: {
        brand: {
          title: "خانقاہ ابو العطا",
          subtitle: "مرکز مطب روحانی و علاج"
        },
        about: "ہمارا مقصد قرآن و سنت کی روشنی میں دکھی انسانیت کی خدمت کرنا ہے۔ روحانی مسائل کا حل اور دینی رہنمائی کے لیے ہم ہمہ وقت کوشاں ہیں۔",
        quickLinks: "فوری روابط",
        contactDetails: "رابطہ کی تفصیلات",
        address: "مرکز خانقاہ ابو العطا، بحریہ ٹاؤن کراچی",
        rights: "© 2024 خانقاہ ابو العطا - جملہ حقوق محفوظ ہیں"
      }
    }
  },
  es: {
    translation: {
      header: { title: "Khanqah Abu Al-Ata", subtitle: "Centro de Curación Espiritual", services: "Servicios", about: "Sobre", articles: "Artículos", contact: "Contacto", donate: "Donar" },
      hero: {
        bismillah: "En el nombre de Allah, el Más Clemente, el Más Misericordioso",
        mainTitle: "Curación Espiritual",
        subTitle: "A la luz del Corán y la Sunnah",
        categories: { zaicha: "Horóscopo", istikhara: "Istikhara", domestic: "Problemas Domésticos", business: "Bloqueo de Negocios" },
        description: "Solución a todo tipo de problemas espirituales, Magia Negra, Mal de Ojo y tratamiento de Jinn con 100% de privacidad y confianza.",
        whatsapp: "Contactar por WhatsApp",
        trust: { title: "Según Principios Islámicos", subtitle: "Halal • Conocimiento Noorani • Ético" }
      },
      servicesSection: {
        tag: "Nuestros Servicios", title: "Curación y Guía Espiritual", description: "Solución a todos sus problemas a la luz del Corán y la Sunnah.",
        items: {
            zaicha: { title: "Horóscopo (Zaicha)", desc: "Conozca su futuro y personalidad." },
            istikhara: { title: "Istikhara", desc: "Busque la guía de Allah." },
            spiritual: { title: "Problemas Espirituales", desc: "Tratamiento para Magia Negra y Mal de Ojo." },
            marriage: { title: "Matrimonio y Familia", desc: "Solución para disputas domésticas." }
        }
      },
      aboutSection: {
        tag: "Sobre Nosotros", title: "El Sagrado Viaje de Paz Espiritual",
        p1: "Khanqah Abu Al-Ata es un centro espiritual donde los corazones encuentran paz.",
        p2: "Ofrecemos tratamiento espiritual teniendo en cuenta las antiguas tradiciones sufíes.",
        features: { quran: "Basado en el Corán", sufi: "Tradición Sufí", people: "Personas satisfechas", halal: "100% Halal" },
        cta: "Aprender Más", overlay: { title: "Paz del Corazón", subtitle: "En el recuerdo de Allah los corazones encuentran descanso" }
      },
      articlesSection: {
        tag: "Escritos", title: "Últimos Artículos", viewAll: "Ver Todo", readMore: "Leer Más",
        items: [
            { title: "Paz Espiritual", excerpt: "La mejor manera de lograr paz mental es el recuerdo de Allah...", category: "Sufismo" },
            { title: "Método de Istikhara", excerpt: "Istikhara es consultar a Allah...", category: "Problemas" },
            { title: "Bendiciones de la Caridad", excerpt: "La caridad aleja las calamidades...", category: "Virtudes" }
        ]
      },
      contact: {
        title: "Contáctenos", subtitle: "Contáctenos para guía espiritual.",
        form: { name: "Nombre", problemType: "Tipo de Problema", dob: "Fecha de Nacimiento", message: "Mensaje", send: "Enviar", placeholderName: "Su nombre", placeholderMessage: "Describa su problema", select: "Seleccionar" },
        info: { address: "Khanqah Abu Al-Ata, Bahria Town Karachi", call: "Llamar", whatsapp: "WhatsApp", email: "Correo" }
      },
      problemTypes: { zaicha: "Horóscopo", istikhara: "Istikhara", marriage: "Matrimonio", family: "Familia", business: "Negocios", health: "Salud", blackmagic: "Magia Negra", other: "Otro" },
      footer: {
        brand: { title: "Khanqah Abu Al-Ata", subtitle: "Centro de Curación Espiritual" },
        about: "Nuestra misión es servir a la humanidad sufriente a la luz del Corán y la Sunnah.",
        quickLinks: "Enlaces Rápidos", contactDetails: "Detalles de Contacto", address: "Khanqah Abu Al-Ata, Bahria Town Karachi", rights: "© 2024 Khanqah Abu Al-Ata - Todos los derechos reservados"
      }
    }
  },
  ar: {
    translation: {
      header: { title: "خانقاه ابو العطا", subtitle: "مركز الشفاء الروحي", services: "خدمات", about: "حول", articles: "مقالات", contact: "اتصال", donate: "تبرع" },
      hero: {
        bismillah: "بسم الله الرحمن الرحيم",
        mainTitle: "الشفاء الروحي",
        subTitle: "في ضوء القرآن والسنة",
        categories: { zaicha: "الزائجة", istikhara: "الاستخارة", domestic: "المشاكل العائلية", business: "تعطيل الأعمال" },
        description: "حل لجميع أنواع المشاكل الروحية، السحر الأسود، الحسد، وعلاج الجن بخصوصية وثقة 100٪.",
        whatsapp: "تواصل عبر واتساب",
        trust: { title: "وفقاً للمبادئ الإسلامية", subtitle: "حلال • علم نوراني • أخلاقي" }
      },
      servicesSection: {
        tag: "خدماتنا", title: "الشفاء الروحي والتوجيه", description: "حل لجميع مشاكلك في ضوء القرآن والسنة.",
        items: {
            zaicha: { title: "الزائجة (الأبراج)", desc: "اعرف عن مستقبلك وشخصيتك." },
            istikhara: { title: "الاستخارة", desc: "اطلب التوجيه من الله." },
            spiritual: { title: "المشاكل الروحية", desc: "علاج شرعي للسحر والحسد." },
            marriage: { title: "الزواج والأسرة", desc: "حل للمنازعات العائلية." }
        }
      },
      aboutSection: {
        tag: "من نحن", title: "رحلة السلام الروحي المقدسة",
        p1: "خانقاه ابو العطا هو مركز روحي حيث تجد القلوب السلام.",
        p2: "نقدم العلاج الروحي مع مراعاة التقاليد الصوفية القديمة.",
        features: { quran: "علاج بالقرآن والسنة", sufi: "التقاليد الصوفية", people: "آلاف المستفيدين", halal: "100٪ حلال" },
        cta: "اعرف المزيد", overlay: { title: "طمأنينة القلب", subtitle: "ألا بذكر الله تطمئن القلوب" }
      },
      articlesSection: {
        tag: "كتابات", title: "أحدث المقالات", viewAll: "عرض الكل", readMore: "اقرأ المزيد",
        items: [
            { title: "السلام الروحي وذكر الله", excerpt: "أفضل طريقة لتحقيق السلام النفسي هي ذكر الله...", category: "تصوف" },
            { title: "أهمية وطريقة الاستخارة", excerpt: "الاستخارة هي طلب الخيرة من الله...", category: "مسائل" },
            { title: "فضائل الصدقة", excerpt: "الصدقة تدفع البلاء وتزيد في الرزق...", category: "فضائل" }
        ]
      },
      contact: {
        title: "اتصل بنا", subtitle: "اتصل بنا للتوجيه الروحي.",
        form: { name: "الاسم", problemType: "نوع المشكلة", dob: "تاريخ الميلاد", message: "الرسالة", send: "إرسال", placeholderName: "أدخل اسمك", placeholderMessage: "اشرح مشكلتك", select: "اختر" },
        info: { address: "خانقاه ابو العطا، بحرية تاون كراتشي", call: "اتصل بنا", whatsapp: "واتساب", email: "بريد إلكتروني" }
      },
      problemTypes: { zaicha: "الزائجة", istikhara: "الاستخارة", marriage: "الزواج", family: "العائلة", business: "الأعمال", health: "الصحة", blackmagic: "السحر الأسود", other: "آخر" },
      footer: {
        brand: { title: "خانقاه ابو العطا", subtitle: "مركز الشفاء الروحي" },
        about: "مهمتنا هي خدمة الإنسانية المعذبة في ضوء القرآن والسنة.",
        quickLinks: "روابط سريعة", contactDetails: "تفاصيل الاتصال", address: "خانقاه ابو العطا، بحرية تاون كراتشي", rights: "© 2024 خانقاه ابو العطا - جميع الحقوق محفوظة"
      }
    }
  },
  fr: {
    translation: {
      header: { title: "Khanqah Abu Al-Ata", subtitle: "Centre de Guérison Spirituelle", services: "Services", about: "À propos", articles: "Articles", contact: "Contact", donate: "Donner" },
      hero: {
        bismillah: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux",
        mainTitle: "Guérison Spirituelle",
        subTitle: "À la lumière du Coran et de la Sunna",
        categories: { zaicha: "Horoscope", istikhara: "Istikhara", domestic: "Problèmes Domestiques", business: "Blocage des Affaires" },
        description: "Solution à tous types de problèmes spirituels, Magie Noire, Mauvais Œil et traitement des Djinns avec 100% de confidentialité.",
        whatsapp: "Contacter sur WhatsApp",
        trust: { title: "Selon les Principes Islamiques", subtitle: "Halal • Savoir Noorani • Éthique" }
      },
      servicesSection: {
        tag: "Nos Services", title: "Guérison et Guidance Spirituelle", description: "Solution à tous vos problèmes à la lumière du Coran et de la Sunna.",
        items: {
            zaicha: { title: "Horoscope (Zaicha)", desc: "Connaissez votre avenir et votre personnalité." },
            istikhara: { title: "Istikhara", desc: "Cherchez la guidance d'Allah." },
            spiritual: { title: "Problèmes Spirituels", desc: "Traitement pour la Magie Noire et le Mauvais Œil." },
            marriage: { title: "Mariage et Famille", desc: "Solution aux disputes domestiques." }
        }
      },
      aboutSection: {
        tag: "À propos de nous", title: "Le Voyage Sacré de la Paix Spirituelle",
        p1: "Khanqah Abu Al-Ata est un centre spirituel où les cœurs trouvent la paix.",
        p2: "Nous offrons un traitement spirituel en gardant à l'esprit les anciennes traditions soufies.",
        features: { quran: "Basé sur le Coran", sufi: "Tradition Soufie", people: "Personnes Satisfaites", halal: "100% Halal" },
        cta: "En Savoir Plus", overlay: { title: "Paix du Cœur", subtitle: "Certes, c'est par l'évocation d'Allah que les cœurs se tranquillisent" }
      },
      articlesSection: {
        tag: "Écrits", title: "Derniers Articles", viewAll: "Voir Tout", readMore: "Lire Plus",
        items: [
            { title: "Paix Spirituelle", excerpt: "La meilleure façon d'atteindre la paix mentale est le rappel d'Allah...", category: "Soufisme" },
            { title: "Méthode de l'Istikhara", excerpt: "L'Istikhara est la consultation d'Allah...", category: "Problèmes" },
            { title: "Bénédictions de la Charité", excerpt: "La charité repousse les calamités...", category: "Vertus" }
        ]
      },
      contact: {
        title: "Contactez-nous", subtitle: "Contactez-nous pour une guidance spirituelle.",
        form: { name: "Nom", problemType: "Type de Problème", dob: "Date de Naissance", message: "Message", send: "Envoyer", placeholderName: "Votre nom", placeholderMessage: "Décrivez votre problème", select: "Sélectionner" },
        info: { address: "Khanqah Abu Al-Ata, Bahria Town Karachi", call: "Appeler", whatsapp: "WhatsApp", email: "Email" }
      },
      problemTypes: { zaicha: "Horoscope", istikhara: "Istikhara", marriage: "Mariage", family: "Famille", business: "Affaires", health: "Santé", blackmagic: "Magie Noire", other: "Autre" },
      footer: {
        brand: { title: "Khanqah Abu Al-Ata", subtitle: "Centre de Guérison Spirituelle" },
        about: "Notre mission est de servir l'humanité souffrante à la lumière du Coran et de la Sunna.",
        quickLinks: "Liens Rapides", contactDetails: "Détails de Contact", address: "Khanqah Abu Al-Ata, Bahria Town Karachi", rights: "© 2024 Khanqah Abu Al-Ata - Tous droits réservés"
      }
    }
  },
  de: {
    translation: {
      header: { title: "Khanqah Abu Al-Ata", subtitle: "Zentrum für Spirituelle Heilung", services: "Dienstleistungen", about: "Über uns", articles: "Artikel", contact: "Kontakt", donate: "Spenden" },
      hero: {
        bismillah: "Im Namen Allahs, des Gnädigen, des Barmherzigen",
        mainTitle: "Spirituelle Heilung",
        subTitle: "Im Licht von Koran & Sunnah",
        categories: { zaicha: "Horoskop", istikhara: "Istikhara", domestic: "Häusliche Probleme", business: "Geschäftsblockade" },
        description: "Lösung für alle Arten von spirituellen Problemen, Schwarze Magie, Böser Blick und Dschinn-Behandlung mit 100% Privatsphäre.",
        whatsapp: "Kontakt auf WhatsApp",
        trust: { title: "Nach Islamischen Prinzipien", subtitle: "Halal • Noorani Wissen • Ethisch" }
      },
      servicesSection: {
        tag: "Unsere Dienstleistungen", title: "Spirituelle Heilung & Führung", description: "Lösung für alle Ihre Probleme im Licht von Koran & Sunnah.",
        items: {
            zaicha: { title: "Horoskop (Zaicha)", desc: "Erfahren Sie mehr über Ihre Zukunft." },
            istikhara: { title: "Istikhara", desc: "Suchen Sie Führung bei Allah." },
            spiritual: { title: "Spirituelle Probleme", desc: "Behandlung für Schwarze Magie und Bösen Blick." },
            marriage: { title: "Ehe & Familie", desc: "Lösung für häusliche Streitigkeiten." }
        }
      },
      aboutSection: {
        tag: "Über Uns", title: "Die Heilige Reise des Spirituellen Friedens",
        p1: "Khanqah Abu Al-Ata ist ein spirituelles Zentrum, wo Herzen Frieden finden.",
        p2: "Wir bieten spirituelle Behandlung unter Berücksichtigung alter Sufi-Traditionen.",
        features: { quran: "Basierend auf Koran", sufi: "Sufi-Tradition", people: "Zufriedene Menschen", halal: "100% Halal" },
        cta: "Mehr Erfahren", overlay: { title: "Frieden des Herzens", subtitle: "Wahrlich, im Gedenken Allahs finden die Herzen Ruhe" }
      },
      articlesSection: {
        tag: "Schriften", title: "Neueste Artikel", viewAll: "Alle Ansehen", readMore: "Weiterlesen",
        items: [
            { title: "Spiritueller Frieden", excerpt: "Der beste Weg zu innerem Frieden ist das Gedenken Allahs...", category: "Sufismus" },
            { title: "Methode des Istikhara", excerpt: "Istikhara ist die Beratung mit Allah...", category: "Probleme" },
            { title: "Segen der Wohltätigkeit", excerpt: "Wohltätigkeit wehrt Unglück ab...", category: "Tugenden" }
        ]
      },
      contact: {
        title: "Kontaktieren Sie uns", subtitle: "Kontaktieren Sie uns für spirituelle Führung.",
        form: { name: "Name", problemType: "Problemtyp", dob: "Geburtsdatum", message: "Nachricht", send: "Senden", placeholderName: "Ihr Name", placeholderMessage: "Beschreiben Sie Ihr Problem", select: "Auswählen" },
        info: { address: "Khanqah Abu Al-Ata, Bahria Town Karachi", call: "Anrufen", whatsapp: "WhatsApp", email: "E-Mail" }
      },
      problemTypes: { zaicha: "Horoskop", istikhara: "Istikhara", marriage: "Ehe", family: "Familie", business: "Geschäft", health: "Gesundheit", blackmagic: "Schwarze Magie", other: "Andere" },
      footer: {
        brand: { title: "Khanqah Abu Al-Ata", subtitle: "Zentrum für Spirituelle Heilung" },
        about: "Unsere Mission ist es, der leidenden Menschheit im Licht von Koran und Sunnah zu dienen.",
        quickLinks: "Schnelllinks", contactDetails: "Kontaktdetails", address: "Khanqah Abu Al-Ata, Bahria Town Karachi", rights: "© 2024 Khanqah Abu Al-Ata - Alle Rechte vorbehalten"
      }
    }
  },
  hi: {
    translation: {
      header: { title: "खानकाह अबू अल-अता", subtitle: "आध्यात्मिक उपचार केंद्र", services: "सेवाएं", about: "परिचय", articles: "लेख", contact: "संपर्क", donate: "दान" },
      hero: {
        bismillah: "अल्लाह के नाम से, जो बड़ा मेहरबान, निहायत रहम वाला है",
        mainTitle: "आध्यात्मिक उपचार",
        subTitle: "कुरान और सुन्नत की रोशनी में",
        categories: { zaicha: "कुंडली", istikhara: "इस्तखारा", domestic: "घरेलू समस्याएं", business: "कारोबारी रुकावट" },
        description: "काले जादू, बुरी नजर और जिन्नात का इलाज 100% गोपनीयता और विश्वास के साथ।",
        whatsapp: "व्हाट्सएप पर संपर्क करें",
        trust: { title: "इस्लामिक सिद्धांतों के अनुसार", subtitle: "हलाल • नूरानी ज्ञान • नैतिक" }
      },
      servicesSection: {
        tag: "हमारी सेवाएं", title: "आध्यात्मिक उपचार और मार्गदर्शन", description: "कुरान और सुन्नत की रोशनी में आपकी सभी समस्याओं का समाधान।",
        items: {
            zaicha: { title: "कुंडली (ज़ाइचा)", desc: "सितारों की रोशनी में अपने भविष्य के बारे में जानें।" },
            istikhara: { title: "इस्तखारा", desc: "अल्लाह से मार्गदर्शन प्राप्त करें।" },
            spiritual: { title: "आध्यात्मिक समस्याएं", desc: "काले जादू और बुरी नजर का उपचार।" },
            marriage: { title: "शादी और परिवार", desc: "घरेलू विवादों और रिश्तों की समस्याओं का समाधान।" }
        }
      },
      aboutSection: {
        tag: "हमारे बारे में", title: "आध्यात्मिक शांति की पवित्र यात्रा",
        p1: "खानकाह अबू अल-अता एक आध्यात्मिक केंद्र है जहां दिलों को सुकून मिलता है।",
        p2: "हम प्राचीन सूफी परंपराओं को ध्यान में रखते हुए आध्यात्मिक उपचार प्रदान करते हैं।",
        features: { quran: "कुरान और सुन्नत पर आधारित", sufi: "सूफी परंपरा", people: "संतुष्ट लोग", halal: "100% हलाल" },
        cta: "और जानें", overlay: { title: "दिल का सुकून", subtitle: "बेशक अल्लाह के ज़िक्र से ही दिलों को सुकून मिलता है" }
      },
      articlesSection: {
        tag: "लेख", title: "नवीनतम लेख", viewAll: "सभी देखें", readMore: "और पढ़ें",
        items: [
            { title: "आध्यात्मिक शांति", excerpt: "मानसिक शांति प्राप्त करने का सबसे अच्छा तरीका अल्लाह का ज़िक्र है...", category: "सूफीवाद" },
            { title: "इस्तखारा का तरीका", excerpt: "इस्तखारा अल्लाह से सलाह लेने का नाम है...", category: "समस्याएं" },
            { title: "दान की बरकतें", excerpt: "दान बलाओं को टालता है...", category: "पुण्य" }
        ]
      },
      contact: {
        title: "संपर्क करें", subtitle: "आध्यात्मिक मार्गदर्शन के लिए संपर्क करें।",
        form: { name: "नाम", problemType: "समस्या का प्रकार", dob: "जन्म तिथि", message: "संदेश", send: "भेजें", placeholderName: "अपना नाम लिखें", placeholderMessage: "अपनी समस्या बताएं", select: "चुनें" },
        info: { address: "खानकाह अबू अल-अता, बहरिया टाउन कराची", call: "कॉल करें", whatsapp: "व्हाट्सएप", email: "ईमेल" }
      },
      problemTypes: { zaicha: "कुंडली", istikhara: "इस्तखारा", marriage: "शादी", family: "परिवार", business: "व्यापार", health: "स्वास्थ्य", blackmagic: "काला जादू", other: "अन्य" },
      footer: {
        brand: { title: "खानकाह अबू अल-अता", subtitle: "आध्यात्मिक उपचार केंद्र" },
        about: "हमारा उद्देश्य कुरान और सुन्नत की रोशनी में दुखी मानवता की सेवा करना है।",
        quickLinks: "त्वरित लिंक", contactDetails: "संपर्क विवरण", address: "खानकाह अबू अल-अता, बहरिया टाउन कराची", rights: "© 2024 खानकाह अबू अल-अता - सर्वाधिकार सुरक्षित"
      }
    }
  },
  zh: {
    translation: {
      header: { title: "Khanqah Abu Al-Ata", subtitle: "精神治疗中心", services: "服务", about: "关于", articles: "文章", contact: "联系", donate: "捐赠" },
      hero: {
        bismillah: "以真主之名，至仁至慈",
        mainTitle: "精神治疗",
        subTitle: "依据古兰经和圣训",
        categories: { zaicha: "星座", istikhara: "求吉", domestic: "家庭问题", business: "商业阻碍" },
        description: "解决各类精神问题，黑魔法，邪眼，以及神灵治疗，100%隐私和信任。",
        whatsapp: "WhatsApp联系",
        trust: { title: "遵循伊斯兰原则", subtitle: "清真 • 诺拉尼知识 • 道德" }
      },
      servicesSection: {
        tag: "我们的服务", title: "精神治疗与指导", description: "依据古兰经和圣训解决您的所有问题。",
        items: {
            zaicha: { title: "星座 (Zaicha)", desc: "了解您的未来和个性。" },
            istikhara: { title: "求吉 (Istikhara)", desc: "寻求真主的指引。" },
            spiritual: { title: "精神问题", desc: "黑魔法和邪眼的治疗。" },
            marriage: { title: "婚姻与家庭", desc: "解决家庭纠纷和关系问题。" }
        }
      },
      aboutSection: {
        tag: "关于我们", title: "精神宁静的神圣之旅",
        p1: "Khanqah Abu Al-Ata 是一个让心灵找到宁静的精神中心。",
        p2: "我们结合古老的苏菲传统提供精神治疗。",
        features: { quran: "基于古兰经", sufi: "苏菲传统", people: "满意的信众", halal: "100% 清真" },
        cta: "了解更多", overlay: { title: "心灵的宁静", subtitle: "确实，心因记念真主而安宁" }
      },
      articlesSection: {
        tag: "文章", title: "最新文章", viewAll: "查看全部", readMore: "阅读更多",
        items: [
            { title: "精神宁静", excerpt: "获得心理平静的最好方法是记念真主...", category: "苏菲主义" },
            { title: "求吉的方法", excerpt: "求吉是向真主咨询...", category: "问题" },
            { title: "施舍的祝福", excerpt: "施舍能抵挡灾难...", category: "美德" }
        ]
      },
      contact: {
        title: "联系我们", subtitle: "联系我们获取精神指导。",
        form: { name: "姓名", problemType: "问题类型", dob: "出生日期", message: "信息", send: "发送", placeholderName: "输入姓名", placeholderMessage: "描述您的问题", select: "选择" },
        info: { address: "Khanqah Abu Al-Ata, Bahria Town Karachi", call: "致电", whatsapp: "WhatsApp", email: "电子邮件" }
      },
      problemTypes: { zaicha: "星座", istikhara: "求吉", marriage: "婚姻", family: "家庭", business: "商业", health: "健康", blackmagic: "黑魔法", other: "其他" },
      footer: {
        brand: { title: "Khanqah Abu Al-Ata", subtitle: "精神治疗中心" },
        about: "我们的使命是依据古兰经和圣训服务受苦的人类。",
        quickLinks: "快速链接", contactDetails: "联系详情", address: "Khanqah Abu Al-Ata, Bahria Town Karachi", rights: "© 2024 Khanqah Abu Al-Ata - 版权所有"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
