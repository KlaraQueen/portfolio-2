const imageContext = require.context(
  "./Images",
  false,
  /\.(jpg|jpeg|png|gif|webp)$/,
);
const imageFiles = imageContext
  .keys()
  .filter((key) => !key.includes("fotograf"))
  .map((key) => imageContext(key));

const repeatToLength = (arr, len) => {
  const result = [];
  for (let i = 0; i < len; i++) result.push(arr[i % arr.length]);
  return result;
};

export const siteConfig = {
  name: "Studio Fotograficzne",
  title: "Studio Fotograficzne | Portfolio",
  description:
    "Profesjonalne studio fotograficzne- portrety, reportaże ślubne, sesje produktowe",
};

const heroAlts = [
  "Portret w naturalnym świetle",
  "Reportaż ślubny",
  "Sesja produktowa",
  "Fotografia modowa",
  "Portret studyjny",
];

export const heroConfig = {
  title: "Studio Fotograficzne",
  subtitle: "Zamrożone chwile w perfekcji",
  carouselImages: repeatToLength(imageFiles, 5).map((src, i) => ({
    src,
    alt: heroAlts[i] || "Zdjęcie",
  })),
  carouselInterval: 4000,
};

export const aboutConfig = {
  title: "O nas",
  subtitle: "Pasja do światła i kadru",
  description:
    "Od ponad 10 lat tworzymy niepowtarzalne zdjęcia, które zatrzymują najważniejsze chwile. Specjalizujemy się w portretach, reportażach ślubnych i sesjach produktowych. Każde zdjęcie to historia – opowiedz nam swoją.",
  descriptionExtended:
    "Wierzymy, że prawdziwa fotografia rodzi się z uważności i cierpliwości. Nie gonimy za trendami – szukamy tego, co unikalne w każdym człowieku, przedmiocie czy wydarzeniu. Nasze studio to przestrzeń, w której światło, kompozycja i emocje spotykają się w jednym kadrze.",
  stats: [
    { value: "10+", label: "lat doświadczenia" },
    { value: "500+", label: "zrealizowanych sesji" },
    { value: "98%", label: "zadowolonych klientów" },
  ],
};

export const servicesConfig = {
  title: "Nasza oferta",
  subtitle: "Profesjonalne usługi fotograficzne",
  items: [
    {
      title: "Portrety",
      description:
        "Studyjne i plenerowe sesje portretowe. Idealne do CV, mediów społecznościowych lub po prostu dla siebie.",
      icon: "portrait",
    },
    {
      title: "Reportaże ślubne",
      description:
        "Pełna dokumentacja Waszego wielkiego dnia. Od przygotowań po ostatni taniec – zatrzymamy każdą chwilę.",
      icon: "wedding",
    },
    {
      title: "Sesje produktowe",
      description:
        "Profesjonalna fotografia dla firm. E-commerce, katalogi, reklamy – Twoje produkty w najlepszym świetle.",
      icon: "product",
    },
    {
      title: "Fotografia modowa",
      description:
        "Lookbooki, sesje dla marek odzieżowych. Kreacje, które sprzedają się same.",
      icon: "fashion",
    },
    {
      title: "Eventy",
      description:
        "Konferencje, gale, imprezy firmowe. Dynamiczna dokumentacja każdego wydarzenia.",
      icon: "event",
    },
  ],
};

const galleryAlts = [
  "Portret kobiety w złotym świetle",
  "Para młoda w plenerze",
  "Biżuteria na czarnym tle",
  "Sesja modowa w mieście",
  "Portret męski studyjny",
  "Szczegóły ślubne",
  "Kosmetyki - sesja reklamowa",
  "Portret rodzinny",
  "Ceremonia ślubna",
  "Elektronika - white background",
  "Portret dziecka",
  "Wesele - pierwszy taniec",
];

const galleryCategories = [
  "portret",
  "ślub",
  "produkty",
  "dokumenty",
  "inne",
  "portret",
  "ślub",
  "produkty",
  "dokumenty",
  "inne",
  "portret",
  "ślub",
];

export const galleryConfig = {
  title: "Portfolio",
  subtitle: "Nasze realizacje",
  images: repeatToLength(imageFiles, 12).map((src, i) => ({
    src,
    alt: galleryAlts[i] || "Zdjęcie",
    category: galleryCategories[i] || "inne",
  })),
  categories: ["wszystkie", "portret", "ślub", "produkty", "dokumenty", "inne"],
};

export const teamConfig = {
  title: "Nasz zespół",
  members: [
    {
      name: "Fotograf",
      role: "Główny fotograf",
      image: require("./Images/fotograf.png"),
      description:
        "Profesjonalny fotograf z pasją do uchwycania niepowtarzalnych chwil. Z aparatem w dłoni od lat – każdy kadr to dla mnie opowiadanie historii światłem i emocją. Specjalizuję się w portretach, reportażach ślubnych i sesjach produktowych. W fotografii cenię autentyczność, naturalność i ten moment, gdy wszystko się składa w jeden idealny obraz.",
    },
  ],
};

export const pricingConfig = {
  title: "Cennik usług",
  subtitle: "Indywidualna wycena na życzenie",
  items: [
    { name: "Sesja portretowa", price: "od 199 zł" },
    { name: "Sesja rodzinna", price: "od 299 zł" },
    { name: "Reportaż ślubny", price: "od 1999 zł" },
    { name: "Sesja produktowa", price: "od 299 zł" },
    { name: "Fotografia dokumentów", price: "od 49 zł" },
    { name: "Sesja eventowa", price: "indywidualna wycena" },
  ],
};

export const contactConfig = {
  title: "Kontakt",
  subtitle: "Umów się na sesję",
  socialIntro: "Więcej o nas zobaczysz na",
  email: "kontakt@studiofoto.pl",
  phone: "+48 123 456 789",
  address: "ul. Fotograficzna 15, 00-001 Warszawa",
  social: [
    { name: "Instagram", url: "https://instagram.com", icon: "instagram" },
    { name: "Facebook", url: "https://facebook.com", icon: "facebook" },
    { name: "YouTube", url: "https://youtube.com", icon: "youtube" },
    { name: "X", url: "https://x.com", icon: "x" },
    { name: "Strona www", url: "https://example.com", icon: "website" },
  ],
};

export const footerConfig = {
  copyright: "© 2025 Studio Fotograficzne. Wszystkie prawa zastrzeżone.",
};

export const navConfig = {
  items: [
    { label: "Start", href: "#" },
    { label: "O nas", href: "#o-nas" },
    { label: "Usługi", href: "#uslugi" },
    { label: "Galeria", href: "#galeria" },
    { label: "Cennik", href: "#cennik" },
    { label: "Zespół", href: "#zespol" },
    { label: "Kontakt", href: "#kontakt" },
  ],
};
