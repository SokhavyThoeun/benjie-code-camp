import {
  CourseLevel,
  CourseTier,
  CourseType,
  DurationBucket,
} from "@/types/course";

export type Language = "en" | "km" | "fr";

export const LANGUAGE_OPTIONS: {
  code: Language;
  shortLabel: string;
  nativeName: string;
}[] = [
  { code: "en", shortLabel: "EN", nativeName: "English" },
  { code: "km", shortLabel: "KM", nativeName: "ភាសាខ្មែរ" },
  { code: "fr", shortLabel: "FR", nativeName: "Français" },
];

export interface UITranslations {
  nav: {
    allCatalog: string;
    courses: string;
    skillPaths: string;
    careerPaths: string;
    searchPlaceholder: string;
    clearSearch: string;
    logIn: string;
    joinFree: string;
    translateLabel: string;
    autoDetectedHint: string;
    snowOn: string;
    snowOff: string;
  };
  hero: {
    breadcrumbCatalog: string;
    breadcrumbLanguages: string;
    breadcrumbPython: string;
    languageCatalogBadge: string;
    title: string;
    summary: string;
    statCatalog: string;
    statCoursesPaths: string;
    statFree: string;
    statOpenTracks: string;
    statLevels: string;
    statBegToAdv: string;
    focusLabel: string;
  };
  filters: {
    title: string;
    mobileTitle: string;
    clearAll: string;
    showResults: string;
    price: string;
    level: string;
    type: string;
    timeToComplete: string;
    certHint: string;
    showingPrefix: string;
    showingOf: string;
    showingSuffix: string;
    sortLabel: string;
    sortPopular: string;
    sortRating: string;
    sortShortest: string;
    sortNewest: string;
    emptyTitle: string;
    emptyBody: string;
    resetAll: string;
    priceChipPrefix: string;
    levelChipPrefix: string;
    typeChipPrefix: string;
    topicChipPrefix: string;
    searchChipPrefix: string;
  };
  card: {
    lessons: string;
    certificate: string;
    quickPreview: string;
    fullSyllabus: string;
    hoursSuffix: string;
  };
  detail: {
    certificateIncluded: string;
    rating: string;
    duration: string;
    content: string;
    learners: string;
    enrolled: string;
    projects: string;
    aboutPrefix: string;
    skillsTitle: string;
    whatYouWillLearn: string;
    syllabusTitle: string;
    modulesCount: string;
    prerequisites: string;
    curriculumAuthor: string;
    openDedicatedPage: string;
    close: string;
    addedToLearning: string;
    startFree: string;
    startFreeCourse: string;
    startWithPro: string;
    backToCatalog: string;
    estimatedTime: string;
    certificateLabel: string;
    included: string;
    notIncluded: string;
    relatedTracks: string;
  };
  footer: {
    tagline: string;
    note: string;
  };
  levels: Record<CourseLevel, string>;
  types: Record<CourseType, string>;
  tiers: Record<CourseTier, string>;
  durations: Record<DurationBucket, string>;
  badges: Record<"Popular" | "New" | "Top Rated" | "Certificate", string>;
  topics: Record<string, string>;
}

export const UI_TRANSLATIONS: Record<Language, UITranslations> = {
  en: {
    nav: {
      allCatalog: "All Catalog",
      courses: "Courses",
      skillPaths: "Skill Paths",
      careerPaths: "Career Paths",
      searchPlaceholder: "Search Python courses, paths, topics...",
      clearSearch: "Clear search",
      logIn: "Log In",
      joinFree: "Join Free",
      translateLabel: "Language",
      autoDetectedHint: "Auto-translate",
      snowOn: "Snow",
      snowOff: "Snow off",
    },
    hero: {
      breadcrumbCatalog: "Catalog",
      breadcrumbLanguages: "Languages",
      breadcrumbPython: "Python",
      languageCatalogBadge: "Language Catalog",
      title: "Python Courses & Skill Paths",
      summary:
        "Python is a general-purpose, readable programming language powering everything from backend web APIs and task automation to data analysis and machine learning. Explore structured courses, guided projects, and job-ready career paths.",
      statCatalog: "Catalog",
      statCoursesPaths: "Courses & Paths",
      statFree: "Free",
      statOpenTracks: "Open Tracks",
      statLevels: "Levels",
      statBegToAdv: "Beg to Adv",
      focusLabel: "Focus:",
    },
    filters: {
      title: "Filters",
      mobileTitle: "Filter Catalog",
      clearAll: "Clear all",
      showResults: "Show Results",
      price: "Price",
      level: "Level",
      type: "Type",
      timeToComplete: "Time to complete",
      certHint: "Cert",
      showingPrefix: "Showing",
      showingOf: "of",
      showingSuffix: "results",
      sortLabel: "Sort",
      sortPopular: "Most Popular",
      sortRating: "Highest Rated",
      sortShortest: "Shortest Duration",
      sortNewest: "Newest",
      emptyTitle: "No Python courses match your filters",
      emptyBody:
        'Try clearing one or more filters or searching with broader keywords like "data", "API", or "automation".',
      resetAll: "Reset all filters",
      priceChipPrefix: "Price:",
      levelChipPrefix: "Level:",
      typeChipPrefix: "Type:",
      topicChipPrefix: "Topic:",
      searchChipPrefix: "Search:",
    },
    card: {
      lessons: "lessons",
      certificate: "Certificate",
      quickPreview: "Quick preview",
      fullSyllabus: "Full syllabus",
      hoursSuffix: "hours",
    },
    detail: {
      certificateIncluded: "Certificate included",
      rating: "Rating",
      duration: "Duration",
      content: "Content",
      learners: "Learners",
      enrolled: "enrolled",
      projects: "projects",
      aboutPrefix: "About this",
      skillsTitle: "Skills you'll gain",
      whatYouWillLearn: "What you'll learn",
      syllabusTitle: "Syllabus",
      modulesCount: "modules",
      prerequisites: "Prerequisites",
      curriculumAuthor: "Curriculum Author",
      openDedicatedPage: "Open dedicated course page",
      close: "Close",
      addedToLearning: "Added to My Learning",
      startFree: "Start Free",
      startFreeCourse: "Start Free Course",
      startWithPro: "Start with Pro",
      backToCatalog: "Back to Python Catalog",
      estimatedTime: "Estimated time",
      certificateLabel: "Certificate",
      included: "Included",
      notIncluded: "No",
      relatedTracks: "Related Python Tracks",
    },
    footer: {
      tagline:
        "Benjie Code Camp · Interactive Python Catalog · Built with Next.js & Tailwind CSS",
      note: "Original placeholder curriculum data for catalog demonstration.",
    },
    levels: {
      Beginner: "Beginner",
      Intermediate: "Intermediate",
      Advanced: "Advanced",
    },
    types: {
      Course: "Course",
      "Skill Path": "Skill Path",
      "Career Path": "Career Path",
      "Guided Project": "Guided Project",
    },
    tiers: {
      Free: "Free",
      Pro: "Pro",
    },
    durations: {
      "under-5": "Less than 5 hours",
      "5-10": "5 to 10 hours",
      "10-20": "10 to 20 hours",
      "20-plus": "20+ hours",
    },
    badges: {
      Popular: "Popular",
      New: "New",
      "Top Rated": "Top Rated",
      Certificate: "Certificate",
    },
    topics: {
      "All Topics": "All Topics",
      Foundations: "Foundations",
      "Data Science": "Data Science",
      "Web & APIs": "Web & APIs",
      "Machine Learning": "Machine Learning",
      Automation: "Automation",
      Algorithms: "Algorithms",
      Databases: "Databases",
    },
  },
  km: {
    nav: {
      allCatalog: "កាតាឡុកទាំងអស់",
      courses: "វគ្គសិក្សា",
      skillPaths: "ផ្លូវជំនាញ",
      careerPaths: "ផ្លូវអាជីព",
      searchPlaceholder: "ស្វែងរកវគ្គសិក្សា Python ផ្លូវសិក្សា ប្រធានបទ...",
      clearSearch: "សម្អាតការស្វែងរក",
      logIn: "ចូលគណនី",
      joinFree: "ចូលរួមដោយឥតគិតថ្លៃ",
      translateLabel: "ភាសា",
      autoDetectedHint: "បកប្រែស្វ័យប្រវត្តិ",
      snowOn: "ព្រិល",
      snowOff: "បិទព្រិល",
    },
    hero: {
      breadcrumbCatalog: "កាតាឡុក",
      breadcrumbLanguages: "ភាសាសរសេរកម្មវិធី",
      breadcrumbPython: "Python",
      languageCatalogBadge: "កាតាឡុកភាសា",
      title: "វគ្គសិក្សា និងផ្លូវជំនាញ Python",
      summary:
        "Python គឺជាភាសាសរសេរកម្មវិធីដែលងាយស្រួលអាន និងប្រើប្រាស់បានទូលំទូលាយ ចាប់ពីការបង្កើត Web API ការធ្វើស្វ័យប្រវត្តិកម្ម រហូតដល់ការវិភាគទិន្នន័យ និង Machine Learning។ ស្វែងយល់ពីវគ្គសិក្សា គម្រោងអនុវត្តផ្ទាល់ និងផ្លូវអាជីព។",
      statCatalog: "កាតាឡុក",
      statCoursesPaths: "វគ្គ & ផ្លូវសិក្សា",
      statFree: "ឥតគិតថ្លៃ",
      statOpenTracks: "វគ្គបើកទូលាយ",
      statLevels: "កម្រិត",
      statBegToAdv: "ដំបូង ដល់ កម្រិតខ្ពស់",
      focusLabel: "ផ្តោតលើ៖",
    },
    filters: {
      title: "តម្រង",
      mobileTitle: "តម្រងកាតាឡុក",
      clearAll: "សម្អាតទាំងអស់",
      showResults: "បង្ហាញលទ្ធផល",
      price: "តម្លៃ",
      level: "កម្រិត",
      type: "ប្រភេទ",
      timeToComplete: "រយៈពេលសិក្សា",
      certHint: "វិញ្ញាបនបត្រ",
      showingPrefix: "កំពុងបង្ហាញ",
      showingOf: "នៃ",
      showingSuffix: "លទ្ធផល",
      sortLabel: "តម្រៀប",
      sortPopular: "ពេញនិយមបំផុត",
      sortRating: "វាយតម្លៃខ្ពស់បំផុត",
      sortShortest: "រយៈពេលខ្លីបំផុត",
      sortNewest: "ថ្មីបំផុត",
      emptyTitle: "មិនមានវគ្គសិក្សា Python ត្រូវនឹងតម្រងរបស់អ្នកទេ",
      emptyBody:
        "សូមសាកល្បងសម្អាតតម្រងមួយចំនួន ឬស្វែងរកពាក្យគន្លឹះទូទៅដូចជា «data» «API» ឬ «automation»។",
      resetAll: "កំណត់តម្រងឡើងវិញ",
      priceChipPrefix: "តម្លៃ៖",
      levelChipPrefix: "កម្រិត៖",
      typeChipPrefix: "ប្រភេទ៖",
      topicChipPrefix: "ប្រធានបទ៖",
      searchChipPrefix: "ស្វែងរក៖",
    },
    card: {
      lessons: "មេរៀន",
      certificate: "វិញ្ញាបនបត្រ",
      quickPreview: "មើលសង្ខេប",
      fullSyllabus: "កម្មវិធីសិក្សាពេញ",
      hoursSuffix: "ម៉ោង",
    },
    detail: {
      certificateIncluded: "រួមបញ្ចូលវិញ្ញាបនបត្រ",
      rating: "ការវាយតម្លៃ",
      duration: "រយៈពេល",
      content: "មាតិកា",
      learners: "អ្នកសិក្សា",
      enrolled: "បានចុះឈ្មោះ",
      projects: "គម្រោង",
      aboutPrefix: "អំពី",
      skillsTitle: "ជំនាញដែលអ្នកនឹងទទួលបាន",
      whatYouWillLearn: "អ្វីដែលអ្នកនឹងរៀន",
      syllabusTitle: "កម្មវិធីសិក្សា",
      modulesCount: "ជំពូក",
      prerequisites: "លក្ខខណ្ឌតម្រូវជាមុន",
      curriculumAuthor: "អ្នកនិពន្ធកម្មវិធីសិក្សា",
      openDedicatedPage: "បើកទំព័រវគ្គសិក្សាពេញលេញ",
      close: "បិទ",
      addedToLearning: "បានបន្ថែមទៅការសិក្សារបស់ខ្ញុំ",
      startFree: "ចាប់ផ្តើមដោយឥតគិតថ្លៃ",
      startFreeCourse: "ចាប់ផ្តើមវគ្គឥតគិតថ្លៃ",
      startWithPro: "ចាប់ផ្តើមជាមួយ Pro",
      backToCatalog: "ត្រឡប់ទៅកាតាឡុក Python",
      estimatedTime: "រយៈពេលប៉ាន់ស្មាន",
      certificateLabel: "វិញ្ញាបនបត្រ",
      included: "រួមបញ្ចូល",
      notIncluded: "គ្មាន",
      relatedTracks: "វគ្គសិក្សា Python ដែលពាក់ព័ន្ធ",
    },
    footer: {
      tagline:
        "Benjie Code Camp · កាតាឡុក Python អន្តរកម្ម · បង្កើតដោយ Next.js និង Tailwind CSS",
      note: "ទិន្នន័យកម្មវិធីសិក្សាគំរូសម្រាប់ការបង្ហាញកាតាឡុក។",
    },
    levels: {
      Beginner: "កម្រិតដំបូង",
      Intermediate: "កម្រិតមធ្យម",
      Advanced: "កម្រិតខ្ពស់",
    },
    types: {
      Course: "វគ្គសិក្សា",
      "Skill Path": "ផ្លូវជំនាញ",
      "Career Path": "ផ្លូវអាជីព",
      "Guided Project": "គម្រោងណែនាំ",
    },
    tiers: {
      Free: "ឥតគិតថ្លៃ",
      Pro: "Pro",
    },
    durations: {
      "under-5": "តិចជាង 5 ម៉ោង",
      "5-10": "5 ទៅ 10 ម៉ោង",
      "10-20": "10 ទៅ 20 ម៉ោង",
      "20-plus": "20+ ម៉ោង",
    },
    badges: {
      Popular: "ពេញនិយម",
      New: "ថ្មី",
      "Top Rated": "វាយតម្លៃខ្ពស់",
      Certificate: "វិញ្ញាបនបត្រ",
    },
    topics: {
      "All Topics": "ប្រធានបទទាំងអស់",
      Foundations: "មូលដ្ឋានគ្រឹះ",
      "Data Science": "វិទ្យាសាស្ត្រទិន្នន័យ",
      "Web & APIs": "គេហទំព័រ & APIs",
      "Machine Learning": "Machine Learning",
      Automation: "ស្វ័យប្រវត្តិកម្ម",
      Algorithms: "ក្បួនដោះស្រាយ",
      Databases: "មូលដ្ឋានទិន្នន័យ",
    },
  },
  fr: {
    nav: {
      allCatalog: "Tout le catalogue",
      courses: "Cours",
      skillPaths: "Parcours de compétences",
      careerPaths: "Parcours carrière",
      searchPlaceholder: "Rechercher cours Python, parcours, sujets...",
      clearSearch: "Effacer la recherche",
      logIn: "Connexion",
      joinFree: "S'inscrire gratuitement",
      translateLabel: "Langue",
      autoDetectedHint: "Traduction auto",
      snowOn: "Neige",
      snowOff: "Neige off",
    },
    hero: {
      breadcrumbCatalog: "Catalogue",
      breadcrumbLanguages: "Langages",
      breadcrumbPython: "Python",
      languageCatalogBadge: "Catalogue de langage",
      title: "Cours et parcours Python",
      summary:
        "Python est un langage polyvalent et lisible qui alimente aussi bien les API web backend et l'automatisation que l'analyse de données et l'apprentissage automatique. Explorez des cours structurés, projets guidés et parcours métier.",
      statCatalog: "Catalogue",
      statCoursesPaths: "Cours & Parcours",
      statFree: "Gratuit",
      statOpenTracks: "Parcours ouverts",
      statLevels: "Niveaux",
      statBegToAdv: "Déb. à Avancé",
      focusLabel: "Thème :",
    },
    filters: {
      title: "Filtres",
      mobileTitle: "Filtrer le catalogue",
      clearAll: "Tout effacer",
      showResults: "Voir les résultats",
      price: "Tarif",
      level: "Niveau",
      type: "Format",
      timeToComplete: "Durée estimée",
      certHint: "Certif",
      showingPrefix: "Affichage de",
      showingOf: "sur",
      showingSuffix: "résultats",
      sortLabel: "Trier",
      sortPopular: "Les plus populaires",
      sortRating: "Mieux notés",
      sortShortest: "Plus courts",
      sortNewest: "Plus récents",
      emptyTitle: "Aucun cours Python ne correspond à vos filtres",
      emptyBody:
        "Essayez de retirer un ou plusieurs filtres ou de rechercher des mots-clés plus larges comme « data », « API » ou « automation ».",
      resetAll: "Réinitialiser les filtres",
      priceChipPrefix: "Tarif :",
      levelChipPrefix: "Niveau :",
      typeChipPrefix: "Format :",
      topicChipPrefix: "Sujet :",
      searchChipPrefix: "Recherche :",
    },
    card: {
      lessons: "leçons",
      certificate: "Certificat",
      quickPreview: "Aperçu rapide",
      fullSyllabus: "Programme complet",
      hoursSuffix: "heures",
    },
    detail: {
      certificateIncluded: "Certificat inclus",
      rating: "Note",
      duration: "Durée",
      content: "Contenu",
      learners: "Apprenants",
      enrolled: "inscrits",
      projects: "projets",
      aboutPrefix: "À propos de ce",
      skillsTitle: "Compétences acquises",
      whatYouWillLearn: "Ce que vous allez apprendre",
      syllabusTitle: "Programme",
      modulesCount: "modules",
      prerequisites: "Prérequis",
      curriculumAuthor: "Auteur du programme",
      openDedicatedPage: "Ouvrir la page complète du cours",
      close: "Fermer",
      addedToLearning: "Ajouté à mon apprentissage",
      startFree: "Commencer gratuitement",
      startFreeCourse: "Démarrer le cours gratuit",
      startWithPro: "Démarrer avec Pro",
      backToCatalog: "Retour au catalogue Python",
      estimatedTime: "Durée estimée",
      certificateLabel: "Certificat",
      included: "Inclus",
      notIncluded: "Non",
      relatedTracks: "Parcours Python associés",
    },
    footer: {
      tagline:
        "Benjie Code Camp · Catalogue Python interactif · Conçu avec Next.js & Tailwind CSS",
      note: "Données de programme originales pour la démonstration du catalogue.",
    },
    levels: {
      Beginner: "Débutant",
      Intermediate: "Intermédiaire",
      Advanced: "Avancé",
    },
    types: {
      Course: "Cours",
      "Skill Path": "Parcours de compétences",
      "Career Path": "Parcours carrière",
      "Guided Project": "Projet guidé",
    },
    tiers: {
      Free: "Gratuit",
      Pro: "Pro",
    },
    durations: {
      "under-5": "Moins de 5 heures",
      "5-10": "5 à 10 heures",
      "10-20": "10 à 20 heures",
      "20-plus": "20+ heures",
    },
    badges: {
      Popular: "Populaire",
      New: "Nouveau",
      "Top Rated": "Mieux noté",
      Certificate: "Certificat",
    },
    topics: {
      "All Topics": "Tous les sujets",
      Foundations: "Fondamentaux",
      "Data Science": "Science des données",
      "Web & APIs": "Web & API",
      "Machine Learning": "Machine Learning",
      Automation: "Automatisation",
      Algorithms: "Algorithmes",
      Databases: "Bases de données",
    },
  },
};
