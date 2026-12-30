/* ==========================================================================
   Glucola RegenerAge II — Localization (IND / ENG) & Interactive Behaviors
   ========================================================================== */

const TRANSLATIONS = {
  id: {
    pageTitle: 'Glucola RegenerAge II — Rawat Kulit Ala Artis Korea!',
    langCode: 'IND',
    langSwitchLabel: 'Bahasa Indonesia',

    // Section 1: Hero
    heroEyebrow: 'Usia bertambah? No Worries!',
    heroTitleLine1: 'Rawat Kulit ',
    heroTitleLine2: 'Ala Artis Korea!',
    heroTitleMobileLine1: 'Rawat Kulit',
    heroTitleMobileLine2: 'Ala Artis Korea!',
    heroSubHtml:
      'Lengkapi <strong class="font-bold">perawatan kulit dari luar dan nutrisi kecantikan dari dalam</strong><br class="hidden lg:inline"> bersama Glucola RegenerAge II',
    heroSubMobileHtml:
      'Lengkapi perawatan kulit dari luar dan nutrisi kecantikan dari dalam bersama <strong class="font-bold">Glucola RegenerAge II</strong>',
    badgeHalalTitle: 'Halal MUI',
    badgeHalalSub: 'ID00410000262430921',
    badgeBpomTitle: 'BPOM RI',
    badgeBpomSub: 'MD 867031013367',
    badgeVeganTitle: 'Vegan Friendly',
    badgeVeganSub: 'Bebas dari zat hewani',
    badgeVeganSubMobile: 'Bebas dari zat hewani',

    // Section 2: Problem
    problemEyebrow: 'Seiring Bertambahnya Usia<span class="italic">..</span>',
    problemEyebrowMobile: 'Seiring bertambahnya usia...',
    problemTitleLine1: 'Apa yang Mulai ',
    problemTitleLine2: 'Anda Rasakan dari Kulit?',
    problemTitleMobileLine1: 'Apa yang Mulai Anda',
    problemTitleMobileLine2: 'Rasakan dari Kulit?',
    symptom1: 'Kulit mulai terlihat kusam',
    symptom2: 'Terasa lebih kering',
    symptom3: 'Kekenyalan mulai berkurang',
    symptom4: 'Garis halus mulai terlihat',
    symptom5: 'Kulit mudah terlihat lelah',
    symptom1Mobile: 'Kulit mulai terlihat kusam',
    symptom2Mobile: 'Terasa lebih kering',
    symptom3Mobile: 'Kekenyalan mulai berkurang',
    symptom4Mobile: 'Garis halus mulai terlihat',
    symptom5Mobile: 'Kulit mudah terlihat lelah',
    problemPromptHtml:
      'Ingin <strong class="font-bold">menjaga kulit sebelum tanda usia semakin terlihat</strong>?',
    problemPromptMobileHtml: 'Ingin menjaga kulit sebelum tanda usia semakin terlihat?',
    problemCta: 'Temukan Beauty Routine Saya',

    // Section 3: Age Progression
    ageLeadDesktopHtml:
      'Seiring bertambah usia dan aktivitas sehari-hari, kulit dapat mengalami<br>perubahan pada kelembapan, warna, elastisitas, dan tampilan garis halus.',
    ageLeadMobile:
      'Seiring bertambahnya usia dan aktivitas sehari-hari, kulit dapat mengalami perubahan pada kelembapan, warna, elastisitas, dan tampilan garis halus.',
    agePrefix: 'Umur',
    age20Tag: 'Maintain',
    age30Tag: 'Protect',
    age40Tag: 'Support',
    age50TagHtml: 'Healthy<br>Aging',
    ageBottomDesktopHtml:
      'Itulah Mengapa Perawatan Kulit<br><span class="font-extrabold">Tidak Hanya Terbatas Pada Skincare!</span>',
    ageBottomMobileHtml:
      'Itulah Mengapa Perawatan<br>Kulit Tidak Hanya<br>Terbatas pada Skincare!',

    // Section 4: Vegan Lifestyle
    veganTitleLine1: '<span class="italic font-normal">When</span> Beauty',
    veganTitleLine2: '<span class="italic font-normal">Meet </span>Vegan Lifestyle',
    veganTitleMobileLine2: '<span class="italic font-normal">Meets </span>Vegan Lifestyle',
    veganPara1:
      'Pilihan hidup vegetarian atau vegan dan alergi terhadap ikan bukan penghalang untuk tetap merawat kecantikan dari dalam.',
    veganPara1Mobile:
      'Pilihan hidup vegetarian atau vegan dan alergi terhadap ikan bukan penghalang untuk tetap merawat kecantikan dari dalam.',
    veganPara2Html:
      'Glucola RegenerAge II hadir dengan <strong class="font-extrabold">komposisi bahan vegan friendly</strong> dengan menggunakan kombinasi <strong class="font-extrabold">Collagen berbasis tumbuhan.</strong>',
    veganPara2MobileHtml:
      'Glucola RegenerAge II hadir dengan komposisi bahan <strong class="font-bold">vegan friendly</strong> menggunakan kombinasi <strong class="font-bold">kolagen berbasis tumbuhan.</strong>',
    veganCheck1: 'Bantu kurangi tanda penuaan',
    veganCheck2: 'Bantu cerahkan kulit kusam',
    veganCheck3: 'Perlindungan antioksidan tubuh',
    veganCheck1Mobile: 'Bantu kurangi tanda penuaan',
    veganCheck2Mobile: 'Bantu cerahkan kulit kusam',
    veganCheck3Mobile: 'Perlindungan antioksidan tubuh',

    // Section 5: Why Choose
    whyEyebrow: 'Mengapa Memilih',
    whyEyebrowMobile: 'Mengapa memilih',
    why1Title: 'Vegetable Collagen',
    why1Desc: 'Mengandung zat Collagen yang berasal dari tumbuhan, vegan-friendly & hypoallergenic',
    why1TitleMobile: 'Vegetable Collagen',
    why1DescMobile: 'Mengandung kolagen yang berasal dari tumbuhan, vegan-friendly dan hypoallergenic.',
    why2Title: '‘Skincare’ yang Diminum',
    why2Desc: 'Supplemen pendukung skincare dengan menutrisi kulit dari dalam tubuh yang aman dikonsumsi setiap hari.',
    why2TitleMobile: '“Skincare” yang Diminum',
    why2DescMobile: 'Suplemen pendukung skincare dengan menutrisi kulit dari dalam tubuh yang aman dikonsumsi setiap hari.',
    why3Title: 'Antioxidant Support',
    why3Desc: 'Mengandung kombinasi bahan antioxidant untuk bantu lindungi sel dari radikal bebas.',
    why3TitleMobile: 'Antioxidant Support',
    why3DescMobile: 'Mengandung kombinasi bahan antioksidan untuk membantu melindungi sel dari radikal bebas.',
    why4Title: 'Rasa yang menyegarkan',
    why4Desc: 'Dengan rasa Blackcurrant yang segar, rutinitas minum Glucola RegenerAge II jadi menyenangkan.',
    why4TitleMobile: 'Rasa yang Menyegarkan',
    why4DescMobile: 'Dengan rasa blackcurrant yang segar, rutinitas minum Glucola RegenerAge II jadi menyenangkan.',
    why5Title: 'Gula alami nol kalori',
    why5Desc: 'Menggunakan zat pemanis dari Stevia, sehingga kalori tetap rendah',
    why5TitleMobile: 'Gula Alami Nol Kalori',
    why5DescMobile: 'Menggunakan pemanis dari stevia sehingga kalori tetap rendah.',
    why6Title: 'Sertifikasi Halal & BPOM',
    why6Desc: 'Glucola RegenerAge II telah bersertifikasi Halal MUI dan lolos uji BPOM RI.',
    why6TitleMobile: 'Sertifikasi Halal & BPOM',
    why6DescMobile: 'Glucola RegenerAge II telah bersertifikasi Halal MUI dan lolos uji BPOM RI.',

    // Section 6: 8 Active Ingredients
    ingEyebrow: 'Dengan Kebaikan dari',
    ingEyebrowMobile: 'DENGAN KEBAIKAN DARI',
    ingTitleLine1: 'Komposisi',
    ingTitleLine2: 'Bahan Aktif',
    ingMobileTitleHtml: 'Komposisi<br>8 Bahan Aktif',
    ing1Title: 'Soy Oligopeptide',
    ing1Desc: 'Meratakan dan menghaluskan warna kulit.',
    ing1TitleMobile: 'Soy Oligopeptide',
    ing1DescMobile: 'Meratakan dan menghaluskan warna kulit.',
    ing2Title: 'Red Beet Powder',
    ing2Desc: 'Bahan antioksidan alami dan antiinflamasi.',
    ing2TitleMobile: 'Red Beet Powder',
    ing2DescMobile: 'Bahan antioksidan alami dan antiinflamasi.',
    ing3Title: 'Vegetable Collagen',
    ing3Desc: 'Kolagen berbasis tumbuhan yang aman untuk vegan maupun yang alergi ikan.',
    ing3TitleMobile: 'Vegetable Collagen',
    ing3DescMobile: 'Kolagen berbasis tumbuhan yang aman untuk vegan maupun yang alergi ikan.',
    ing4Title: 'Algae',
    ing4Desc: 'Menghidrasi dan melembapkan kulit.',
    ing4TitleMobile: 'Algae',
    ing4DescMobile: 'Menghidrasi dan melembapkan kulit.',
    ing5Title: 'Blackcurrant Powder',
    ing5Desc: 'Memberi rasa berry yang menyegarkan, membantu mengatasi jerawat dan mengurangi produksi sebum.',
    ing5TitleMobile: 'Blackcurrant Powder',
    ing5DescMobile: 'Memberi rasa berry yang menyegarkan, membantu mengatasi jerawat dan mengurangi produksi sebum.',
    ing6Title: 'Asam Askorbat',
    ing6Desc: 'Antioksidan untuk membantu melindungi tubuh dari radikal bebas.',
    ing6TitleMobile: 'Asam Askorbat',
    ing6DescMobile: 'Antioksidan untuk membantu melindungi tubuh dari radikal bebas.',
    ing7Title: 'Ekstrak Sakura',
    ing7Desc: 'Antioksidan alami yang membantu meratakan warna kulit.',
    ing7TitleMobile: 'Ekstrak Sakura',
    ing7DescMobile: 'Antioksidan alami yang membantu meratakan warna kulit.',
    ing8Title: 'L-Glutathione',
    ing8Desc: 'Melindungi sel kulit dari kerusakan oksidatif yang disebabkan oleh radikal bebas.',
    ing8TitleMobile: 'L-Glutathione',
    ing8DescMobile: 'Melindungi sel kulit dari kerusakan oksidatif yang disebabkan oleh radikal bebas.',

    // Section 7: Research
    researchEyebrow: 'PENELITIAN DAN TEMUAN TENTANG',
    researchEyebrowMobile: 'PENELITIAN DAN TEMUAN TENTANG',
    researchTitle: 'Glucola RegenerAge II',
    research1DescHtml:
      'Kajian ilmiah nasional menjelaskan bahwa <strong class="font-bold">antioksidan menjadi salah satu pendekatan yang dipelajari untuk membantu menjaga kondisi kulit seiring bertambahnya usia.</strong>',
    research1DescMobileHtml:
      'Kajian ilmiah nasional menjelaskan bahwa <strong class="font-bold">antioksidan</strong> menjadi salah satu pendekatan yang dipelajari untuk membantu menjaga kondisi kulit seiring bertambahnya usia.',
    research2DescHtml:
      'Artikel internasional membahas <strong class="font-bold">potensi Vegan Collagen dalam mendukung aspek kecantikan</strong>',
    research2DescMobileHtml:
      'Artikel internasional membahas potensi <strong class="font-bold">Vegan Collagen</strong> dalam mendukung aspek kecantikan.',
    research1ModalTitle: 'Jurnal Sains dan Kesehatan — Penuaan Kulit dan Terapi yang Aman Bagi Geriatri',
    research2ModalTitle: 'Wiley Journal — Revitalizing Skin, Hair, Nails, and Muscles with Vegan Collagen',

    // Section 8: Testimonials
    testiTitleLine1: 'Perjalanan Kecantikan Mereka',
    testiTitleLine2Prefix: 'Bersama ',
    testiTitleHighlight: 'Glucola RegenerAge II',
    testiTitleMobileHtml: 'Perjalanan Kecantikan<br>Mereka Bersama<br>Glucola RegenerAge II',
    testi1CaptionHtml: 'Review Produk<br>Glucola RegenerAge oleh<br>DJ Evelyn Nada Anjani',
    testi1CaptionMobileHtml: 'Review produk Glucola RegenerAge oleh<br><strong class="font-bold">DJ Evelyn Nada Anjani</strong>',
    testi2Quote:
      '“Perawatan dari luar dan dalam membantu membuat flek tampak memudar, kulit lebih lembap, dan terlihat lebih cerah.” — Ellyanti',
    testi2QuoteMobile:
      '“Perawatan dari luar dan dalam membantu membuat flek tampak memudar, kulit lebih lembap, dan terlihat lebih cerah.”',
    testi2ProductsHtml: 'Rangkaian Produk: Nano Spray, Lumiface,<br>HDL SOP &amp; Glucola RegenerAge II',
    testi2ProductsMobile: 'Rangkaian produk Nano Spray, Lumiface, HDL SOP & Glucola RegenerAge II',
    testi3CaptionHtml: 'Testimoni produk<br>Glucola RegenerAge oleh<br>ibu Mia',
    testi3CaptionMobileHtml: 'Testimoni produk Glucola RegenerAge oleh<br><strong class="font-bold">Ibu Mia</strong>',
    testiClosing: 'Selanjutnya Giliran Anda!',

    // Section 9: Final CTA
    ctaEyebrow: 'Usiamu Akan Terus Bertambah',
    ctaEyebrowMobile: 'Usiamu akan terus bertambah',
    ctaTitleHtml: 'Kilaumu tak<br>harus memudar!',
    ctaTitleMobileHtml: 'Kilaumu tak<br>harus memudar!',
    ctaBodyHtml:
      'Lengkapi perawatan kecantikan dari dalam tubuh.<br>Pilih <strong class="font-extrabold">Glucola RegenerAge II</strong> yang lebih selaras<br class="hidden lg:inline"> dengan gaya hidupmu!',
    ctaBodyMobileHtml:
      'Lengkapi perawatan kecantikan dari dalam tubuh. Pilih <strong class="font-bold">Glucola RegenerAge II</strong> yang lebih selaras dengan gaya hidupmu!',

    // Section 10: FAQ
    faqTitle: 'FAQ',
    faqSubtitle: 'FREQUENTLY ASKED QUESTION',
    faqSubtitleMobile: 'FREQUENTLY ASKED QUESTIONS',
    faq1Q: 'Bagaimana anjuran menyajikan Glucola RegenerAge II?',
    faq1QMobile: 'Bagaimana anjuran menyajikan Glucola RegenerAge II?',
    faq1A:
      'Larutkan 1 sachet Glucola RegenerAge II ke dalam 150 ml air, lalu aduk hingga tercampur rata. Hindari penggunaan air panas untuk menjaga kualitas kandungan collagen di dalamnya.',
    faq2Q: 'Bagaimana cara menyimpan Glucola RegenerAge II agar kualitas produk tetap terjaga?',
    faq2QMobile: 'Bagaimana cara menyimpan Glucola RegenerAge II agar kualitas produk tetap terjaga?',
    faq2A:
      'Simpan di tempat sejuk dan kering, jauh dari sinar matahari. Habiskan 1 sachet dalam sekali konsumsi setelah dibuka.',
    faq3Q: 'Siapa saja yang cocok mengonsumsi Glucola RegenerAge II?',
    faq3QMobile: 'Siapa saja yang cocok mengonsumsi Glucola RegenerAge II?',
    faq3A:
      'Cocok untuk kamu yang ingin merawat kecantikan dari dalam dan mendapatkan dukungan antioksidan, termasuk vegetarian, vegan, atau yang menghindari bahan berbasis ikan.',

    // Modals & Misc
    shopModalTitle: 'Dapatkan Glucola RegenerAge II',
    shopModalDesc:
      'Pesan produk resmi PT Millionaire Club Indonesia (MCI) untuk jaminan keaslian, sertifikasi Halal MUI, dan izin edar BPOM RI.',
    shopModalCta: 'Beli di Official Store MCI',
    shopModalClose: 'Tutup',
    videoEvelynTitle: 'Review Produk Glucola RegenerAge — DJ Evelyn Nada Anjani',
    videoMiaTitle: 'Testimoni Produk Glucola RegenerAge — Ibu Mia',
    footerCopyright: '© Copyright PT Millionaire Club Indonesia. All Rights Reserved',
  },

  en: {
    pageTitle: 'Glucola RegenerAge II — Skincare Like a K-Beauty Star!',
    langCode: 'ENG',
    langSwitchLabel: 'English',

    // Section 1: Hero
    heroEyebrow: 'Getting older? No worries!',
    heroTitleLine1: 'Skincare Like',
    heroTitleLine2: 'a K-Beauty Star!',
    heroTitleMobileLine1: 'Care for Your Skin',
    heroTitleMobileLine2: 'Like a K-Star!',
    heroSubHtml:
      'Pair <strong class="font-bold">topical skincare with beauty nutrition from within</strong><br class="hidden lg:inline"> with Glucola RegenerAge II',
    heroSubMobileHtml:
      'Nourish your skin from within. Complete your skincare routine with <strong class="font-bold">Glucola RegenerAge II</strong>',
    badgeHalalTitle: 'Halal MUI',
    badgeHalalSub: 'ID00410000262430921',
    badgeBpomTitle: 'BPOM RI',
    badgeBpomSub: 'MD 867031013367',
    badgeVeganTitle: 'Vegan Friendly',
    badgeVeganSub: 'No animal ingredients',
    badgeVeganSubMobile: 'No animal ingredients',

    // Section 2: Problem
    problemEyebrow: 'As You Get Older<span class="italic">…</span>',
    problemEyebrowMobile: 'As you get older...',
    problemTitleLine1: 'What Changes Are You',
    problemTitleLine2: 'Noticing in Your Skin?',
    problemTitleMobileLine1: 'What Changes Have You',
    problemTitleMobileLine2: 'Noticed in Your Skin?',
    symptom1: 'Skin starts to look dull',
    symptom2: 'Skin feels drier',
    symptom3: 'Skin starts to lose elasticity',
    symptom4: 'Fine lines start to appear',
    symptom5: 'Skin looks tired more easily',
    symptom1Mobile: 'Your skin looks duller',
    symptom2Mobile: 'It feels drier',
    symptom3Mobile: 'It feels less firm',
    symptom4Mobile: 'Fine lines start to appear',
    symptom5Mobile: 'Your skin looks tired more often',
    problemPromptHtml:
      'Want to <strong class="font-bold">care for your skin before signs of aging show</strong>?',
    problemPromptMobileHtml: 'Want to care for your skin before the signs of aging become more visible?',
    problemCta: 'Find My Beauty Routine',

    // Section 3: Age Progression
    ageLeadDesktopHtml:
      'As you age, everyday activities can also affect your skin’s moisture,<br>tone, elasticity, and the appearance of fine lines.',
    ageLeadMobile:
      'Age and daily habits can affect your skin’s moisture, tone and elasticity, as well as how noticeable fine lines are.',
    agePrefix: 'Age',
    age20Tag: 'Maintain',
    age30Tag: 'Protect',
    age40Tag: 'Support',
    age50TagHtml: 'Healthy<br>Aging',
    ageBottomDesktopHtml:
      'That’s why skin care goes<br><span class="font-extrabold">beyond what you put on your skin!</span>',
    ageBottomMobileHtml:
      'Healthy Skin Starts<br>From Within, Too',

    // Section 4: Vegan Lifestyle
    veganTitleLine1: '<span class="italic font-normal">When</span> Beauty',
    veganTitleLine2: '<span class="italic font-normal">Meets a </span>Vegan Lifestyle',
    veganTitleMobileLine2: '<span class="italic font-normal">Meets </span>a Vegan Lifestyle',
    veganPara1:
      'Whether you’re vegetarian, vegan, or allergic to fish, you can still support your beauty routine from within.',
    veganPara1Mobile:
      'Whether you’re vegetarian, vegan or allergic to fish, you can still nourish your skin from within.',
    veganPara2Html:
      'Glucola RegenerAge II features a <strong class="font-extrabold">vegan-friendly formula</strong> made with a blend of <strong class="font-extrabold">plant-based collagen ingredients.</strong>',
    veganPara2MobileHtml:
      'Glucola RegenerAge II combines <strong class="font-bold">vegan-friendly ingredients</strong> with <strong class="font-bold">plant-based collagen.</strong>',
    veganCheck1: 'Helps reduce signs of aging',
    veganCheck2: 'Helps brighten dull skin',
    veganCheck3: 'Antioxidant support',
    veganCheck1Mobile: 'Helps reduce visible signs of aging',
    veganCheck2Mobile: 'Helps brighten dull skin',
    veganCheck3Mobile: 'Provides antioxidant protection',

    // Section 5: Why Choose
    whyEyebrow: 'Why Choose',
    whyEyebrowMobile: 'Why Choose',
    why1Title: 'Plant-Based Collagen',
    why1Desc: 'Contains collagen from plants. Vegan-friendly and hypoallergenic.',
    why1TitleMobile: 'Plant-Based Collagen',
    why1DescMobile: 'Made with plant-based collagen that’s vegan-friendly and hypoallergenic.',
    why2Title: 'Drinkable Skincare',
    why2Desc: 'A supplement that supports your skincare routine by nourishing skin from within. Safe for daily use.',
    why2TitleMobile: 'Skincare You Can Drink',
    why2DescMobile: 'A daily supplement that supports your skincare routine by nourishing your skin from within.',
    why3Title: 'Antioxidant Support',
    why3Desc: 'A blend of antioxidants helps protect cells from free radicals.',
    why3TitleMobile: 'Antioxidant Support',
    why3DescMobile: 'A blend of antioxidants helps protect your cells from free radicals.',
    why4Title: 'Refreshing Flavor',
    why4Desc: 'Refreshing blackcurrant flavor makes Glucola RegenerAge II enjoyable to drink.',
    why4TitleMobile: 'Refreshing Flavor',
    why4DescMobile: 'A refreshing blackcurrant flavor makes Glucola RegenerAge II a treat to drink every day.',
    why5Title: 'Zero-Calorie Sweetener',
    why5Desc: 'Sweetened with stevia to keep calories low.',
    why5TitleMobile: 'Zero-Calorie Sweetener',
    why5DescMobile: 'Stevia adds sweetness while keeping the calorie count low.',
    why6Title: 'Halal & BPOM Certified',
    why6Desc: 'Glucola RegenerAge II is MUI halal-certified and meets BPOM RI testing requirements.',
    why6TitleMobile: 'Halal & BPOM',
    why6DescMobile: 'Glucola RegenerAge II is certified halal by MUI and has passed testing by Indonesia’s BPOM.',

    // Section 6: 8 Active Ingredients
    ingEyebrow: 'Made with',
    ingEyebrowMobile: 'INSIDE THE FORMULA',
    ingTitleLine1: 'Active',
    ingTitleLine2: 'Ingredients',
    ingMobileTitleHtml: '8 Active<br>Ingredients',
    ing1Title: 'Soy Oligopeptide',
    ing1Desc: 'Evens skin tone and smooths skin texture.',
    ing1TitleMobile: 'Soy Oligopeptide',
    ing1DescMobile: 'Helps smooth skin and even out skin tone.',
    ing2Title: 'Red Beet Powder',
    ing2Desc: 'Natural antioxidant; anti-inflammatory.',
    ing2TitleMobile: 'Red Beet Powder',
    ing2DescMobile: 'A natural source of antioxidants with anti-inflammatory properties.',
    ing3Title: 'Plant-Based Collagen',
    ing3Desc: 'Safe for vegans and people with fish allergies.',
    ing3TitleMobile: 'Plant-Based Collagen',
    ing3DescMobile: 'A plant-based alternative to fish collagen for vegans and people who avoid fish.',
    ing4Title: 'Algae',
    ing4Desc: 'Hydrates and moisturizes skin.',
    ing4TitleMobile: 'Algae',
    ing4DescMobile: 'Hydrates and moisturizes your skin.',
    ing5Title: 'Blackcurrant Powder',
    ing5Desc: 'Refreshing berry flavor; helps address acne and reduce sebum.',
    ing5TitleMobile: 'Blackcurrant Powder',
    ing5DescMobile: 'Adds a refreshing berry flavor and helps manage acne and reduce excess oil production.',
    ing6Title: 'Ascorbic Acid',
    ing6Desc: 'Antioxidant protection against free radicals.',
    ing6TitleMobile: 'Ascorbic Acid',
    ing6DescMobile: 'An antioxidant that helps protect the body from free radicals.',
    ing7Title: 'Sakura Extract',
    ing7Desc: 'Natural antioxidant that helps even skin tone.',
    ing7TitleMobile: 'Sakura Extract',
    ing7DescMobile: 'A natural antioxidant that helps even out skin tone.',
    ing8Title: 'L-Glutathione',
    ing8Desc: 'Protects skin cells from oxidative damage caused by free radicals.',
    ing8TitleMobile: 'L-Glutathione',
    ing8DescMobile: 'Helps protect skin cells from oxidative damage caused by free radicals.',

    // Section 7: Research
    researchEyebrow: 'RESEARCH AND FINDINGS ON',
    researchEyebrowMobile: 'RESEARCH ON INGREDIENTS IN',
    researchTitle: 'Glucola RegenerAge II',
    research1DescHtml:
      'Indonesian research notes that <strong class="font-bold">antioxidants are being studied for their potential to support skin health as we age.</strong>',
    research1DescMobileHtml:
      'An Indonesian study explores how <strong class="font-bold">antioxidants</strong> may help maintain healthy skin as we age.',
    research2DescHtml:
      'An international article explores <strong class="font-bold">the potential beauty benefits of vegan collagen.</strong>',
    research2DescMobileHtml:
      'An international article explores the potential benefits of <strong class="font-bold">vegan collagen</strong> for skin health.',
    research1ModalTitle: 'Indonesian Journal of Health Sciences — Skin Aging and Safe Management',
    research2ModalTitle: 'Wiley Journal — Revitalizing Skin, Hair, Nails, and Muscles with Vegan Collagen',

    // Section 8: Testimonials
    testiTitleLine1: 'Their Beauty Journey',
    testiTitleLine2Prefix: 'with ',
    testiTitleHighlight: 'Glucola RegenerAge II',
    testiTitleMobileHtml: 'Their Beauty<br>Journeys with<br>Glucola RegenerAge II',
    testi1CaptionHtml: 'Glucola RegenerAge<br>Review by DJ Evelyn<br>Nada Anjani',
    testi1CaptionMobileHtml: 'Glucola RegenerAge reviewed by<br><strong class="font-bold">DJ Evelyn Nada Anjani</strong>',
    testi2Quote:
      '“Care from the outside and within helps dark spots look less visible and skin look brighter and feel more hydrated.” — Ellyanti',
    testi2QuoteMobile:
      '“Combining skincare with nutrition helped my dark spots fade. My skin feels more hydrated and looks brighter.”',
    testi2ProductsHtml: 'Products used: Nano Spray, Lumiface,<br>HDL SOP &amp; Glucola RegenerAge II',
    testi2ProductsMobile: 'Products used: Nano Spray, Lumiface, HDL SOP & Glucola RegenerAge II',
    testi3CaptionHtml: 'Glucola RegenerAge<br>Testimonial by Ms. Mia',
    testi3CaptionMobileHtml: 'A Glucola RegenerAge testimonial from<br><strong class="font-bold">Mia</strong>',
    testiClosing: 'Now It’s Your Turn!',

    // Section 9: Final CTA
    ctaEyebrow: 'You’ll keep getting older',
    ctaEyebrowMobile: 'As the years go by...',
    ctaTitleHtml: 'Your glow doesn’t<br>have to fade!',
    ctaTitleMobileHtml: 'Your Glow Doesn’t<br>Have to Fade!',
    ctaBodyHtml:
      'Support your beauty routine from within.<br>Choose <strong class="font-extrabold">Glucola RegenerAge II</strong> for a better<br class="hidden lg:inline"> fit with your lifestyle!',
    ctaBodyMobileHtml:
      'Nourish your skin from within. Choose <strong class="font-bold">Glucola RegenerAge II</strong> for a beauty routine that fits your lifestyle.',

    // Section 10: FAQ
    faqTitle: 'FAQ',
    faqSubtitle: 'FREQUENTLY ASKED QUESTIONS',
    faqSubtitleMobile: 'FREQUENTLY ASKED QUESTIONS',
    faq1Q: 'How should I prepare Glucola RegenerAge II?',
    faq1QMobile: 'How should I prepare Glucola RegenerAge II?',
    faq1A:
      'Dissolve 1 sachet of Glucola RegenerAge II into 150 ml of water and stir well until evenly mixed. Avoid using hot water to preserve the quality of the collagen content.',
    faq2Q: 'How should I store Glucola RegenerAge II to maintain its quality?',
    faq2QMobile: 'How should I store Glucola RegenerAge II to keep it fresh?',
    faq2A:
      'Store in a cool, dry place away from direct sunlight. Consume 1 sachet in a single serving immediately after opening.',
    faq3Q: 'Who can take Glucola RegenerAge II?',
    faq3QMobile: 'Who can take Glucola RegenerAge II?',
    faq3A:
      'Suitable for anyone looking to support beauty from within with daily antioxidant support—including vegetarians, vegans, and those avoiding fish-based ingredients.',

    // Modals & Misc
    shopModalTitle: 'Get Glucola RegenerAge II',
    shopModalDesc:
      'Order authentic Glucola RegenerAge II from PT Millionaire Club Indonesia (MCI), MUI Halal-certified and BPOM RI registered.',
    shopModalCta: 'Visit Official MCI Store',
    shopModalClose: 'Close',
    videoEvelynTitle: 'Glucola RegenerAge Review — DJ Evelyn Nada Anjani',
    videoMiaTitle: 'Glucola RegenerAge Testimonial — Ms. Mia',
    footerCopyright: '© Copyright PT Millionaire Club Indonesia. All Rights Reserved',
  },
};

let currentLang = 'id';

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const qLang = (params.get('lang') || '').toLowerCase();
  if (qLang === 'en' || qLang === 'eng') return 'en';
  if (qLang === 'id' || qLang === 'ind') return 'id';
  try {
    const saved = localStorage.getItem('glucola_regenerage_lang');
    if (saved === 'en' || saved === 'id') return saved;
  } catch (_) {}
  return 'id';
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.id;
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  try {
    localStorage.setItem('glucola_regenerage_lang', lang);
  } catch (_) {}

  // Update plain-text bindings
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // Update rich-HTML bindings
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Toggle English-only graphic overlays (8 Active Ingredients EN patch & MCI Series Testimonial EN caption)
  document.querySelectorAll('[data-lang-only="en"]').forEach((el) => {
    el.classList.toggle('hidden', lang !== 'en');
  });
  document.querySelectorAll('[data-lang-only="id"]').forEach((el) => {
    el.classList.toggle('hidden', lang !== 'id');
  });

  // Highlight active option inside language dropdown
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    const isActive = btn.getAttribute('data-set-lang') === lang;
    btn.setAttribute('aria-pressed', String(isActive));
    btn.classList.toggle('bg-[#ebe4f5]', isActive);
    btn.classList.toggle('font-bold', isActive);
  });
}

function initLanguageSwitcher() {
  const switcher = document.getElementById('langSwitcher');
  const trigger = document.getElementById('langTrigger');

  if (trigger && switcher) {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = switcher.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!switcher.contains(e.target)) {
        switcher.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-set-lang');
      applyLanguage(targetLang);
      if (switcher && trigger) {
        switcher.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

function initFaqAccordions() {
  document.querySelectorAll('[data-faq-toggle]').forEach((card) => {
    card.addEventListener('click', () => {
      const isOpen = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(isOpen));
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  // Stop any active video or iframe playback
  const video = modal.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  const iframe = modal.querySelector('iframe');
  if (iframe) iframe.src = '';
}

function initModals() {
  // Close on backdrop or close button
  document.querySelectorAll('.modal-overlay').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-modal-close]')) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.is-open').forEach(closeModal);
    }
  });

  // Research paper lightbox triggers
  const researchImg = document.getElementById('researchModalImg');
  const researchTitle = document.getElementById('researchModalTitle');
  document.querySelectorAll('[data-research-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-research-img');
      const titleKey = btn.getAttribute('data-research-title-key');
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
      if (researchImg) researchImg.src = src;
      if (researchTitle) researchTitle.textContent = dict[titleKey] || '';
      openModal('researchModal');
    });
  });

  // Testimonial video modal triggers (local HTML5 WebM player)
  const videoTitle = document.getElementById('videoModalTitle');
  const videoPlayer = document.getElementById('videoModalPlayer');

  document.querySelectorAll('[data-video-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-video-src');
      const poster = btn.getAttribute('data-video-poster') || '';
      const labelKey = btn.getAttribute('data-video-label-key');
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
      const title = (labelKey && dict[labelKey]) || btn.getAttribute('data-video-label') || 'Testimonial Video';

      if (videoTitle) videoTitle.textContent = title;
      if (videoPlayer && src) {
        videoPlayer.pause();
        videoPlayer.poster = poster;
        videoPlayer.src = src;
        videoPlayer.currentTime = 0;
        videoPlayer.load();
      }

      openModal('videoModal');

      if (videoPlayer) {
        const playPromise = videoPlayer.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    });
  });

  // Shop Now modal triggers
  document.querySelectorAll('[data-open-shop]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('shopModal');
    });
  });
}

function initScrollMotion() {
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Enable reveal transitions progressively only once JS is running
  document.documentElement.classList.add('motion-ready');

  // Helper: immediately reveal elements already above or inside the current viewport
  const revealIfInOrAboveView = (el, observer) => {
    const rect = el.getBoundingClientRect();
    // Skip hidden branch (e.g. display:none desktop/mobile main)
    if (rect.width === 0 && rect.height === 0) return false;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh * 0.94) {
      el.classList.add('is-visible');
      if (observer) observer.unobserve(el);
      return true;
    }
    return false;
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    revealEls.forEach((el) => {
      observer.observe(el);
    });

    // Trigger initial viewport items on next animation frame for smooth first-paint Hero stagger
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        revealEls.forEach((el) => revealIfInOrAboveView(el, observer));
      });
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Subtle Depth-of-Field Parallax for Desktop Foreground Berries (clamped ±36px)
  if (parallaxEls.length) {
    const MAX_OFFSET = 36;
    let ticking = false;

    const updateParallax = () => {
      ticking = false;
      if (window.innerWidth < 1024) {
        parallaxEls.forEach((el) => el.style.setProperty('--py', '0px'));
        return;
      }

      const vh = window.innerHeight || document.documentElement.clientHeight;
      const vhCenter = vh * 0.5;

      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;
        // Skip far off-screen items to keep scroll ultra-light
        if (rect.bottom < -vh || rect.top > vh * 2) return;

        const speed = parseFloat(el.getAttribute('data-parallax')) || -0.1;
        const elCenter = rect.top + rect.height * 0.5;
        const delta = elCenter - vhCenter;
        const rawOffset = delta * speed;
        const clamped = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, rawOffset));
        el.style.setProperty('--py', `${clamped.toFixed(2)}px`);
      });
    };

    const requestParallaxTick = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', requestParallaxTick, { passive: true });
    window.addEventListener('resize', requestParallaxTick, { passive: true });
    requestParallaxTick();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initFaqAccordions();
  initModals();
  applyLanguage(detectInitialLang());
  initScrollMotion();
});
