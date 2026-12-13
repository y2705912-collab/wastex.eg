const WORLD_LANGUAGES = [
  { code: "ar", label: "العربية (AR)", rtl: true },
  { code: "en", label: "English (EN)", rtl: false },
  { code: "fr", label: "Français (FR)", rtl: false },
  { code: "de", label: "Deutsch (DE)", rtl: false },
  { code: "es", label: "Español (ES)", rtl: false }
];

const UI_STRINGS = {
  ar: {
    pageTitle: "WasteX | سوق تداول المخلفات وإعادة التدوير",
    homeBtn: "الرئيسية",
    tickerBadge: "● أسعار السوق مباشرة",
    pricesTitle: "📊 مؤشر أسعار المخلفات المباشر (تحديث تلقائي)",
    lastUpdated: "آخر تحديث:",
    tabSell: "🏷️ قائمة البيع",
    tabBuy: "🛒 قائمة الشراء",
    catAll: "جميع التصنيفات (معدنية وغير معدنية)",
    catMetal: "🔩 مخلفات معدنية",
    catNonMetal: "📦 مخلفات غير معدنية",
    govAll: "جميع محافظات مصر",
    allTypesOpt: "الكل (بيع وشراء)",
    sellOnlyOpt: "معروض للبيع",
    buyOnlyOpt: "مطلوب للشراء",
    offersBtn: "عروض التفاوض",
    metalsPageBtn: "🔩 قوائم المعادن",
    nonMetalsPageBtn: "📦 غير معدنية",
    metalsPageTitle: "🔩 قوائم المواد المعدنية",
    metalsPageSub: "حديد خردة، نحاس، ألومنيوم، ومعادن مصنعة في صفحة مستقلة",
    nonMetalsPageTitle: "📦 قوائم المواد غير المعدنية",
    nonMetalsPageSub: "بلاستيك PET، كرتون دشت، ورق، وزجاج في صفحة مستقلة",
    createAccBtn: "👤 إنشاء حساب (بيع أو شراء)",
    addAdBtn: "➕ أضف إعلانك",
    createAdBtn: "➕ إنشاء إعلان",
    logoutBtn: "تسجيل الخروج",
    sellTag: "للبيع",
    buyTag: "مطلوب للشراء",
    qtyLabel: "الكمية:",
    detailsBtn: "التفاصيل والتفاوض",
    openNewTabBtn: "فتح في تاب جديد ↗",
    offersModalTitle: "🤝 قائمة عروض التفاوض والطلبات",
    noOffers: "لا توجد عروض تفاوض مضافة حالياً.",
    noAdsTitle: "لا توجد إعلانات مطابقة حالياً",
    noAdsDesc: "جرّب تغيير فلتر المحافظة أو التصنيف، أو أضف إعلاناً جديداً.",
    metalBadge: "معدني",
    nonMetalBadge: "غير معدني",
    authModalTitle: "👤 إنشاء حساب جديد (للبيع أو للشراء)",
    lblAccType: "نوع الحساب",
    roleSellerHtml: '🏷️ حساب للبيع<br><small style="font-weight:400;">لديّ مخلفات وأرغب في بيعها</small>',
    roleBuyerHtml: '🛒 حساب للشراء<br><small style="font-weight:400;">مصنع أو تاجر يبحث عن خامات</small>',
    lblUserName: "الاسم أو اسم الشركة",
    phUserName: "مثال: شركة النيل لإعادة التدوير",
    lblUserPhone: "رقم الهاتف أو واتساب",
    lblUserGov: "المحافظة",
    btnSaveAcc: "حفظ الحساب والمتابعة",
    createAdTitle: "➕ إنشاء إعلان جديد",
    lblAdType: "نوع الإعلان",
    optTypeSell: "عرض للبيع",
    optTypeBuy: "طلب شراء",
    lblAdCat: "تصنيف المخلفات",
    lblAdTitle: "عنوان الإعلان ونوع الخامة",
    phAdTitle: "مثال: 3 أطنان نحاس أحمر أو بلاستيك PET مكبوس",
    lblAdQty: "الكمية",
    phAdQty: "مثال: 2 طن أو 500 كجم",
    lblAdPrice: "السعر المعروض (ج.م)",
    phAdPrice: "مثال: 18,500 ج.م / طن",
    lblAdGov: "المحافظة",
    lblAdArea: "الموقع بالتفصيل (المدينة أو المنطقة)",
    phAdArea: "مثال: المنطقة الصناعية - العاشر من رمضان",
    lblAdImgs: "صور المخلفات (يمكنك اختيار أكثر من صورة)",
    btnPublishAd: "نشر الإعلان الآن",
    negotiateTitle: "💬 تقديم عرض سعر أو التفاوض",
    lblOfferPrice: "السعر المقترح (ج.م)",
    phOfferPrice: "مثال: 18,000 ج.م / طن",
    lblOfferQty: "الكمية المطلوبة",
    lblOfferNote: "ملاحظات أو شروط الاستلام",
    phOfferNote: "مثال: الاستلام والدفع الفوري من الموقع",
    btnSendOffer: "إرسال العرض وحفظه في العروض",
    currency: "ج.م",
    materials: {
      1: { name: "نحاس أحمر خردة", unit: "كجم" },
      2: { name: "حديد خردة ثقيل", unit: "طن" },
      3: { name: "ألومنيوم خردة جاف", unit: "كجم" },
      4: { name: "بلاستيك PET شفاف", unit: "طن" },
      5: { name: "كرتون مضغوط (دشت)", unit: "طن" },
      6: { name: "زجاج مكسور مفرز", unit: "طن" }
    }
  },
  en: {
    pageTitle: "WasteX | Scrap & Recycling Trading Marketplace",
    homeBtn: "Home",
    tickerBadge: "● LIVE MARKET PRICES",
    pricesTitle: "📊 Live Scrap & Waste Index (Auto-Update)",
    lastUpdated: "Last updated:",
    tabSell: "🏷️ Sell List",
    tabBuy: "🛒 Buy List",
    catAll: "All Categories (Metal & Non-Metal)",
    catMetal: "🔩 Metal Waste",
    catNonMetal: "📦 Non-Metal Waste",
    govAll: "All Egypt Governorates",
    allTypesOpt: "All (Sell & Buy)",
    sellOnlyOpt: "For Sale",
    buyOnlyOpt: "Wanted to Buy",
    offersBtn: "Negotiation Offers",
    metalsPageBtn: "🔩 Metals Page",
    nonMetalsPageBtn: "📦 Non-Metals",
    metalsPageTitle: "🔩 Metal Waste Listings",
    metalsPageSub: "Scrap iron, copper, aluminum, and processed metals on a dedicated page",
    nonMetalsPageTitle: "📦 Non-Metal Waste Listings",
    nonMetalsPageSub: "PET plastic, compressed cardboard, paper, and glass on a dedicated page",
    createAccBtn: "👤 Create Account (Sell / Buy)",
    addAdBtn: "➕ Post Ad",
    createAdBtn: "➕ Create Ad",
    logoutBtn: "Logout",
    sellTag: "FOR SALE",
    buyTag: "WANTED TO BUY",
    qtyLabel: "Qty:",
    detailsBtn: "Details & Offer",
    openNewTabBtn: "New Tab ↗",
    offersModalTitle: "🤝 Negotiation Offers & Requests",
    noOffers: "No negotiation offers added yet.",
    noAdsTitle: "No matching listings found",
    noAdsDesc: "Try changing the governorate or category filter, or post a new listing.",
    metalBadge: "Metal",
    nonMetalBadge: "Non-Metal",
    authModalTitle: "👤 Create New Account (Sell or Buy)",
    lblAccType: "Account Type",
    roleSellerHtml: '🏷️ Seller Account<br><small style="font-weight:400;">I have scrap/waste to sell</small>',
    roleBuyerHtml: '🛒 Buyer Account<br><small style="font-weight:400;">Factory / Trader looking for materials</small>',
    lblUserName: "Full Name or Company Name",
    phUserName: "e.g. Nile Recycling Co.",
    lblUserPhone: "Phone / WhatsApp Number",
    lblUserGov: "Governorate",
    btnSaveAcc: "Save Account & Continue",
    createAdTitle: "➕ Create New Listing",
    lblAdType: "Listing Type",
    optTypeSell: "For Sale",
    optTypeBuy: "Wanted to Buy",
    lblAdCat: "Waste Category",
    lblAdTitle: "Listing Title & Material Type",
    phAdTitle: "e.g. 3 Tons Copper Scrap or Baled PET Plastic",
    lblAdQty: "Quantity",
    phAdQty: "e.g. 2 Tons / 500 Kg",
    lblAdPrice: "Offered Price (EGP)",
    phAdPrice: "e.g. 18,500 EGP / Ton",
    lblAdGov: "Governorate",
    lblAdArea: "Detailed Location (City / District)",
    phAdArea: "e.g. Industrial Zone - 10th of Ramadan",
    lblAdImgs: "Material Photos (Select one or more)",
    btnPublishAd: "Publish Listing Now",
    negotiateTitle: "💬 Submit Price Offer / Negotiate",
    lblOfferPrice: "Proposed Price (EGP)",
    phOfferPrice: "e.g. 18,000 EGP / Ton",
    lblOfferQty: "Quantity",
    lblOfferNote: "Notes or Pickup Terms",
    phOfferNote: "e.g. Cash on pickup within 48 hours",
    btnSendOffer: "Send Offer & Save",
    currency: "EGP",
    materials: {
      1: { name: "Red Copper Scrap", unit: "kg" },
      2: { name: "Heavy Iron Scrap", unit: "ton" },
      3: { name: "Dry Aluminum Scrap", unit: "kg" },
      4: { name: "Clear PET Plastic", unit: "ton" },
      5: { name: "Compressed Cardboard (OCC)", unit: "ton" },
      6: { name: "Sorted Cullet Glass", unit: "ton" }
    }
  },
  fr: {
    pageTitle: "WasteX | Place de Marché du Recyclage",
    homeBtn: "Accueil",
    tickerBadge: "● COURS EN DIRECT",
    pricesTitle: "📊 Indice des Déchets en Direct (Mise à jour auto)",
    lastUpdated: "Dernière mise à jour :",
    tabSell: "🏷️ Offres de Vente",
    tabBuy: "🛒 Demandes d'Achat",
    catAll: "Toutes Catégories (Métal & Non-Métal)",
    catMetal: "🔩 Déchets Métalliques",
    catNonMetal: "📦 Déchets Non Métalliques",
    govAll: "Tous les Gouvernorats d'Égypte",
    allTypesOpt: "Tout (Vente & Achat)",
    sellOnlyOpt: "À Vendre",
    buyOnlyOpt: "Recherché",
    offersBtn: "Offres de Négociation",
    metalsPageBtn: "🔩 Page Métaux",
    nonMetalsPageBtn: "📦 Non-Métaux",
    metalsPageTitle: "🔩 Annonces de Déchets Métalliques",
    metalsPageSub: "Ferraille, cuivre, aluminium et métaux triés sur une page dédiée",
    nonMetalsPageTitle: "📦 Annonces de Déchets Non Métalliques",
    nonMetalsPageSub: "Plastique PET, carton pressé, papier et verre sur une page dédiée",
    createAccBtn: "👤 Créer un Compte",
    addAdBtn: "➕ Publier",
    createAdBtn: "➕ Créer Annonce",
    logoutBtn: "Déconnexion",
    sellTag: "À VENDRE",
    buyTag: "RECHERCHÉ",
    qtyLabel: "Qté :",
    detailsBtn: "Détails & Offre",
    openNewTabBtn: "Nouvel onglet ↗",
    offersModalTitle: "🤝 Offres de Négociation",
    noOffers: "Aucune offre de négociation pour le moment.",
    noAdsTitle: "Aucune annonce correspondante",
    noAdsDesc: "Modifiez les filtres ou publiez une nouvelle annonce.",
    metalBadge: "Métal",
    nonMetalBadge: "Non-Métal",
    authModalTitle: "👤 Créer un Nouveau Compte",
    lblAccType: "Type de Compte",
    roleSellerHtml: '🏷️ Compte Vendeur<br><small style="font-weight:400;">J’ai des déchets à vendre</small>',
    roleBuyerHtml: '🛒 Compte Acheteur<br><small style="font-weight:400;">Usine / Négociant</small>',
    lblUserName: "Nom ou Entreprise",
    phUserName: "Ex : Société Nil Recyclage",
    lblUserPhone: "Téléphone / WhatsApp",
    lblUserGov: "Gouvernorat",
    btnSaveAcc: "Enregistrer et Continuer",
    createAdTitle: "➕ Créer une Nouvelle Annonce",
    lblAdType: "Type d'Annonce",
    optTypeSell: "À Vendre",
    optTypeBuy: "Demande d'Achat",
    lblAdCat: "Catégorie",
    lblAdTitle: "Titre de l'Annonce",
    phAdTitle: "Ex : 3 Tonnes de Cuivre ou Plastique PET",
    lblAdQty: "Quantité",
    phAdQty: "Ex : 2 Tonnes / 500 Kg",
    lblAdPrice: "Prix Proposé (EGP)",
    phAdPrice: "Ex : 18 500 EGP / Tonne",
    lblAdGov: "Gouvernorat",
    lblAdArea: "Lieu Détaillé (Ville / Zone)",
    phAdArea: "Ex : Zone Industrielle - 10 de Ramadan",
    lblAdImgs: "Photos des Matériaux",
    btnPublishAd: "Publier l'Annonce",
    negotiateTitle: "💬 Faire une Offre / Négocier",
    lblOfferPrice: "Prix Proposé (EGP)",
    phOfferPrice: "Ex : 18 000 EGP / Tonne",
    lblOfferQty: "Quantité",
    lblOfferNote: "Remarques",
    phOfferNote: "Ex : Paiement comptant à l'enlèvement",
    btnSendOffer: "Envoyer l'Offre",
    currency: "EGP",
    materials: {
      1: { name: "Cuivre Rouge", unit: "kg" },
      2: { name: "Ferraille Lourde", unit: "tonne" },
      3: { name: "Aluminium Sec", unit: "kg" },
      4: { name: "Plastique PET Clair", unit: "tonne" },
      5: { name: "Carton Compressé", unit: "tonne" },
      6: { name: "Verre Trié", unit: "tonne" }
    }
  },
  de: {
    pageTitle: "WasteX | Marktplatz für Recycling & Rohstoffe",
    homeBtn: "Start",
    tickerBadge: "● LIVE-MARKTPREISE",
    pricesTitle: "📊 Live-Abfallpreisindex (Auto-Update)",
    lastUpdated: "Zuletzt aktualisiert:",
    tabSell: "🏷️ Verkaufsliste",
    tabBuy: "🛒 Kaufliste",
    catAll: "Alle Kategorien (Metall & Nichtmetall)",
    catMetal: "🔩 Metallabfälle",
    catNonMetal: "📦 Nichtmetallabfälle",
    govAll: "Alle Gouvernements Ägyptens",
    allTypesOpt: "Alle (Verkauf & Kauf)",
    sellOnlyOpt: "Zu verkaufen",
    buyOnlyOpt: "Gesucht",
    offersBtn: "Verhandlungsangebote",
    metalsPageBtn: "🔩 Metallseite",
    nonMetalsPageBtn: "📦 Nichtmetalle",
    metalsPageTitle: "🔩 Metallabfall-Angebote",
    metalsPageSub: "Eisenschrott, Kupfer, Aluminium und Metalle auf einer eigenen Seite",
    nonMetalsPageTitle: "📦 Nichtmetall-Angebote",
    nonMetalsPageSub: "PET-Kunststoff, gepresste Pappe, Papier und Glas auf einer eigenen Seite",
    createAccBtn: "👤 Konto erstellen",
    addAdBtn: "➕ Anzeige aufgeben",
    createAdBtn: "➕ Anzeige erstellen",
    logoutBtn: "Abmelden",
    sellTag: "ZU VERKAUFEN",
    buyTag: "GESUCHT",
    qtyLabel: "Menge:",
    detailsBtn: "Details & Angebot",
    openNewTabBtn: "Neuer Tab ↗",
    offersModalTitle: "🤝 Verhandlungsangebote",
    noOffers: "Noch keine Verhandlungsangebote vorhanden.",
    noAdsTitle: "Keine passenden Angebote gefunden",
    noAdsDesc: "Filter ändern oder eine neue Anzeige erstellen.",
    metalBadge: "Metall",
    nonMetalBadge: "Nichtmetall",
    authModalTitle: "👤 Neues Konto erstellen",
    lblAccType: "Kontotyp",
    roleSellerHtml: '🏷️ Verkäuferkonto<br><small style="font-weight:400;">Ich möchte Abfälle verkaufen</small>',
    roleBuyerHtml: '🛒 Käuferkonto<br><small style="font-weight:400;">Fabrik / Händler</small>',
    lblUserName: "Name oder Firmenname",
    phUserName: "z. B. Nil Recycling GmbH",
    lblUserPhone: "Telefon / WhatsApp",
    lblUserGov: "Gouvernement",
    btnSaveAcc: "Konto speichern",
    createAdTitle: "➕ Neue Anzeige erstellen",
    lblAdType: "Anzeigentyp",
    optTypeSell: "Zu verkaufen",
    optTypeBuy: "Kaufgesuch",
    lblAdCat: "Kategorie",
    lblAdTitle: "Titel & Materialart",
    phAdTitle: "z. B. 3 Tonnen Kupferschrott oder PET-Kunststoff",
    lblAdQty: "Menge",
    phAdQty: "z. B. 2 Tonnen / 500 kg",
    lblAdPrice: "Angebotspreis (EGP)",
    phAdPrice: "z. B. 18.500 EGP / Tonne",
    lblAdGov: "Gouvernement",
    lblAdArea: "Genauer Standort (Stadt / Bezirk)",
    phAdArea: "z. B. Industriegebiet - 10. Ramadan",
    lblAdImgs: "Materialfotos hochladen",
    btnPublishAd: "Anzeige veröffentlichen",
    negotiateTitle: "💬 Preisangebot senden / Verhandeln",
    lblOfferPrice: "Vorgeschlagener Preis (EGP)",
    phOfferPrice: "z. B. 18.000 EGP / Tonne",
    lblOfferQty: "Menge",
    lblOfferNote: "Anmerkungen",
    phOfferNote: "z. B. Barzahlung bei Abholung",
    btnSendOffer: "Angebot senden",
    currency: "EGP",
    materials: {
      1: { name: "Rotkupferschrott", unit: "kg" },
      2: { name: "Schwerer Eisenschrott", unit: "Tonne" },
      3: { name: "Aluminiumschrott", unit: "kg" },
      4: { name: "Klares PET-Plastik", unit: "Tonne" },
      5: { name: "Gepresste Pappe", unit: "Tonne" },
      6: { name: "Sortiertes Altglas", unit: "Tonne" }
    }
  },
  es: {
    pageTitle: "WasteX | Mercado de Reciclaje y Residuos",
    homeBtn: "Inicio",
    tickerBadge: "● PRECIOS EN VIVO",
    pricesTitle: "📊 Índice de Residuos en Vivo (Auto-Actualización)",
    lastUpdated: "Última actualización:",
    tabSell: "🏷️ Lista de Venta",
    tabBuy: "🛒 Lista de Compra",
    catAll: "Todas las Categorías (Metal y No Metal)",
    catMetal: "🔩 Residuos Metálicos",
    catNonMetal: "📦 Residuos No Metálicos",
    govAll: "Todas las Gobernaciones de Egipto",
    allTypesOpt: "Todo (Venta y Compra)",
    sellOnlyOpt: "En Venta",
    buyOnlyOpt: "Se Compra",
    offersBtn: "Ofertas de Negociación",
    metalsPageBtn: "🔩 Página Metales",
    nonMetalsPageBtn: "📦 No Metales",
    metalsPageTitle: "🔩 Anuncios de Residuos Metálicos",
    metalsPageSub: "Chatarra de hierro, cobre, aluminio y metales en una página dedicada",
    nonMetalsPageTitle: "📦 Anuncios de Residuos No Metálicos",
    nonMetalsPageSub: "Plástico PET, cartón prensado, papel y vidrio en una página dedicada",
    createAccBtn: "👤 Crear Cuenta",
    addAdBtn: "➕ Publicar",
    createAdBtn: "➕ Crear Anuncio",
    logoutBtn: "Salir",
    sellTag: "EN VENTA",
    buyTag: "SE COMPRA",
    qtyLabel: "Cant.:",
    detailsBtn: "Detalles & Oferta",
    openNewTabBtn: "Nueva pestaña ↗",
    offersModalTitle: "🤝 Ofertas de Negociación",
    noOffers: "Aún no hay ofertas de negociación.",
    noAdsTitle: "No se encontraron anuncios",
    noAdsDesc: "Cambia los filtros o publica un nuevo anuncio.",
    metalBadge: "Metal",
    nonMetalBadge: "No Metal",
    authModalTitle: "👤 Crear Cuenta Nueva",
    lblAccType: "Tipo de Cuenta",
    roleSellerHtml: '🏷️ Cuenta de Vendedor<br><small style="font-weight:400;">Tengo residuos para vender</small>',
    roleBuyerHtml: '🛒 Cuenta de Comprador<br><small style="font-weight:400;">Fábrica / Comerciante</small>',
    lblUserName: "Nombre o Empresa",
    phUserName: "Ej.: Reciclajes del Nilo S.A.",
    lblUserPhone: "Teléfono / WhatsApp",
    lblUserGov: "Gobernación",
    btnSaveAcc: "Guardar Cuenta y Continuar",
    createAdTitle: "➕ Crear Nuevo Anuncio",
    lblAdType: "Tipo de Anuncio",
    optTypeSell: "En Venta",
    optTypeBuy: "Solicitud de Compra",
    lblAdCat: "Categoría",
    lblAdTitle: "Título y Tipo de Material",
    phAdTitle: "Ej.: 3 Toneladas de Cobre o Plástico PET",
    lblAdQty: "Cantidad",
    phAdQty: "Ej.: 2 Toneladas / 500 Kg",
    lblAdPrice: "Precio Ofrecido (EGP)",
    phAdPrice: "Ej.: 18,500 EGP / Tonelada",
    lblAdGov: "Gobernación",
    lblAdArea: "Ubicación Detallada (Ciudad / Zona)",
    phAdArea: "Ej.: Zona Industrial - 10 de Ramadán",
    lblAdImgs: "Fotos del Material",
    btnPublishAd: "Publicar Anuncio Ahora",
    negotiateTitle: "💬 Enviar Oferta / Negociar",
    lblOfferPrice: "Precio Propuesto (EGP)",
    phOfferPrice: "Ej.: 18,000 EGP / Tonelada",
    lblOfferQty: "Cantidad",
    lblOfferNote: "Notas o Condiciones",
    phOfferNote: "Ej.: Pago en efectivo al recoger",
    btnSendOffer: "Enviar Oferta",
    currency: "EGP",
    materials: {
      1: { name: "Chatarra de Cobre Rojo", unit: "kg" },
      2: { name: "Chatarra de Hierro Pesado", unit: "ton" },
      3: { name: "Aluminio Seco", unit: "kg" },
      4: { name: "Plástico PET Transparente", unit: "ton" },
      5: { name: "Cartón Prensado", unit: "ton" },
      6: { name: "Vidrio Clasificado", unit: "ton" }
    }
  }
};

const GOV_TRANSLATIONS = {
  "القاهرة": { en: "Cairo", fr: "Le Caire", de: "Kairo", es: "El Cairo" },
  "الجيزة": { en: "Giza", fr: "Gizeh", de: "Gizeh", es: "Guiza" },
  "الإسكندرية": { en: "Alexandria", fr: "Alexandrie", de: "Alexandria", es: "Alejandría" },
  "الدقهلية": { en: "Dakahlia", fr: "Dakahlieh", de: "Dakahlia", es: "Dakahlia" },
  "البحر الأحمر": { en: "Red Sea", fr: "Mer Rouge", de: "Rotes Meer", es: "Mar Rojo" },
  "البحيرة": { en: "Beheira", fr: "Beheira", de: "Beheira", es: "Beheira" },
  "الفيوم": { en: "Fayoum", fr: "Fayoum", de: "Fayum", es: "Fayum" },
  "الغربية": { en: "Gharbia", fr: "Gharbieh", de: "Gharbia", es: "Gharbia" },
  "الإسماعيلية": { en: "Ismailia", fr: "Ismaïlia", de: "Ismailia", es: "Ismailía" },
  "المنوفية": { en: "Monufia", fr: "Monufieh", de: "Monufia", es: "Monufia" },
  "المنيا": { en: "Minya", fr: "Minya", de: "Minya", es: "Minya" },
  "القليوبية": { en: "Qalyubia", fr: "Qalyoubieh", de: "Qalyubia", es: "Qalyubia" },
  "الوادي الجديد": { en: "New Valley", fr: "Nouvelle Vallée", de: "Neues Tal", es: "Nuevo Valle" },
  "السويس": { en: "Suez", fr: "Suez", de: "Suez", es: "Suez" },
  "أسوان": { en: "Aswan", fr: "Assouan", de: "Assuan", es: "Asuán" },
  "أسيوط": { en: "Assiut", fr: "Assiout", de: "Asyut", es: "Asiut" },
  "بني سويف": { en: "Beni Suef", fr: "Béni Suef", de: "Beni Suef", es: "Beni Suef" },
  "بورسعيد": { en: "Port Said", fr: "Port-Saïd", de: "Port Said", es: "Puerto Saíd" },
  "دمياط": { en: "Damietta", fr: "Damiette", de: "Damiette", es: "Damieta" },
  "الشرقية": { en: "Sharqia", fr: "Charqieh", de: "Scharqia", es: "Sharqia" },
  "جنوب سيناء": { en: "South Sinai", fr: "Sinaï Sud", de: "Süd-Sinai", es: "Sinaí del Sur" },
  "كفر الشيخ": { en: "Kafr El Sheikh", fr: "Kafr el-Cheikh", de: "Kafr asch-Schaich", es: "Kafr el-Sheij" },
  "مطروح": { en: "Matrouh", fr: "Matrouh", de: "Matruh", es: "Matruh" },
  "الأقصر": { en: "Luxor", fr: "Louxor", de: "Luxor", es: "Luxor" },
  "قنا": { en: "Qena", fr: "Qena", de: "Qena", es: "Qena" },
  "شمال سيناء": { en: "North Sinai", fr: "Sinaï Nord", de: "Nord-Sinai", es: "Sinaí del Norte" },
  "سوهاج": { en: "Sohag", fr: "Sohag", de: "Sohag", es: "Sohag" }
};

const PHRASE_TRANSLATIONS = [
  { ar: "5 أطنان حديد خردة من تقطيع المصانع", en: "5 Tons Heavy Scrap Iron from Factory Cutting", fr: "5 Tonnes de Ferraille d'Usine", de: "5 Tonnen Fabrikschrott Eisen", es: "5 Toneladas de Chatarra de Fábrica" },
  { ar: "بلاستيك PET مكبوس في بالات جاهز للتصدير", en: "Compressed Baled PET Plastic Ready for Export", fr: "Plastique PET Compressé Prêt à l'Exportation", de: "Gepresstes PET-Plastik Exportbereit", es: "Plástico PET Prensado Listo para Exportar" },
  { ar: "مطلوب للشراء الفوري كابلات نحاس وخردة ألومنيوم", en: "Wanted Immediately: Copper Cables & Aluminum Scrap", fr: "Recherché : Câbles en Cuivre et Aluminium", de: "Gesucht: Kupferkabel & Aluminiumschrott", es: "Se Compra: Cables de Cobre y Aluminio" },
  { ar: "مطلوب كرتون دشت وورق أبيض بكميات شهرية منتظمة", en: "Wanted: Monthly Compressed Cardboard & White Paper", fr: "Recherché : Carton & Papier Blanc Chaque Mois", de: "Gesucht: Monatlich Karton & Weißpapier", es: "Se Compra: Cartón y Papel Blanco Mensual" },
  { ar: "العاشر من رمضان - المنطقة الصناعية", en: "10th of Ramadan - Industrial Zone", fr: "10 de Ramadan - Zone Industrielle", de: "10. Ramadan - Industriegebiet", es: "10 de Ramadán - Zona Industrial" },
  { ar: "6 أكتوبر - المنطقة الصناعية الرابعة", en: "6th of October - 4th Industrial Zone", fr: "6 Octobre - 4e Zone Industrielle", de: "6. Oktober - 4. Industriegebiet", es: "6 de Octubre - 4.ª Zona Industrial" },
  { ar: "شبرا الخيمة", en: "Shubra El Kheima", fr: "Choubra el-Kheima", de: "Schubra al-Chaima", es: "Shubra El Kheima" },
  { ar: "برج العرب الجديدة", en: "New Borg El Arab", fr: "Nouveau Borg el-Arab", de: "Neu-Borg El Arab", es: "Nuevo Borg El Arab" },
  { ar: "شركة الفتح للمعادن", en: "Al-Fath Metals Co.", fr: "Société Al-Fath Métaux", de: "Al-Fath Metall GmbH", es: "Metales Al-Fath S.A." },
  { ar: "مصنع جرين بلاست", en: "Green Plast Factory", fr: "Usine Green Plast", de: "Green Plast Werk", es: "Fábrica Green Plast" },
  { ar: "مسبك النور للمعادن", en: "Al-Nour Metal Foundry", fr: "Fonderie Al-Nour", de: "Al-Nour Metallgießerei", es: "Fundición Al-Nour" },
  { ar: "المتحدة لصناعة الورق", en: "United Paper Industries", fr: "Industries Papetières Unies", de: "United Papierwerke", es: "Papeleras Unidas" },
  { ar: "حسب سعر السوق اليوم", en: "According to Today's Market Price", fr: "Selon le Cours du Jour", de: "Nach heutigem Marktpreis", es: "Según Precio de Mercado Hoy" },
  { ar: "من 1 إلى 10 أطنان", en: "1 to 10 Tons", fr: "1 à 10 Tonnes", de: "1 bis 10 Tonnen", es: "1 a 10 Toneladas" },
  { ar: "15 طناً / شهر", en: "15 Tons / Month", fr: "15 Tonnes / Mois", de: "15 Tonnen / Monat", es: "15 Toneladas / Mes" },
  { ar: "3.5 أطنان", en: "3.5 Tons", fr: "3,5 Tonnes", de: "3,5 Tonnen", es: "3,5 Toneladas" },
  { ar: "5 أطنان", en: "5 Tons", fr: "5 Tonnes", de: "5 Tonnen", es: "5 Toneladas" },
  { ar: "معلن WasteX", en: "WasteX Advertiser", fr: "Annonceur WasteX", de: "WasteX Inserent", es: "Anunciante WasteX" }
];

const WORD_TRANSLATIONS = {
  "حديد": { en: "Iron", fr: "Fer", de: "Eisen", es: "Hierro" },
  "نحاس": { en: "Copper", fr: "Cuivre", de: "Kupfer", es: "Cobre" },
  "ألومنيوم": { en: "Aluminum", fr: "Aluminium", de: "Aluminium", es: "Aluminio" },
  "بلاستيك": { en: "Plastic", fr: "Plastique", de: "Kunststoff", es: "Plástico" },
  "كرتون": { en: "Cardboard", fr: "Carton", de: "Karton", es: "Cartón" },
  "ورق": { en: "Paper", fr: "Papier", de: "Papier", es: "Papel" },
  "زجاج": { en: "Glass", fr: "Verre", de: "Glas", es: "Vidrio" },
  "خردة": { en: "Scrap", fr: "Ferraille", de: "Schrott", es: "Chatarra" },
  "مخلفات": { en: "Waste", fr: "Déchets", de: "Abfälle", es: "Residuos" },
  "طن": { en: "Ton", fr: "Tonne", de: "Tonne", es: "Tonelada" },
  "أطنان": { en: "Tons", fr: "Tonnes", de: "Tonnen", es: "Toneladas" },
  "كجم": { en: "Kg", fr: "Kg", de: "Kg", es: "Kg" },
  "شهر": { en: "Month", fr: "Mois", de: "Monat", es: "Mes" },
  "مطلوب": { en: "Wanted", fr: "Recherché", de: "Gesucht", es: "Se busca" },
  "للبيع": { en: "For Sale", fr: "À Vendre", de: "Zu Verkaufen", es: "En Venta" },
  "شراء": { en: "Buy", fr: "Achat", de: "Kauf", es: "Compra" },
  "مصنع": { en: "Factory", fr: "Usine", de: "Fabrik", es: "Fábrica" },
  "شركة": { en: "Company", fr: "Société", de: "Firma", es: "Empresa" },
  "ج.م": { en: "EGP", fr: "EGP", de: "EGP", es: "EGP" }
};

function translateGov(gov) {
  if (currentLang === "ar") return gov;
  const map = GOV_TRANSLATIONS[gov];
  return (map && map[currentLang]) || gov;
}

function translateTextContent(text) {
  if (!text || currentLang === "ar") return text;

  const exactPhrase = PHRASE_TRANSLATIONS.find(p => p.ar === text.trim());
  if (exactPhrase && exactPhrase[currentLang]) {
    return exactPhrase[currentLang];
  }

  let result = text;
  Object.keys(GOV_TRANSLATIONS).forEach(arGov => {
    const tr = GOV_TRANSLATIONS[arGov][currentLang];
    if (tr && result.includes(arGov)) {
      result = result.split(arGov).join(tr);
    }
  });

  Object.keys(WORD_TRANSLATIONS).forEach(arWord => {
    const tr = WORD_TRANSLATIONS[arWord][currentLang];
    if (tr && result.includes(arWord)) {
      result = result.split(arWord).join(tr);
    }
  });

  return result;
}

const EGYPT_GOVERNORATES = Object.keys(GOV_TRANSLATIONS);

const defaultAds = [
  {
    id: 101,
    listingType: "sell",
    category: "metal",
    title: "5 أطنان حديد خردة من تقطيع المصانع",
    quantity: "5 أطنان",
    price: "18,600 ج.م / طن",
    gov: "الشرقية",
    area: "العاشر من رمضان - المنطقة الصناعية",
    ownerName: "شركة الفتح للمعادن",
    ownerPhone: "01012345678",
    images: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=80"
    ]
  },
  {
    id: 102,
    listingType: "sell",
    category: "non-metal",
    title: "بلاستيك PET مكبوس في بالات جاهز للتصدير",
    quantity: "3.5 أطنان",
    price: "24,500 ج.م / طن",
    gov: "الجيزة",
    area: "6 أكتوبر - المنطقة الصناعية الرابعة",
    ownerName: "مصنع جرين بلاست",
    ownerPhone: "01122334455",
    images: [
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=700&q=80"
    ]
  },
  {
    id: 103,
    listingType: "buy",
    category: "metal",
    title: "مطلوب للشراء الفوري كابلات نحاس وخردة ألومنيوم",
    quantity: "من 1 إلى 10 أطنان",
    price: "حسب سعر السوق اليوم",
    gov: "القليوبية",
    area: "شبرا الخيمة",
    ownerName: "مسبك النور للمعادن",
    ownerPhone: "01298765432",
    images: [
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=80"
    ]
  },
  {
    id: 104,
    listingType: "buy",
    category: "non-metal",
    title: "مطلوب كرتون دشت وورق أبيض بكميات شهرية منتظمة",
    quantity: "15 طناً / شهر",
    price: "8,300 ج.م / طن",
    gov: "الإسكندرية",
    area: "برج العرب الجديدة",
    ownerName: "المتحدة لصناعة الورق",
    ownerPhone: "01555667788",
    images: [
      "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=700&q=80"
    ]
  }
];

let ads = JSON.parse(localStorage.getItem('wastex_ads_v5')) || defaultAds;
if (!localStorage.getItem('wastex_ads_v5')) {
  localStorage.setItem('wastex_ads_v5', JSON.stringify(ads));
}

let currentUser = JSON.parse(localStorage.getItem('wastex_user_v5')) || null;
let offers = JSON.parse(localStorage.getItem('wastex_offers_v5')) || [];
let currentLang = localStorage.getItem('wastex_lang') || "ar";
let currentTheme = localStorage.getItem('wastex_theme') || 'light';

let liveMaterials = [
  { id: 1, category: "metal", price: 385, change: 1.8 },
  { id: 2, category: "metal", price: 18500, change: 0.9 },
  { id: 3, category: "metal", price: 92, change: -0.5 },
  { id: 4, category: "non-metal", price: 24500, change: 2.1 },
  { id: 5, category: "non-metal", price: 8200, change: 0.4 },
  { id: 6, category: "non-metal", price: 3100, change: -0.3 }
];

function getStr(key) {
  const pack = UI_STRINGS[currentLang] || UI_STRINGS.en;
  return pack[key] || UI_STRINGS.en[key] || key;
}

function getMaterialMeta(id) {
  const pack = UI_STRINGS[currentLang] || UI_STRINGS.en;
  return (pack.materials && pack.materials[id]) || UI_STRINGS.en.materials[id];
}

function populateGovernorates(selectIds) {
  selectIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const prevValue = el.value || 'all';
    const hasAllOption = el.querySelector('option[value="all"]');
    el.innerHTML = '';

    if (hasAllOption) {
      const allOpt = document.createElement('option');
      allOpt.value = 'all';
      allOpt.id = 'optGovAll';
      allOpt.textContent = getStr('govAll');
      el.appendChild(allOpt);
    }

    EGYPT_GOVERNORATES.forEach(gov => {
      const opt = document.createElement('option');
      opt.value = gov;
      opt.textContent = translateGov(gov);
      el.appendChild(opt);
    });

    if (Array.from(el.options).some(o => o.value === prevValue)) {
      el.value = prevValue;
    }
  });
}

function renderLivePrices() {
  const ticker = document.getElementById('tickerItems');
  const grid = document.getElementById('livePricesGrid');
  const currency = getStr('currency');

  if (ticker) {
    ticker.innerHTML = liveMaterials.map(item => {
      const meta = getMaterialMeta(item.id);
      return `
        <div class="ticker-item">
          <span>${meta.name}:</span>
          <strong>${item.price.toLocaleString()} ${currency}/${meta.unit}</strong>
          <span class="${item.change >= 0 ? 'up' : 'down'}">
            ${item.change >= 0 ? '▲' : '▼'} ${Math.abs(item.change).toFixed(1)}%
          </span>
        </div>
      `;
    }).join('');
  }

  if (grid) {
    grid.innerHTML = liveMaterials.map(item => {
      const meta = getMaterialMeta(item.id);
      return `
        <div class="price-card">
          <span class="tag ${item.category === 'metal' ? 'tag-metal' : 'tag-nonmetal'}">
            ${item.category === 'metal' ? getStr('metalBadge') : getStr('nonMetalBadge')}
          </span>
          <h4>${meta.name}</h4>
          <div class="price-val">${item.price.toLocaleString()} <small style="font-size:0.8rem;font-weight:600;">${currency} / ${meta.unit}</small></div>
          <div class="${item.change >= 0 ? 'up' : 'down'}" style="font-size:0.82rem; margin-top:4px;">
            ${item.change >= 0 ? '▲' : '▼'} ${Math.abs(item.change).toFixed(1)}%
          </div>
        </div>
      `;
    }).join('');
  }

  const updatedEl = document.getElementById('lastUpdated');
  if (updatedEl) {
    updatedEl.textContent = `${getStr('lastUpdated')} ${new Date().toLocaleTimeString()}`;
  }
}

setInterval(() => {
  const idx = Math.floor(Math.random() * liveMaterials.length);
  const delta = (Math.random() - 0.48) * 0.6;
  liveMaterials[idx].change = +(liveMaterials[idx].change + delta).toFixed(1);
  liveMaterials[idx].price = Math.max(1, Math.round(liveMaterials[idx].price * (1 + delta / 100)));
  renderLivePrices();
}, 5000);

function applyTheme(theme) {
  currentTheme = theme === 'dark' ? 'dark' : 'light';
  localStorage.setItem('wastex_theme', currentTheme);
  document.body.classList.toggle('dark-mode', currentTheme === 'dark');

  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = currentTheme === 'dark' ? '☀️ فاتح' : '🌙 داكن';
  }
}

function toggleTheme() {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

function buildAdCardHtml(ad, openInNewTab = false) {
  const targetAttr = openInNewTab ? 'target="_blank" rel="noopener noreferrer"' : '';
  const detailsUrl = `ad-details.html?id=${ad.id}`;
  const title = translateTextContent(ad.title);
  const qty = translateTextContent(ad.quantity);
  const price = translateTextContent(ad.price);
  const gov = translateGov(ad.gov);
  const area = translateTextContent(ad.area);
  const owner = translateTextContent(ad.ownerName);

  return `
    <article class="ad-card">
      <div class="ad-img-wrap" onclick="window.location.href='${detailsUrl}'">
        <img src="${ad.images[0]}" alt="${title}" />
        <span class="ad-type-badge ${ad.listingType === 'sell' ? 'badge-sell' : 'badge-buy'}">
          ${ad.listingType === 'sell' ? getStr('sellTag') : getStr('buyTag')}
        </span>
        <span class="ad-cat-badge">
          ${ad.category === 'metal' ? getStr('metalBadge') : getStr('nonMetalBadge')}
        </span>
        <span class="img-count-pill">🖼️ ${ad.images.length}</span>
      </div>
      <div class="ad-body">
        <h3 class="ad-title" onclick="window.location.href='${detailsUrl}'">${title}</h3>
        <div class="ad-meta">
          <span>⚖️ ${getStr('qtyLabel')} <strong>${qty}</strong></span>
          <span>📍 ${gov} - ${area}</span>
        </div>
        <div class="ad-price">${price}</div>
        <div class="ad-footer">
          <span>🏢 ${owner}</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <a class="btn btn-primary" style="padding: 6px 14px; font-size: 0.82rem; text-decoration:none;" href="${detailsUrl}" ${targetAttr}>
              ${getStr('detailsBtn')}
            </a>
            <a class="btn btn-outline" style="padding: 6px 11px; font-size: 0.8rem; text-decoration:none;" href="${detailsUrl}" target="_blank" rel="noopener noreferrer" title="${getStr('openNewTabBtn')}">
              ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderSharedHeader(activePage = "index") {
  const ticker = document.getElementById('tickerBadge');
  if (ticker) ticker.textContent = getStr('tickerBadge');

  const pricesTitle = document.getElementById('pricesTitle');
  if (pricesTitle) pricesTitle.textContent = getStr('pricesTitle');

  const navActions = document.getElementById('navActions');
  if (!navActions) return;

  offers = JSON.parse(localStorage.getItem('wastex_offers_v5')) || [];
  currentUser = JSON.parse(localStorage.getItem('wastex_user_v5')) || null;

  const langOptions = WORLD_LANGUAGES.map(l =>
    `<option value="${l.code}" ${l.code === currentLang ? 'selected' : ''}>${l.label}</option>`
  ).join('');

  const pageLinks = `
    <div class="nav-pages-pill">
      <a href="index.html" class="btn ${activePage === 'index' ? 'btn-dark' : 'btn-outline'}" style="text-decoration:none;">${getStr('homeBtn')}</a>
      <a href="metals.html" class="btn ${activePage === 'metals' ? 'btn-dark' : 'btn-outline'}" style="text-decoration:none;">${getStr('metalsPageBtn')}</a>
      <a href="non-metal.html" class="btn ${activePage === 'non-metal' ? 'btn-dark' : 'btn-outline'}" style="text-decoration:none;">${getStr('nonMetalsPageBtn')}</a>
      <a href="offers.html" class="btn ${activePage === 'offers' ? 'btn-dark' : 'btn-outline'}" style="text-decoration:none;">🤝 ${getStr('offersBtn')} (${offers.length})</a>
    </div>
  `;

  const themeBtn = `
    <button type="button" id="themeToggleBtn" class="btn btn-outline theme-toggle-btn" onclick="toggleTheme()">
      ${currentTheme === 'dark' ? '☀️ فاتح' : '🌙 داكن'}
    </button>
  `;

  const langDropdown = `
    <select class="lang-select" aria-label="Language" onchange="applyLanguage(this.value, '${activePage}')">
      ${langOptions}
    </select>
  `;

  if (currentUser) {
    navActions.innerHTML = `
      ${pageLinks}
      ${themeBtn}
      ${langDropdown}
      <a href="account.html" class="user-pill" style="text-decoration:none;">👤 ${translateTextContent(currentUser.name)}</a>
      <a href="post-ad.html" class="btn ${activePage === 'post-ad' ? 'btn-dark' : 'btn-primary'}" style="text-decoration:none;">${getStr('createAdBtn')}</a>
      <button type="button" class="btn btn-outline" onclick="logoutAndRefresh('${activePage}')">${getStr('logoutBtn')}</button>
    `;
  } else {
    navActions.innerHTML = `
      ${pageLinks}
      ${themeBtn}
      ${langDropdown}
      <a href="account.html" class="btn ${activePage === 'account' ? 'btn-dark' : 'btn-outline'}" style="text-decoration:none;">${getStr('createAccBtn')}</a>
      <a href="post-ad.html" class="btn ${activePage === 'post-ad' ? 'btn-dark' : 'btn-primary'}" style="text-decoration:none;">${getStr('addAdBtn')}</a>
    `;
  }
}

function applyLanguage(langCode, activePage = "index") {
  currentLang = langCode;
  localStorage.setItem('wastex_lang', langCode);

  const langMeta = WORLD_LANGUAGES.find(l => l.code === langCode) || WORLD_LANGUAGES[0];
  document.documentElement.lang = langMeta.code;
  document.documentElement.dir = langMeta.rtl ? 'rtl' : 'ltr';
  document.title = getStr('pageTitle');

  populateGovernorates(['filterGov', 'govFilter', 'userGov', 'adGov']);
  renderSharedHeader(activePage);
  applyTheme(currentTheme);
  renderLivePrices();
  if (typeof onPageLanguageChange === 'function') {
    onPageLanguageChange();
  }
}

function logoutAndRefresh(activePage = "index") {
  currentUser = null;
  localStorage.removeItem('wastex_user_v5');
  renderSharedHeader(activePage);
  if (typeof onPageAuthChange === 'function') {
    onPageAuthChange();
  }
}