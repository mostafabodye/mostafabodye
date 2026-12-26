import { getAssetUrl } from '../utils/assets';

// Priority featured projects (shown first, seamlessly integrated with full portfolio)
const ourFlagshipProjects = [
  // ── Winch & Roadside Assistance Websites ──
  {
    id: "winch-awlad-hegazy",
    section: "winch",
    title: "ونش إنقاذ أولاد حجازي",
    titleEn: "Awlad Hegazy Winch",
    url: "https://winchawladhegazy.com/",
    image: getAssetUrl("/assets/images/clients/winch-awlad-hegazy-og.webp"),
    country: "مصر 🇪🇬"
  },
  {
    id: "winch-elsaeed",
    section: "winch",
    title: "ونش السعيد طه للإنقاذ السريع",
    titleEn: "El Saeed Taha Winch",
    url: "https://elsaeedwinch.com/",
    image: getAssetUrl("/assets/images/clients/winch-elsaeed.webp"),
    country: "مصر 🇪🇬"
  },
  {
    id: "winch-elgalaba",
    section: "winch",
    title: "ونش الغلابة لإنقاذ السيارات",
    titleEn: "Winch El Ghalaba",
    url: "https://winchelgalaba.com/",
    image: getAssetUrl("/assets/images/clients/winch-elgalaba.jpg"),
    country: "مصر 🇪🇬"
  },
  {
    id: "winch-mostashar",
    section: "winch",
    title: "ونش إنقاذ المستشار",
    titleEn: "El Mostashar Winch",
    url: "https://winch-enqaz.com/",
    image: getAssetUrl("/assets/images/winch_mostashar_real.png"),
    country: "مصر 🇪🇬"
  },
  {
    id: "winch-saeed-walaa",
    section: "winch",
    title: "ونش السعيد ولعة للإنقاذ",
    titleEn: "El Saeed Walaa Winch",
    url: "https://winch-elsaeed-walaa.sydwlh31.workers.dev/",
    image: getAssetUrl("/assets/images/clients/winch-saeed-walaa.jpg"),
    country: "مصر 🇪🇬"
  },
  {
    id: "winch-alisoker",
    section: "winch",
    title: "ونش علي سكر لإنقاذ السيارات",
    titleEn: "Ali Soker Winch",
    url: "https://www.alisokerwinch.com/",
    image: getAssetUrl("/assets/images/clients/winch-alisoker.jpg"),
    country: "مصر 🇪🇬"
  },
  {
    id: "winch-magdy-elharby",
    section: "winch",
    title: "ونش إنقاذ مجدي الحربي",
    titleEn: "Magdy Elharby Winch",
    url: "https://winchmagdyelharby.com/",
    image: getAssetUrl("/assets/images/clients/winch-magdy.jpg"),
    country: "مصر 🇪🇬"
  },
  {
    id: "winch-rashed",
    section: "winch",
    title: "ونش إنقاذ راشد",
    titleEn: "Rashed Winch",
    url: "https://winchrashed.com/",
    image: getAssetUrl("/assets/images/clients/winch-rashed.jpg"),
    country: "مصر 🇪🇬"
  },
  {
    id: "winch-shorouk",
    section: "winch",
    title: "ونش الشروق والتجمع",
    titleEn: "El Shorouk Winch",
    url: "https://wenshenqazz.com/",
    image: getAssetUrl("/assets/images/winch_shorouk_real.jpg"),
    country: "مصر 🇪🇬"
  },
  // ── البيت اللامع والمجال الأمن ──
  {
    id: "albayt-ellam3",
    section: "companies",
    title: "شركة البيت اللامع بحفر الباطن",
    titleEn: "Al Bayt El Lam3 KSA",
    url: "https://albayt-ellam3.com/",
    image: getAssetUrl("/assets/images/clients/albayt-ellam3.jpg"),
    country: "السعودية 🇸🇦"
  },
  {
    id: "almajal-safety",
    section: "companies",
    title: "مؤسسة المجال الأمن للسلامة ومكافحة الحريق",
    titleEn: "Almajal Safety & Fire Systems",
    url: "https://almajal-safety.com/",
    image: getAssetUrl("/assets/images/almajal_hero.webp"),
    country: "السعودية 🇸🇦"
  },
  // ── مشاريع البورتفوليو السابقة ──
  {
    id: "old-modir-syana",
    section: "companies",
    title: "موقع مدير الصيانة المعتمد",
    titleEn: "Certified Maintenance Platform",
    url: "https://mustafaabdelsalam49-arch.github.io/project-1-/index.html",
    image: getAssetUrl("/assets/images/modir_syana_preview.webp"),
    country: "مصر 🇪🇬"
  },
  {
    id: "old-am-systems",
    section: "systems",
    title: "منصة برامج الويندوز المكتبية والأنظمة",
    titleEn: "AM Windows Systems & POS",
    url: "https://wa.me/201098174992",
    image: getAssetUrl("/assets/images/studio-mockup.jpg"),
    country: "مصر 🇪🇬"
  },
  {
    id: "old-round-ksa",
    section: "tourism",
    title: "حملة راوند السعودية للسياحة",
    titleEn: "Round KSA Travel Campaign",
    url: "https://wa.me/201098174992",
    image: getAssetUrl("/assets/images/campaign_round_ksa_1.jpg"),
    country: "السعودية 🇸🇦"
  },
  {
    id: "old-mirage-hills",
    section: "realestate",
    title: "كمبوند ميراج هيلز الفاخر",
    titleEn: "Mirage Hills Compound",
    url: "https://wa.me/201098174992",
    image: getAssetUrl("/assets/images/campaign_mirage_hills_1.png"),
    country: "مصر 🇪🇬"
  },
  {
    id: "old-spiro-spathis",
    section: "ecommerce",
    title: "استراتيجية نمو سبيرو سباتس",
    titleEn: "Spiro Spathis Growth Campaign",
    url: "https://wa.me/201098174992",
    image: getAssetUrl("/assets/images/campaign_spiro_spathis_clean.png"),
    country: "مصر 🇪🇬"
  },
  {
    id: "old-kulud-pharmacy",
    section: "medical",
    title: "حملة تطبيق صيدليات خلود",
    titleEn: "Kulud Pharmacy App",
    url: "https://wa.me/201098174992",
    image: getAssetUrl("/assets/images/campaign_kulud_1.png"),
    country: "مصر 🇪🇬"
  },
  {
    id: "old-labeeb-dining",
    section: "ecommerce",
    title: "حملة مطعم لبيب اللبناني",
    titleEn: "Labeeb Lebanese Dining",
    url: "https://wa.me/201098174992",
    image: getAssetUrl("/assets/images/campaign_labeeb_1.png"),
    country: "مصر 🇪🇬"
  },
  {
    id: "old-balligho-quran",
    section: "courses",
    title: "بَلِّغُوا عَنِّي وَلَوْ آيَة",
    titleEn: "Balligho Quran 3D Reels",
    url: "https://www.facebook.com/profile.php?id=61579408292383",
    image: getAssetUrl("/assets/images/balligho_quran_gold_coin.jpg"),
    country: "مصر 🇪🇬"
  },
  {
    id: "old-ai-videos",
    section: "systems",
    title: "استوديو الفيديوهات بالذكاء الاصطناعي 4K",
    titleEn: "AM AI 4K Video Studio",
    url: "https://wa.me/201098174992",
    image: getAssetUrl("/assets/images/poster_haduta_1.jpg"),
    country: "مصر 🇪🇬"
  },
  {
    id: "old-cyber-defense",
    section: "systems",
    title: "تأمين المواقع والأمن السيبراني",
    titleEn: "Cyber Defense & WAF",
    url: "https://wa.me/201098174992",
    image: getAssetUrl("/assets/images/cyber-command-center.jpg"),
    country: "مصر 🇪🇬"
  }
];

// 2. EXISTING ENTERPRISE PROJECTS (SORTED: KSA -> UAE/DUBAI -> EGYPT)
const rawEnterpriseProjects = [
  {
    "id": "elkady-auto",
    "section": "winch",
    "title": "مجموعة القاضي للسيارات",
    "titleEn": "Elkady Auto",
    "url": "https://elkadyauto.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-elkadyauto-2025-12-16-04_11_15-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "euro-motors",
    "section": "winch",
    "title": "يورو موتورز للمحركات",
    "titleEn": "Euro Motors Hub",
    "url": "https://euromotorshub.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-euromotorshub-2025-12-16-04_13_04-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "hala-auto",
    "section": "winch",
    "title": "هلا أوتو لصيانة السيارات",
    "titleEn": "Hala Auto",
    "url": "https://halaauto.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-halaauto-2025-12-16-04_14_02-1-scaled.webp",
    "country": "السعودية 🇸🇦"
  },
  {
    "id": "sanad-legal",
    "section": "legal",
    "title": "منصة سَنَد للتكنولوجيا القانونية",
    "titleEn": "Sanad LegalTech Platform",
    "url": "https://sanad-legal.eg/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-zorexcallers-2025-12-16-04_15_22-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "egylaw-site",
    "section": "legal",
    "title": "منصة إيجي لو للأحوال المدنية",
    "titleEn": "EgyLaw Services",
    "url": "https://www.egylaw.site/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-valeriafx-2025-12-14-17_03_21-min-scaled.png",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "sanad-contracts",
    "section": "legal",
    "title": "محرك سَنَد للعقود الذكية",
    "titleEn": "Sanad Smart Contracts",
    "url": "https://sanad-legal.eg/contracts",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/digitology.co_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "mostashar-arbitration",
    "section": "legal",
    "title": "مجموعة المستشار والتحكيم الدولي",
    "titleEn": "El Mostashar Law Group",
    "url": "https://mostashar-law.eg/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/torjoman.com_-min-scaled.png",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "oud-andalus",
    "section": "ecommerce",
    "title": "عود الأندلس للعطور الفاخرة",
    "titleEn": "Oud Al-Andalus Fragrances",
    "url": "https://oud-andalus.sa/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-elitehousespa-sa-2025-12-16-04_16_11-1-scaled.webp",
    "country": "السعودية 🇸🇦"
  },
  {
    "id": "proj-16",
    "section": "companies",
    "title": "Fawry",
    "titleEn": "Fawry",
    "url": "https://www.fawry.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-fawry-2025-12-14-17_11_05-min-scaled.png",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-17",
    "section": "companies",
    "title": "Torjoman",
    "titleEn": "Torjoman",
    "url": "https://torjoman.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/torjoman.com_-min-scaled.png",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-18",
    "section": "companies",
    "title": "Valeriafx",
    "titleEn": "Valeriafx",
    "url": "https://valeriafx.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-valeriafx-2025-12-14-17_03_21-min-scaled.png",
    "country": "دولي 🌐"
  },
  {
    "id": "proj-19",
    "section": "companies",
    "title": "Digitology",
    "titleEn": "Digitology",
    "url": "https://digitology.co/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/digitology.co_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-20",
    "section": "companies",
    "title": "Yaddly",
    "titleEn": "Yaddly",
    "url": "https://yaddly.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/yaddly.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-21",
    "section": "companies",
    "title": "Fg Studio",
    "titleEn": "Fg Studio",
    "url": "https://f-g-studio.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-f-g-studio-2025-12-14-03_50_34-min-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-22",
    "section": "companies",
    "title": "Null Safety",
    "titleEn": "Null Safety",
    "url": "https://null-safety.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/null-safety.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-23",
    "section": "companies",
    "title": "360thru",
    "titleEn": "360thru",
    "url": "https://www.360thru.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-360thru-2025-12-16-04_13_25-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-24",
    "section": "companies",
    "title": "Zorex",
    "titleEn": "Zorex",
    "url": "https://zorexcallers.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-zorexcallers-2025-12-16-04_15_22-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-25",
    "section": "companies",
    "title": "Elite Spa",
    "titleEn": "Elite Spa",
    "url": "https://elitehousespa.sa/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-elitehousespa-sa-2025-12-16-04_16_11-1-scaled.webp",
    "country": "السعودية 🇸🇦"
  },
  {
    "id": "proj-26",
    "section": "companies",
    "title": "elkadyauto",
    "titleEn": "elkadyauto",
    "url": "https://elkadyauto.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-elkadyauto-2025-12-16-04_11_15-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-27",
    "section": "companies",
    "title": "euromotors",
    "titleEn": "euromotors",
    "url": "https://euromotorshub.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-euromotorshub-2025-12-16-04_13_04-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-28",
    "section": "companies",
    "title": "halaauto",
    "titleEn": "halaauto",
    "url": "https://halaauto.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-halaauto-2025-12-16-04_14_02-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-29",
    "section": "companies",
    "title": "kaya",
    "titleEn": "kaya",
    "url": "https://kaya-eg.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-kaya-eg-2025-12-16-04_12_41-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-30",
    "section": "companies",
    "title": "idea",
    "titleEn": "idea",
    "url": "https://idea-adv.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-idea-adv-2025-12-16-04_14_23-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-31",
    "section": "companies",
    "title": "mawhbah",
    "titleEn": "mawhbah",
    "url": "https://mawhbah.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-mawhbah-2025-12-16-04_17_10-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-32",
    "section": "companies",
    "title": "Qf-filters",
    "titleEn": "Qf-filters",
    "url": "https://Qf-filters.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-qf-filters-2025-12-16-04_14_49-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-33",
    "section": "companies",
    "title": "adqora",
    "titleEn": "adqora",
    "url": "https://adqora.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-adqora-2025-12-16-04_15_47-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-34",
    "section": "companies",
    "title": "drahmed",
    "titleEn": "drahmed",
    "url": "https://drahmedmohamed.online/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-drahmedmohamed-online-2025-12-16-04_16_35-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-35",
    "section": "companies",
    "title": "mrsm",
    "titleEn": "mrsm",
    "url": "https://mrsm-eg.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-mrsm-eg-2025-12-16-04_13_46-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-36",
    "section": "ecommerce",
    "title": "Nordstorm",
    "titleEn": "Nordstorm",
    "url": "https://www.nordstrom.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/www.nordstrom.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-37",
    "section": "ecommerce",
    "title": "Mazajkoom",
    "titleEn": "Mazajkoom",
    "url": "https://mazajkoom.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-mazajkoom-2025-12-13-14_44_29-min-scaled.webp",
    "country": "السعودية 🇸🇦"
  },
  {
    "id": "proj-38",
    "section": "ecommerce",
    "title": "aurenz0",
    "titleEn": "aurenz0",
    "url": "https://aurenz0.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-aurenz0-2025-12-17-02_20_05-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-39",
    "section": "ecommerce",
    "title": "Alraqistore",
    "titleEn": "Alraqistore",
    "url": "https://alraqistore.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/alraqistore.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-40",
    "section": "ecommerce",
    "title": "Avens Cos",
    "titleEn": "Avens Cos",
    "url": "https://talafashions.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/talafashions.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-41",
    "section": "ecommerce",
    "title": "Stand4",
    "titleEn": "Stand4",
    "url": "https://www.stand4socks.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/stand.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-42",
    "section": "ecommerce",
    "title": "organix",
    "titleEn": "organix",
    "url": "https://organix-eg.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-organix-eg-2025-12-17-02_05_09-1.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-43",
    "section": "ecommerce",
    "title": "moon cos",
    "titleEn": "moon cos",
    "url": "https://moon-cosmetics.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-moon-cosmetics-2025-12-17-02_32_32-1-scaled.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-44",
    "section": "ecommerce",
    "title": "vogo",
    "titleEn": "vogo",
    "url": "https://vogo.family",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-en-vogo-family-2025-12-17-02_18_37-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-45",
    "section": "ecommerce",
    "title": "phantom",
    "titleEn": "phantom",
    "url": "https://phantomegypt.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-phantomegypt-2025-12-17-01_54_50-1-scaled.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-46",
    "section": "ecommerce",
    "title": "tamara",
    "titleEn": "tamara",
    "url": "https://tamaravogue.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-tamaravogue-2025-12-17-02_28_12-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-47",
    "section": "ecommerce",
    "title": "superfood",
    "titleEn": "superfood",
    "url": "https://superfood.qodeinteractive.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-superfood-qodeinteractive-2025-12-17-02_01_43-1-scaled.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-48",
    "section": "ecommerce",
    "title": "sindbadstore",
    "titleEn": "sindbadstore",
    "url": "https://uae.sindbadstore.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-uae-sindbadstore-2025-12-17-02_29_31-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-49",
    "section": "ecommerce",
    "title": "apexeg",
    "titleEn": "apexeg",
    "url": "https://apexeg.shop/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-apexeg-shop-2025-12-17-02_42_45-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-50",
    "section": "ecommerce",
    "title": "b2me-store",
    "titleEn": "b2me-store",
    "url": "https://b2me-store.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-b2me-store-2025-12-17-02_26_18-1-scaled.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-51",
    "section": "ecommerce",
    "title": "reserve",
    "titleEn": "reserve",
    "url": "https://reservenaturally.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-reservenaturally-2025-12-17-02_14_36-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-52",
    "section": "ecommerce",
    "title": "deluce",
    "titleEn": "deluce",
    "url": "https://delucestore.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-delucestore-2025-12-17-02_24_25-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-53",
    "section": "ecommerce",
    "title": "Jude",
    "titleEn": "Jude",
    "url": "https://judeofficial.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/jude.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-54",
    "section": "ecommerce",
    "title": "jadeitecoffee",
    "titleEn": "jadeitecoffee",
    "url": "https://jadeitecoffee.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-jadeitecoffee-en-2025-12-17-01_52_07-1-scaled.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-55",
    "section": "ecommerce",
    "title": "ryefal",
    "titleEn": "ryefal",
    "url": "https://ryefal.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-ryefal-2025-12-17-01_57_23-1-scaled.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-56",
    "section": "ecommerce",
    "title": "alfairozz",
    "titleEn": "alfairozz",
    "url": "https://alfairozz.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-alfairozz-2025-12-17-01_59_01-1-scaled.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-57",
    "section": "ecommerce",
    "title": "laurenabaya",
    "titleEn": "laurenabaya",
    "url": "https://laurenabaya.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-laurenabaya-2025-12-17-02_11_14-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-58",
    "section": "ecommerce",
    "title": "tuwaiqabaya",
    "titleEn": "tuwaiqabaya",
    "url": "https://tuwaiqabaya.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-tuwaiqabaya-2025-12-17-02_17_11-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-59",
    "section": "courses",
    "title": "simplesquash",
    "titleEn": "simplesquash",
    "url": "https://simplesquash.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-simplesquash-2025-12-17-02_55_02-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-60",
    "section": "courses",
    "title": "Ulum alazhar",
    "titleEn": "Ulum alazhar",
    "url": "https://ulumalazhar.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/ulumalazhar.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-61",
    "section": "courses",
    "title": "ICompass",
    "titleEn": "ICompass",
    "url": "https://icompass.academy/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/icompass.academy_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-62",
    "section": "courses",
    "title": "Brain Academy",
    "titleEn": "Brain Academy",
    "url": "https://www.brainwarevault.com/brainware-academy/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/www.brainwarevault.com_brainware-academy_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-63",
    "section": "courses",
    "title": "thefinaceer",
    "titleEn": "thefinaceer",
    "url": "https://thefinaceer.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-thefinaceer-2025-12-17-02_53_34-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-64",
    "section": "courses",
    "title": "tceqacademy",
    "titleEn": "tceqacademy",
    "url": "http://tceqacademy.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-tceqacademy-2025-12-17-02_51_48-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-65",
    "section": "courses",
    "title": "brightvision",
    "titleEn": "brightvision",
    "url": "https://brightvision-og.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-brightvision-og-2025-12-17-02_50_33-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-66",
    "section": "courses",
    "title": "mishkah",
    "titleEn": "mishkah",
    "url": "https://mishkahacademy.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-mishkahacademy-2025-12-17-02_49_53-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-67",
    "section": "courses",
    "title": "elbabley",
    "titleEn": "elbabley",
    "url": "https://elbabley.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-elbabley-2025-12-17-02_49_15-1.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-68",
    "section": "courses",
    "title": "neompt",
    "titleEn": "neompt",
    "url": "https://neompt.org/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-neompt-org-2025-12-17-02_48_33-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-69",
    "section": "systems",
    "title": "Kayan",
    "titleEn": "Kayan",
    "url": "https://kayan.soultech.ae/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/kayan.soultech.ae_-min-scaled.webp",
    "country": "الإمارات 🇦🇪"
  },
  {
    "id": "proj-70",
    "section": "systems",
    "title": "alasdoun",
    "titleEn": "alasdoun",
    "url": "https://www.alsaadoun.com.sa/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/www.alsaadoun.com_.sa_-min.webp",
    "country": "السعودية 🇸🇦"
  },
  {
    "id": "proj-71",
    "section": "systems",
    "title": "Intelligent",
    "titleEn": "Intelligent",
    "url": "https://intelligent-experts.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/intelligent-experts.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-72",
    "section": "systems",
    "title": "Albtran",
    "titleEn": "Albtran",
    "url": "https://www.albtran-eg.com/en/home/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/www.albtran-eg.com_en_home_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-73",
    "section": "systems",
    "title": "ritsol",
    "titleEn": "ritsol",
    "url": "https://ritsol.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-ritsol-2025-12-17-04_57_30-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-74",
    "section": "medical",
    "title": "elaiada",
    "titleEn": "elaiada",
    "url": "https://elaiada.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-elaiada-2025-12-17-05_02_03-1-scaled.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-75",
    "section": "medical",
    "title": "frontier",
    "titleEn": "frontier",
    "url": "https://frontiervascular.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/frontiervascular.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-76",
    "section": "medical",
    "title": "endoscope",
    "titleEn": "endoscope",
    "url": "https://endoscopeegypt.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/endoscopeegypt.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-77",
    "section": "medical",
    "title": "smilehome",
    "titleEn": "smilehome",
    "url": "https://smilehomeclinics.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/smilehomeclinics.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-78",
    "section": "medical",
    "title": "drmohamed",
    "titleEn": "drmohamed",
    "url": "https://drmohamedkarim.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/drmohamedkarim.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-79",
    "section": "medical",
    "title": "dramgad",
    "titleEn": "dramgad",
    "url": "https://dramgadfarouk.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/dramgadfarouk.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-80",
    "section": "medical",
    "title": "mohamed",
    "titleEn": "mohamed",
    "url": "https://mohamedelghanam.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/mohamedelghanam.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-81",
    "section": "medical",
    "title": "silvermed",
    "titleEn": "silvermed",
    "url": "https://silvermed.co/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/silvermed.co_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-82",
    "section": "news",
    "title": "hashtaq1",
    "titleEn": "hashtaq1",
    "url": "https://hashtaq1.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/hashtaq1.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-83",
    "section": "news",
    "title": "mnsht",
    "titleEn": "mnsht",
    "url": "https://mnsht.net/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-mnsht-net-2025-12-17-05_02_32-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-84",
    "section": "news",
    "title": "152media",
    "titleEn": "152media",
    "url": "https://152media.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-152media-2025-12-17-05_03_24-1.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-85",
    "section": "tourism",
    "title": "Classical Travel",
    "titleEn": "Classical Travel",
    "url": "https://classical.travel/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/classical.travel_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-86",
    "section": "tourism",
    "title": "Coral divers",
    "titleEn": "Coral divers",
    "url": "https://www.3p-technology.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/www.3p-technology.com_-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-87",
    "section": "tourism",
    "title": "kenzly",
    "titleEn": "kenzly",
    "url": "https://kenzly.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-kenzly-2025-12-17-05_04_12-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-88",
    "section": "tourism",
    "title": "sunmarine",
    "titleEn": "sunmarine",
    "url": "https://www.egyptsunmarine.com",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-egyptsunmarine-en-2025-12-17-05_05_01-1-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-89",
    "section": "tourism",
    "title": "3well",
    "titleEn": "3well",
    "url": "https://3well.online/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/3well.jpg",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-90",
    "section": "sports",
    "title": "aljabalain FC",
    "titleEn": "aljabalain FC",
    "url": "https://aljabalainfc.sa/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/aljabalainfc.sa_-min-scaled.webp",
    "country": "السعودية 🇸🇦"
  },
  {
    "id": "proj-91",
    "section": "sports",
    "title": "aasnonline",
    "titleEn": "aasnonline",
    "url": "https://aasnonline.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/aasnonline.com_-2-min-scaled.webp",
    "country": "مصر 🇪🇬"
  },
  {
    "id": "proj-92",
    "section": "sports",
    "title": "falcon",
    "titleEn": "falcon",
    "url": "https://falconacademyuae.com/",
    "image": "https://abdallah-mohamed.dev/wp-content/uploads/2025/12/screencapture-falconacademyuae-2025-12-17-05_06_53-1.webp",
    "country": "الإمارات 🇦🇪"
  }
];

function getCountryRank(item) {
  const c = (item.country || '').toLowerCase();
  const u = (item.url || '').toLowerCase();
  if (c.includes('سعود') || u.includes('.sa')) return 1; // السعودية أولاً
  if (c.includes('إمارات') || c.includes('دبي') || u.includes('.ae') || u.includes('uae') || u.includes('dubai')) return 2; // دبي والإمارات ثانياً
  return 3; // مصر في الآخر
}

const normalizedOtherProjects = rawEnterpriseProjects.map((item) => {
  const u = (item.url || '').toLowerCase();
  if (u.includes('.ae') || u.includes('uae') || u.includes('dubai')) {
    return { ...item, country: 'الإمارات 🇦🇪' };
  }
  return item;
});

const sortedOtherProjects = [...normalizedOtherProjects].sort(
  (a, b) => getCountryRank(a) - getCountryRank(b)
);

export const enterpriseProjects = [
  ...ourFlagshipProjects,
  ...sortedOtherProjects
];
