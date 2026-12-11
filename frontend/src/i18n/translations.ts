import { LanguageOption, SupportedLanguageCode } from "../types/api";

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    bcp47: "en-IN",
    shortLabel: "EN",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    bcp47: "hi-IN",
    shortLabel: "हिन्दी",
  },
  {
    code: "mr",
    name: "Marathi",
    nativeName: "मराठी",
    bcp47: "mr-IN",
    shortLabel: "मराठी",
  },
];

export const EXAMPLE_QUESTIONS: Record<SupportedLanguageCode, string[]> = {
  mr: [
    "मला कोणती योजना मिळू शकते?",
    "शेतकऱ्यांसाठी कोणत्या योजना आहेत?",
    "या योजनेसाठी कोणती कागदपत्रे लागतात?",
  ],
  hi: [
    "मुझे कौन सी सरकारी योजना मिल सकती है?",
    "किसानों के लिए कौन सी योजनाएं हैं?",
    "इस योजना के लिए कौन से दस्तावेज चाहिए?",
  ],
  en: [
    "Which government schemes am I eligible for?",
    "What schemes are available for farmers?",
    "Which documents are required for this scheme?",
  ],
};

export interface UITranslations {
  brand: {
    name: string;
    tagline: string;
    civicStrip: string;
  };
  nav: {
    home: string;
    exploreSchemes: string;
    howItWorks: string;
    about: string;
    getStarted: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    languageStripLabel: string;
    previewHeader: string;
    previewBadge: string;
    previewQuestionLabel: string;
    previewSampleQuestion: string;
    previewEligibilityTitle: string;
    previewEligibilityText: string;
    previewDocsTitle: string;
    previewDocsText: string;
    previewSourceText: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{
      stepNumber: string;
      title: string;
      description: string;
    }>;
  };
  discover: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  languagesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tryInLanguage: string;
    sampleLabel: string;
  };
  whyPlatform: {
    eyebrow: string;
    title: string;
    subtitle: string;
    points: Array<{
      title: string;
      description: string;
    }>;
  };
  ctaBanner: {
    title: string;
    subtitle: string;
    button: string;
  };
  schemesPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    notice: string;
    askAboutTopic: string;
    officialPortalsTitle: string;
    officialPortalsSubtitle: string;
    categories: Array<{
      id: string;
      title: string;
      description: string;
      samplePrompt: string;
    }>;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    missionTitle: string;
    missionBody: string;
    scopeTitle: string;
    scopeItems: string[];
    standardsTitle: string;
    standardsItems: string[];
    systemStatusTitle: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    clearChat: string;
    welcomeTitle: string;
    welcomeMessage: string;
    examplesHeading: string;
    inputPlaceholder: string;
    sendButton: string;
    sendingLabel: string;
    micStart: string;
    micStop: string;
    micListening: string;
    micHint: string;
    micUnsupported: string;
    micPermissionDenied: string;
    micNoSpeech: string;
    micGenericError: string;
    loadingText: string;
    retryButton: string;
    demoBannerTitle: string;
    demoBannerText: string;
    placeholderBannerTitle: string;
    placeholderBannerText: string;
    loadDemoPreviewBtn: string;
    statusConnected: string;
    statusPlaceholder: string;
    statusOffline: string;
    charCountSuffix: string;
    queryTooLongError: string;
    emptyQueryError: string;
    youLabel: string;
    assistantLabel: string;
  };
  answerCard: {
    schemeNameLabel: string;
    overview: string;
    eligibility: string;
    benefits: string;
    requiredDocuments: string;
    applicationProcess: string;
    whereToApply: string;
    officialSources: string;
    lastUpdated: string;
    openSourceLink: string;
    helpfulPrompt: string;
    helpfulBtn: string;
    notHelpfulBtn: string;
    feedbackThanks: string;
    feedbackCommentPlaceholder: string;
    feedbackSubmit: string;
    feedbackSkip: string;
    feedbackCategories: Record<
      "accuracy" | "language_quality" | "relevance" | "completeness" | "other",
      string
    >;
    disclaimer: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    languagesTitle: string;
    portalsTitle: string;
    disclaimer: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguageCode, UITranslations> = {
  en: {
    brand: {
      name: "YojanaSetu AI",
      tagline: "Citizen Government Scheme Assistant",
      civicStrip:
        "Digital Public Information Initiative • English | हिन्दी | मराठी",
    },
    nav: {
      home: "Home",
      exploreSchemes: "Explore Schemes",
      howItWorks: "How It Works",
      about: "About",
      getStarted: "Get Started",
      languageLabel: "Language",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      badge: "Multilingual Public Scheme Accessibility",
      title: "Government Schemes, Made Simple for Everyone.",
      subtitle:
        "Discover government benefits, understand eligibility and learn how to apply — in the language you understand.",
      primaryCta: "Ask AI Assistant",
      secondaryCta: "Explore Schemes",
      languageStripLabel: "Available in 3 languages:",
      previewHeader: "Scheme Guidance Preview",
      previewBadge: "Structured Citizen View",
      previewQuestionLabel: "Citizen Question",
      previewSampleQuestion: "What schemes are available for farmers?",
      previewEligibilityTitle: "Clear Eligibility",
      previewEligibilityText:
        "Understand income, landholding, or category requirements in plain language.",
      previewDocsTitle: "Document Checklist",
      previewDocsText:
        "Know which identity, residence, or bank documents to keep ready.",
      previewSourceText: "Linked directly to official government portals",
    },
    howItWorks: {
      eyebrow: "Simple 3-Step Access",
      title: "How It Works",
      subtitle:
        "Designed for every citizen — whether you prefer typing or speaking in your own language.",
      steps: [
        {
          stepNumber: "01",
          title: "Choose Your Language",
          description:
            "Select English, हिन्दी (Hindi), or मराठी (Marathi) at any time from the top bar.",
        },
        {
          stepNumber: "02",
          title: "Type or Speak Your Question",
          description:
            "Ask naturally about eligibility, benefits, documents, or how to apply for any scheme.",
        },
        {
          stepNumber: "03",
          title: "Read Structured Steps & Official Links",
          description:
            "View clear bullet points for documents, process, and verified government portals.",
        },
      ],
    },
    discover: {
      eyebrow: "Structured Information",
      title: "What You Can Discover",
      subtitle:
        "Every answer is organized into clear sections so you do not have to read complex government circulars.",
      items: [
        {
          title: "Eligibility Criteria",
          description:
            "Check age, income, occupation, or family requirements before spending time applying.",
        },
        {
          title: "Scheme Benefits",
          description:
            "See exact financial support, subsidies, scholarships, or welfare coverage described simply.",
        },
        {
          title: "Required Documents",
          description:
            "Get a clear checklist of certificates and IDs such as Aadhaar, ration card, or bank details.",
        },
        {
          title: "Application Process",
          description:
            "Learn step-by-step online portal procedures or nearby CSC / government office submission steps.",
        },
      ],
    },
    languagesSection: {
      eyebrow: "Regional Language Accessibility",
      title: "Ask in English, हिन्दी, or मराठी",
      subtitle:
        "Switch seamlessly between languages. Select a card below to open the AI Assistant in that language.",
      tryInLanguage: "Ask in this language",
      sampleLabel: "Sample question",
    },
    whyPlatform: {
      eyebrow: "Built for Citizens",
      title: "Why This Platform",
      subtitle:
        "Public welfare schemes only help when citizens can clearly understand how to access them.",
      points: [
        {
          title: "Plain, Respectful Language",
          description:
            "Complex official guidelines simplified without losing accuracy or important conditions.",
        },
        {
          title: "Voice-Enabled Input",
          description:
            "Speak your question into the microphone, review or edit the text, and submit effortlessly.",
        },
        {
          title: "Official Source Transparency",
          description:
            "Responses highlight official portal references and remind citizens to verify before applying.",
        },
        {
          title: "Accessible on Every Device",
          description:
            "Lightweight, mobile-first layout built to work smoothly even on entry-level smartphones.",
        },
      ],
    },
    ctaBanner: {
      title: "Need help finding a government scheme today?",
      subtitle:
        "Ask your question by typing or speaking in English, Hindi, or Marathi.",
      button: "Open AI Assistant",
    },
    schemesPage: {
      eyebrow: "Scheme Categories",
      title: "Explore Government Scheme Areas",
      subtitle:
        "Select a citizen welfare category below to ask the AI Assistant about relevant central and state schemes, or visit official government portals directly.",
      notice:
        "Official details such as deadlines and benefit amounts may change. Always verify final rules on official government websites or at your nearest CSC / Tehsil office.",
      askAboutTopic: "Ask AI about this area",
      officialPortalsTitle: "Official Government Discovery Portals",
      officialPortalsSubtitle:
        "Verify schemes, download forms, and submit applications directly through official portals.",
      categories: [
        {
          id: "farmers",
          title: "Agriculture & Farmers",
          description:
            "Income support, crop insurance, irrigation assistance, and farmer credit schemes.",
          samplePrompt: "What schemes are available for farmers?",
        },
        {
          id: "education",
          title: "Education & Scholarships",
          description:
            "Pre-matric, post-matric, higher education scholarships, and skill training support.",
          samplePrompt:
            "Which government scholarships are available for students?",
        },
        {
          id: "women-child",
          title: "Women & Child Welfare",
          description:
            "Maternity support, nutrition programs, girl child savings, and women self-employment.",
          samplePrompt:
            "What welfare schemes are available for women and girl children?",
        },
        {
          id: "housing",
          title: "Housing & Basic Utilities",
          description:
            "Rural and urban housing assistance, clean cooking fuel, and household water connections.",
          samplePrompt:
            "How can I check eligibility for government housing schemes?",
        },
        {
          id: "social-security",
          title: "Social Security & Pension",
          description:
            "Old-age pension, widow support, disability assistance, and unorganized worker schemes.",
          samplePrompt:
            "What pension schemes are available for senior citizens?",
        },
        {
          id: "employment",
          title: "Livelihood & Small Business",
          description:
            "Micro-enterprise loans, street vendor support, and rural employment guarantees.",
          samplePrompt:
            "Which government schemes support small businesses or self-employment?",
        },
      ],
    },
    aboutPage: {
      eyebrow: "About the Initiative",
      title: "Bridging Citizens & Public Schemes",
      subtitle:
        "A regional-language AI assistant focused strictly on Indian government scheme discovery, eligibility, benefits, required documents, and application guidance.",
      missionTitle: "Our Focus",
      missionBody:
        "Millions of eligible citizens miss out on public welfare programs due to language barriers and scattered portals. YojanaSetu AI delivers structured, easy-to-read scheme guidance in English, Hindi, and Marathi.",
      scopeTitle: "What This Assistant Covers",
      scopeItems: [
        "Government scheme discovery across citizen categories",
        "Eligibility conditions and beneficiary criteria",
        "Benefits, financial assistance, and support details",
        "Required documents and verification checklists",
        "Step-by-step application procedures and official portal links",
      ],
      standardsTitle: "Accuracy & Public Trust Standards",
      standardsItems: [
        "Strictly focused on government scheme information — no unrelated medical, legal, or general chat.",
        "Displays only verified data returned by the backend AI pipeline and never fabricates dates or portals.",
        "Includes clear disclaimers advising citizens to confirm details with official government offices.",
      ],
      systemStatusTitle: "Live Backend Integration Status",
    },
    assistant: {
      title: "Government Scheme AI Assistant",
      subtitle:
        "Select your language, then type or speak your question about eligibility, documents, or applying.",
      clearChat: "New Chat",
      welcomeTitle: "Namaste! How can I help you with a government scheme?",
      welcomeMessage:
        "Ask about schemes you may qualify for, required documents, benefits, or where to apply. You can tap any example below or use the microphone button to speak.",
      examplesHeading: "Suggested questions",
      inputPlaceholder:
        "Ask about a government scheme, eligibility, or documents...",
      sendButton: "Ask",
      sendingLabel: "Checking...",
      micStart: "Speak question",
      micStop: "Stop listening",
      micListening: "Listening... speak now, then review your text.",
      micHint:
        "Tap the microphone to speak in English, हिन्दी, or मराठी. You can edit the text before sending.",
      micUnsupported:
        "Voice recognition is not supported in this browser. Please type your question or try Chrome / Edge.",
      micPermissionDenied:
        "Microphone access was denied. Please allow microphone permission in your browser settings and try again.",
      micNoSpeech:
        "No speech was detected. Please tap the microphone and speak clearly near your device.",
      micGenericError:
        "Could not capture voice input. Please try again or type your question.",
      loadingText: "Checking scheme information and official references...",
      retryButton: "Try Again",
      demoBannerTitle: "Temporary UI Demo Mode",
      demoBannerText:
        "Backend API is currently unreachable. Showing clearly labelled sample demonstration data so you can inspect the structured scheme card UI.",
      placeholderBannerTitle: "Backend Connected (AI Placeholder Mode)",
      placeholderBannerText:
        "The FastAPI backend responded using PlaceholderAIPipelineService (AI_SERVICE_URL is not configured yet). You can preview a structured sample card below for UI evaluation.",
      loadDemoPreviewBtn: "Preview Structured Card UI",
      statusConnected: "AI Pipeline Connected",
      statusPlaceholder: "Backend Ready (Placeholder AI)",
      statusOffline: "Backend Offline (Demo Mode)",
      charCountSuffix: "chars",
      queryTooLongError: "Your question exceeds the maximum allowed length.",
      emptyQueryError: "Please enter or speak a question first.",
      youLabel: "You",
      assistantLabel: "YojanaSetu Assistant",
    },
    answerCard: {
      schemeNameLabel: "Scheme Information",
      overview: "Overview",
      eligibility: "Eligibility",
      benefits: "Benefits",
      requiredDocuments: "Required Documents",
      applicationProcess: "Application Process",
      whereToApply: "Where to Apply",
      officialSources: "Official Source Links",
      lastUpdated: "Last Updated / As of",
      openSourceLink: "Visit Official Source",
      helpfulPrompt: "Was this answer helpful?",
      helpfulBtn: "Helpful",
      notHelpfulBtn: "Not Helpful",
      feedbackThanks: "Thank you for your feedback.",
      feedbackCommentPlaceholder: "Optional: tell us what can be improved...",
      feedbackSubmit: "Submit Feedback",
      feedbackSkip: "Skip",
      feedbackCategories: {
        accuracy: "Accuracy",
        language_quality: "Language Quality",
        relevance: "Relevance",
        completeness: "Completeness",
        other: "Other",
      },
      disclaimer:
        "This information is based on available official sources. Please verify details with the concerned government office before applying.",
    },
    footer: {
      description:
        "A multilingual public-service platform helping citizens understand Indian government schemes, eligibility, documents, and application steps.",
      quickLinksTitle: "Platform",
      languagesTitle: "Supported Languages",
      portalsTitle: "Official Reference Portals",
      disclaimer:
        "Disclaimer: YojanaSetu AI is an informational assistant. Always verify scheme rules, deadlines, and eligibility on official government portals before submitting an application.",
      copyright: "YojanaSetu AI • Regional Language Public Information Initiative",
    },
  },

  hi: {
    brand: {
      name: "योजनासेतु AI",
      tagline: "नागरिक सरकारी योजना सहायक",
      civicStrip: "डिजिटल जन-सूचना पहल • English | हिन्दी | मराठी",
    },
    nav: {
      home: "होम",
      exploreSchemes: "योजनाएं देखें",
      howItWorks: "यह कैसे काम करता है",
      about: "परिचय",
      getStarted: "शुरू करें",
      languageLabel: "भाषा",
      openMenu: "नेविगेशन मेनू खोलें",
      closeMenu: "नेविगेशन मेनू बंद करें",
    },
    hero: {
      badge: "बहुभाषी सरकारी योजना मार्गदर्शन",
      title: "सरकारी योजनाएं, अब हर नागरिक के लिए सरल।",
      subtitle:
        "सरकारी लाभों की जानकारी पाएं, पात्रता समझें और आवेदन करने की प्रक्रिया जानें — अपनी पसंदीदा भाषा में।",
      primaryCta: "AI सहायक से पूछें",
      secondaryCta: "योजनाएं देखें",
      languageStripLabel: "3 भाषाओं में उपलब्ध:",
      previewHeader: "योजना मार्गदर्शन पूर्वावलोकन",
      previewBadge: "सरल नागरिक प्रारूप",
      previewQuestionLabel: "नागरिक का प्रश्न",
      previewSampleQuestion: "किसानों के लिए कौन सी योजनाएं हैं?",
      previewEligibilityTitle: "स्पष्ट पात्रता",
      previewEligibilityText:
        "आय, भूमि या श्रेणी से जुड़ी शर्तें आसान भाषा में समझें।",
      previewDocsTitle: "दस्तावेज़ सूची",
      previewDocsText:
        "आवेदन से पहले ज़रूरी पहचान पत्र और प्रमाणपत्रों की जानकारी पाएं।",
      previewSourceText: "आधिकारिक सरकारी पोर्टल से सीधे लिंक",
    },
    howItWorks: {
      eyebrow: "सरल 3-चरणीय प्रक्रिया",
      title: "यह कैसे काम करता है",
      subtitle:
        "हर नागरिक के लिए आसान — आप अपनी भाषा में लिखकर या बोलकर सवाल पूछ सकते हैं।",
      steps: [
        {
          stepNumber: "01",
          title: "अपनी भाषा चुनें",
          description:
            "ऊपर दिए गए विकल्प से कभी भी English, हिन्दी या मराठी चुनें।",
        },
        {
          stepNumber: "02",
          title: "सवाल लिखें या बोलें",
          description:
            "पात्रता, लाभ, दस्तावेज़ या आवेदन प्रक्रिया के बारे में सरल शब्दों में पूछें।",
        },
        {
          stepNumber: "03",
          title: "सरल चरण और आधिकारिक लिंक पाएं",
          description:
            "दस्तावेज़, आवेदन प्रक्रिया और आधिकारिक वेबसाइट की जानकारी स्पष्ट कार्ड में देखें।",
        },
      ],
    },
    discover: {
      eyebrow: "व्यवस्थित जानकारी",
      title: "आप क्या जान सकते हैं",
      subtitle:
        "हर उत्तर को स्पष्ट भागों में दिखाया जाता है ताकि जटिल सरकारी नियम आसानी से समझ आ सकें।",
      items: [
        {
          title: "पात्रता की शर्तें",
          description:
            "आवेदन करने से पहले उम्र, आय, व्यवसाय या परिवार से जुड़ी शर्तें जानें।",
        },
        {
          title: "योजना के लाभ",
          description:
            "आर्थिक सहायता, सब्सिडी, छात्रवृत्ति या कल्याण लाभों की सटीक जानकारी पाएं।",
        },
        {
          title: "आवश्यक दस्तावेज़",
          description:
            "आधार कार्ड, राशन कार्ड, आय प्रमाणपत्र और बैंक विवरण जैसी ज़रूरी सूची देखें।",
        },
        {
          title: "आवेदन की प्रक्रिया",
          description:
            "ऑनलाइन पोर्टल या नजदीकी सीएससी (CSC) / सरकारी कार्यालय में आवेदन करने के चरण जानें।",
        },
      ],
    },
    languagesSection: {
      eyebrow: "क्षेत्रीय भाषा सुविधा",
      title: "English, हिन्दी या मराठी में पूछें",
      subtitle:
        "आसानी से भाषा बदलें। उसी भाषा में AI सहायक खोलने के लिए नीचे दिया गया कार्ड चुनें।",
      tryInLanguage: "इस भाषा में पूछें",
      sampleLabel: "उदाहरण प्रश्न",
    },
    whyPlatform: {
      eyebrow: "नागरिकों के लिए निर्मित",
      title: "यह प्लेटफ़ॉर्म क्यों",
      subtitle:
        "सरकारी कल्याण योजनाओं का वास्तविक लाभ तभी मिलता है जब उनकी जानकारी हर नागरिक तक स्पष्ट पहुंचे।",
      points: [
        {
          title: "सरल और स्पष्ट भाषा",
          description:
            "कठिन सरकारी दिशानिर्देशों को बिना सटीकता खोए आसान भाषा में प्रस्तुत किया गया है।",
        },
        {
          title: "आवाज़ से सवाल पूछने की सुविधा",
          description:
            "माइक्रोफ़ोन बटन दबाकर बोलें, लिखे हुए टेक्स्ट को जांचें या सुधारें और फिर भेजें।",
        },
        {
          title: "आधिकारिक स्रोत पारदर्शिता",
          description:
            "उत्तरों में आधिकारिक पोर्टल के लिंक और आवेदन से पहले पुष्टि करने की सलाह दी जाती है।",
        },
        {
          title: "हर मोबाइल और कंप्यूटर पर आसान",
          description:
            "मोबाइल-फ़र्स्ट डिज़ाइन जो कम इंटरनेट और सामान्य स्मार्टफोन पर भी सहज काम करता है।",
        },
      ],
    },
    ctaBanner: {
      title: "क्या आप आज किसी सरकारी योजना की जानकारी ढूंढ रहे हैं?",
      subtitle:
        "English, हिन्दी या मराठी में लिखकर या बोलकर अपना प्रश्न पूछें।",
      button: "AI सहायक खोलें",
    },
    schemesPage: {
      eyebrow: "योजना श्रेणियाँ",
      title: "सरकारी योजनाओं के प्रमुख क्षेत्र",
      subtitle:
        "संबंधित केंद्र और राज्य योजनाओं के बारे में AI सहायक से पूछने के लिए नीचे कोई श्रेणी चुनें, या आधिकारिक पोर्टल पर जाएं।",
      notice:
        "आवेदन की अंतिम तिथि और लाभ की राशि जैसे नियम समय-समय पर बदल सकते हैं। आवेदन से पहले हमेशा आधिकारिक वेबसाइट या नजदीकी सरकारी कार्यालय से पुष्टि करें।",
      askAboutTopic: "इस विषय पर AI से पूछें",
      officialPortalsTitle: "आधिकारिक सरकारी पोर्टल",
      officialPortalsSubtitle:
        "योजनाओं की पुष्टि करने और सीधे आवेदन करने के लिए आधिकारिक पोर्टल देखें।",
      categories: [
        {
          id: "farmers",
          title: "कृषि और किसान कल्याण",
          description:
            "किसान सम्मान सहायता, फसल बीमा, सिंचाई सहयोग और कृषि ऋण योजनाएं।",
          samplePrompt: "किसानों के लिए कौन सी योजनाएं हैं?",
        },
        {
          id: "education",
          title: "शिक्षा और छात्रवृत्ति",
          description:
            "स्कूल व उच्च शिक्षा छात्रवृत्ति, शुल्क सहायता और कौशल प्रशिक्षण कार्यक्रम।",
          samplePrompt: "छात्रों के लिए कौन सी सरकारी छात्रवृत्ति योजनाएं हैं?",
        },
        {
          id: "women-child",
          title: "महिला एवं बाल विकास",
          description:
            "मातृत्व सहायता, पोषण कार्यक्रम, बालिका बचत और महिला स्वरोजगार योजनाएं।",
          samplePrompt: "महिलाओं और बालिकाओं के लिए कौन सी सरकारी योजनाएं हैं?",
        },
        {
          id: "housing",
          title: "आवास और बुनियादी सुविधाएं",
          description:
            "ग्रामीण व शहरी आवास सहायता, स्वच्छ ईंधन और पेयजल कनेक्शन योजनाएं।",
          samplePrompt: "सरकारी आवास योजना की पात्रता कैसे जांचें?",
        },
        {
          id: "social-security",
          title: "सामाजिक सुरक्षा और पेंशन",
          description:
            "वृद्धावस्था पेंशन, विधवा सहायता, दिव्यांगजन सहायता और असंगठित श्रमिक योजनाएं।",
          samplePrompt: "वरिष्ठ नागरिकों के लिए कौन सी पेंशन योजनाएं हैं?",
        },
        {
          id: "employment",
          title: "आजीविका और लघु व्यवसाय",
          description:
            "सूक्ष्म उद्यम ऋण, स्ट्रीट वेंडर सहायता और ग्रामीण रोजगार योजनाएं।",
          samplePrompt: "छोटे व्यवसाय या स्वरोजगार के लिए कौन सी सरकारी योजनाएं हैं?",
        },
      ],
    },
    aboutPage: {
      eyebrow: "पहल के बारे में",
      title: "नागरिकों और सरकारी योजनाओं के बीच सेतु",
      subtitle:
        "एक क्षेत्रीय भाषा AI सहायक जो केवल भारतीय सरकारी योजनाओं की खोज, पात्रता, लाभ, दस्तावेज़ और आवेदन प्रक्रिया की जानकारी के लिए बनाया गया है।",
      missionTitle: "हमारा उद्देश्य",
      missionBody:
        "भाषा की बाधा और बिखरी हुई जानकारी के कारण कई पात्र नागरिक सरकारी योजनाओं का लाभ नहीं ले पाते। योजनासेतु AI English, हिन्दी और मराठी में सरल, व्यवस्थित मार्गदर्शन प्रदान करता है।",
      scopeTitle: "यह सहायक किन विषयों में मदद करता है",
      scopeItems: [
        "नागरिक श्रेणियों के अनुसार सरकारी योजनाओं की जानकारी",
        "पात्रता की शर्तें और लाभार्थी मानदंड",
        "योजना से मिलने वाले लाभ और सहायता विवरण",
        "आवश्यक दस्तावेज़ों की स्पष्ट सूची",
        "आवेदन प्रक्रिया और आधिकारिक सरकारी पोर्टल लिंक",
      ],
      standardsTitle: "सटीकता और जन-विश्वास मानक",
      standardsItems: [
        "केवल सरकारी योजनाओं की जानकारी तक सीमित — कोई चिकित्सा, कानूनी या अन्य चैट नहीं।",
        "केवल बैकएंड AI पाइपलाइन से प्राप्त जानकारी दिखाता है; तारीखें या स्रोत कभी नहीं गढ़ता।",
        "आवेदन से पहले आधिकारिक सरकारी कार्यालय से पुष्टि करने का स्पष्ट संदेश देता है।",
      ],
      systemStatusTitle: "लाइव बैकएंड एकीकरण स्थिति",
    },
    assistant: {
      title: "सरकारी योजना AI सहायक",
      subtitle:
        "अपनी भाषा चुनें, और पात्रता, दस्तावेज़ या आवेदन के बारे में लिखकर या बोलकर पूछें।",
      clearChat: "नई बातचीत",
      welcomeTitle: "नमस्ते! सरकारी योजना की जानकारी के लिए आप क्या पूछना चाहते हैं?",
      welcomeMessage:
        "अपने लिए उपयुक्त योजनाओं, आवश्यक दस्तावेज़ों, लाभों या आवेदन प्रक्रिया के बारे में पूछें। नीचे दिए गए उदाहरण चुनें या बोलने के लिए माइक्रोफ़ोन बटन दबाएं।",
      examplesHeading: "सुझाए गए प्रश्न",
      inputPlaceholder:
        "सरकारी योजना, पात्रता या आवश्यक दस्तावेज़ के बारे में पूछें...",
      sendButton: "भेजें",
      sendingLabel: "खोज रहे हैं...",
      micStart: "बोलकर पूछें",
      micStop: "सुनना बंद करें",
      micListening: "सुन रहे हैं... कृपया बोलें, फिर टेक्स्ट जांचें।",
      micHint:
        "English, हिन्दी या मराठी में बोलने के लिए माइक्रोफ़ोन दबाएं। भेजने से पहले आप टेक्स्ट बदल सकते हैं।",
      micUnsupported:
        "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया प्रश्न लिखें या Chrome / Edge का उपयोग करें।",
      micPermissionDenied:
        "माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन की अनुमति दें।",
      micNoSpeech:
        "कोई आवाज़ नहीं सुनाई दी। कृपया माइक्रोफ़ोन दबाएं और स्पष्ट बोलें।",
      micGenericError:
        "आवाज़ दर्ज करने में समस्या आई। कृपया पुनः प्रयास करें या टाइप करें।",
      loadingText: "सरकारी योजना की जानकारी और आधिकारिक स्रोत देखे जा रहे हैं...",
      retryButton: "पुनः प्रयास करें",
      demoBannerTitle: "अस्थायी UI डेमो मोड",
      demoBannerText:
        "बैकएंड API अभी उपलब्ध नहीं है। संरचित योजना कार्ड UI दिखाने के लिए स्पष्ट रूप से चिह्नित डेमो उदाहरण दिखाया जा रहा है।",
      placeholderBannerTitle: "बैकएंड जुड़ा है (AI प्लेसहोल्डर मोड)",
      placeholderBannerText:
        "FastAPI बैकएंड ने PlaceholderAIPipelineService से उत्तर दिया है (AI_SERVICE_URL अभी कॉन्फ़िगर नहीं है)। UI जांच के लिए आप नीचे डेमो कार्ड देख सकते हैं।",
      loadDemoPreviewBtn: "संरचित कार्ड डेमो देखें",
      statusConnected: "AI पाइपलाइन सक्रिय",
      statusPlaceholder: "बैकएंड तैयार (प्लेसहोल्डर AI)",
      statusOffline: "बैकएंड ऑफ़लाइन (डेमो मोड)",
      charCountSuffix: "अक्षर",
      queryTooLongError: "आपका प्रश्न अधिकतम अनुमत लंबाई से अधिक है।",
      emptyQueryError: "कृपया पहले अपना प्रश्न लिखें या बोलें।",
      youLabel: "आप",
      assistantLabel: "योजनासेतु सहायक",
    },
    answerCard: {
      schemeNameLabel: "योजना विवरण",
      overview: "सारांश",
      eligibility: "पात्रता",
      benefits: "लाभ",
      requiredDocuments: "आवश्यक दस्तावेज़",
      applicationProcess: "आवेदन प्रक्रिया",
      whereToApply: "आवेदन कहाँ करें",
      officialSources: "आधिकारिक स्रोत लिंक",
      lastUpdated: "अंतिम अद्यतन",
      openSourceLink: "आधिकारिक स्रोत देखें",
      helpfulPrompt: "क्या यह जानकारी उपयोगी थी?",
      helpfulBtn: "उपयोगी",
      notHelpfulBtn: "उपयोगी नहीं",
      feedbackThanks: "आपकी प्रतिक्रिया के लिए धन्यवाद।",
      feedbackCommentPlaceholder: "वैकल्पिक: बताएं कि इसे कैसे बेहतर बनाया जा सकता है...",
      feedbackSubmit: "प्रतिक्रिया भेजें",
      feedbackSkip: "छोड़ें",
      feedbackCategories: {
        accuracy: "सटीकता",
        language_quality: "भाषा की गुणवत्ता",
        relevance: "प्रासंगिकता",
        completeness: "पूर्णता",
        other: "अन्य",
      },
      disclaimer:
        "यह जानकारी उपलब्ध आधिकारिक स्रोतों पर आधारित है। आवेदन करने से पहले कृपया संबंधित सरकारी कार्यालय से विवरण की पुष्टि अवश्य करें।",
    },
    footer: {
      description:
        "एक बहुभाषी जन-सेवा मंच जो नागरिकों को भारतीय सरकारी योजनाओं, पात्रता, दस्तावेज़ों और आवेदन प्रक्रिया को समझने में मदद करता है।",
      quickLinksTitle: "प्लेटफ़ॉर्म",
      languagesTitle: "समर्थित भाषाएं",
      portalsTitle: "आधिकारिक संदर्भ पोर्टल",
      disclaimer:
        "अस्वीकरण: योजनासेतु AI एक सूचना सहायक है। आवेदन जमा करने से पहले हमेशा आधिकारिक सरकारी पोर्टल पर नियम, अंतिम तिथि और पात्रता की जांच करें।",
      copyright: "योजनासेतु AI • क्षेत्रीय भाषा जन-सूचना पहल",
    },
  },

  mr: {
    brand: {
      name: "योजनासेतू AI",
      tagline: "नागरिक सरकारी योजना सहाय्यक",
      civicStrip: "डिजिटल जन-माहिती उपक्रम • English | हिन्दी | मराठी",
    },
    nav: {
      home: "मुख्यपृष्ठ",
      exploreSchemes: "योजना पहा",
      howItWorks: "कसे कार्य करते",
      about: "माहिती",
      getStarted: "सुरू करा",
      languageLabel: "भाषा",
      openMenu: "नेव्हिगेशन मेनू उघडा",
      closeMenu: "नेव्हिगेशन मेनू बंद करा",
    },
    hero: {
      badge: "बहुभाषिक सरकारी योजना मार्गदर्शन",
      title: "सरकारी योजना, आता प्रत्येकासाठी सोप्या भाषेत.",
      subtitle:
        "सरकारी लाभ जाणून घ्या, पात्रता समजून घ्या आणि अर्ज कसा करायचा ते शिका — तुमच्या पसंतीच्या भाषेत.",
      primaryCta: "AI सहाय्यकाला विचारा",
      secondaryCta: "योजना पहा",
      languageStripLabel: "३ भाषांमध्ये उपलब्ध:",
      previewHeader: "योजना मार्गदर्शन झलक",
      previewBadge: "सोपी नागरिक रचना",
      previewQuestionLabel: "नागरिकाचा प्रश्न",
      previewSampleQuestion: "शेतकऱ्यांसाठी कोणत्या योजना आहेत?",
      previewEligibilityTitle: "स्पष्ट पात्रता",
      previewEligibilityText:
        "उत्पन्न, जमीन किंवा प्रवर्गाच्या अटी सोप्या भाषेत समजून घ्या.",
      previewDocsTitle: "कागदपत्रांची यादी",
      previewDocsText:
        "अर्ज करण्यापूर्वी कोणती ओळखपत्रे व दाखले तयार ठेवावेत ते पहा.",
      previewSourceText: "थेट अधिकृत सरकारी पोर्टलशी जोडलेले",
    },
    howItWorks: {
      eyebrow: "सोपी ३-टप्प्यांची प्रक्रिया",
      title: "हे कसे कार्य करते",
      subtitle:
        "प्रत्येक नागरिकासाठी सहज वापरता येईल अशी रचना — तुम्ही स्वतःच्या भाषेत टाइप करून किंवा बोलून विचारू शकता.",
      steps: [
        {
          stepNumber: "01",
          title: "तुमची भाषा निवडा",
          description:
            "वरच्या पट्टीवरून कधीही English, हिन्दी किंवा मराठी भाषा निवडा.",
        },
        {
          stepNumber: "02",
          title: "प्रश्न लिहा किंवा बोला",
          description:
            "पात्रता, लाभ, कागदपत्रे किंवा अर्ज प्रक्रियेबद्दल नैसर्गिक भाषेत विचारा.",
        },
        {
          stepNumber: "03",
          title: "सोपे टप्पे आणि अधिकृत दुवे मिळवा",
          description:
            "कागदपत्रे, अर्ज पद्धत आणि अधिकृत सरकारी पोर्टलचे दुवे स्पष्टपणे पहा.",
        },
      ],
    },
    discover: {
      eyebrow: "सुटसुटीत माहिती",
      title: "तुम्ही काय जाणून घेऊ शकता",
      subtitle:
        "गुंतागुंतीचे सरकारी नियम वाचण्याऐवजी प्रत्येक उत्तर स्पष्ट विभागांमध्ये दिले जाते.",
      items: [
        {
          title: "पात्रतेचे निकष",
          description:
            "अर्ज करण्यापूर्वी वय, उत्पन्न, व्यवसाय किंवा कुटुंबाशी संबंधित अटी तपासा.",
        },
        {
          title: "योजनेचे लाभ",
          description:
            "आर्थिक मदत, अनुदान, शिष्यवृत्ती किंवा कल्याणकारी लाभांची स्पष्ट माहिती मिळवा.",
        },
        {
          title: "आवश्यक कागदपत्रे",
          description:
            "आधार कार्ड, रेशन कार्ड, उत्पन्नाचा दाखला आणि बँक तपशील यांची नेमकी यादी पहा.",
        },
        {
          title: "अर्ज प्रक्रिया",
          description:
            "ऑनलाइन पोर्टलवर किंवा जवळच्या आपले सरकार / CSC केंद्रावर अर्ज करण्याचे टप्पे शिका.",
        },
      ],
    },
    languagesSection: {
      eyebrow: "प्रादेशिक भाषा सुलभता",
      title: "English, हिन्दी किंवा मराठीमध्ये विचारा",
      subtitle:
        "भाषा सहज बदला. निवडलेल्या भाषेत AI सहाय्यक सुरू करण्यासाठी खालील कार्ड निवडा.",
      tryInLanguage: "या भाषेत विचारा",
      sampleLabel: "नमुना प्रश्न",
    },
    whyPlatform: {
      eyebrow: "नागरिकांसाठी निर्मित",
      title: "हा प्लॅटफॉर्म का वापरावा",
      subtitle:
        "जेव्हा सरकारी योजनांची माहिती प्रत्येक नागरिकाला स्पष्ट समजते, तेव्हाच तिचा खरा लाभ मिळतो.",
      points: [
        {
          title: "सोपी आणि स्पष्ट भाषा",
          description:
            "अधिकृत अटींची अचूकता कायम ठेवून अवघड माहिती सोप्या शब्दांत मांडली आहे.",
        },
        {
          title: "आवाजाद्वारे प्रश्न विचारण्याची सोय",
          description:
            "मायक्रोफोन बटण दाबून बोला, आलेला मजकूर तपासा किंवा दुरुस्त करा आणि पाठवा.",
        },
        {
          title: "अधिकृत स्रोतांची पारदर्शकता",
          description:
            "उत्तरांसोबत अधिकृत पोर्टलचे दुवे आणि अर्जापूर्वी खात्री करण्याची सूचना दिली जाते.",
        },
        {
          title: "प्रत्येक उपकरणावर सुलभ",
          description:
            "मोबाईल-फर्स्ट रचना, जी साध्या स्मार्टफोनवरही वेगाने आणि सहज चालते.",
        },
      ],
    },
    ctaBanner: {
      title: "आज सरकारी योजनेची माहिती शोधायची आहे का?",
      subtitle:
        "English, हिन्दी किंवा मराठीत टाइप करून किंवा बोलून तुमचा प्रश्न विचारा.",
      button: "AI सहाय्यक उघडा",
    },
    schemesPage: {
      eyebrow: "योजना प्रवर्ग",
      title: "सरकारी योजनांचे प्रमुख विभाग",
      subtitle:
        "केंद्र व राज्य सरकारच्या योजनांबद्दल AI सहाय्यकाला विचारण्यासाठी खालील विभाग निवडा, किंवा थेट अधिकृत पोर्टलला भेट द्या.",
      notice:
        "अर्जाची अंतिम मुदत आणि लाभाची रक्कम यांसारखे नियम बदलू शकतात. अर्ज करण्यापूर्वी नेहमी अधिकृत सरकारी संकेतस्थळ किंवा जवळच्या सरकारी कार्यालयात खात्री करा.",
      askAboutTopic: "या विषयावर AI ला विचारा",
      officialPortalsTitle: "अधिकृत सरकारी पोर्टल्स",
      officialPortalsSubtitle:
        "योजनांची खात्री करण्यासाठी आणि थेट अर्ज करण्यासाठी अधिकृत संकेतस्थळे वापरा.",
      categories: [
        {
          id: "farmers",
          title: "कृषी व शेतकरी कल्याण",
          description:
            "शेतकरी सन्मान निधी, पीक विमा, सिंचन मदत आणि कृषी कर्ज योजना.",
          samplePrompt: "शेतकऱ्यांसाठी कोणत्या योजना आहेत?",
        },
        {
          id: "education",
          title: "शिक्षण व शिष्यवृत्ती",
          description:
            "शालेय व उच्च शिक्षण शिष्यवृत्ती, शुल्क सवलत आणि कौशल्य विकास प्रशिक्षण.",
          samplePrompt: "विद्यार्थ्यांसाठी कोणत्या सरकारी शिष्यवृत्ती योजना आहेत?",
        },
        {
          id: "women-child",
          title: "महिला व बाल विकास",
          description:
            "मातृत्व सहाय्य, पोषण आहार, मुलींच्या बचतीच्या योजना आणि महिला स्वयंरोजगार.",
          samplePrompt: "महिला आणि मुलींसाठी कोणत्या सरकारी योजना आहेत?",
        },
        {
          id: "housing",
          title: "गृहनिर्माण व मूलभूत सुविधा",
          description:
            "ग्रामीण व शहरी घरकुल मदत, स्वच्छ इंधन आणि घरगुती पाणी जोडणी योजना.",
          samplePrompt: "सरकारी घरकुल योजनेची पात्रता कशी तपासावी?",
        },
        {
          id: "social-security",
          title: "सामाजिक सुरक्षा व निवृत्तीवेतन",
          description:
            "वृद्धापकाळ निवृत्तीवेतन, विधवा सहाय्य, दिव्यांग मदत आणि असंघटित कामगार योजना.",
          samplePrompt: "ज्येष्ठ नागरिकांसाठी कोणत्या निवृत्तीवेतन योजना आहेत?",
        },
        {
          id: "employment",
          title: "उपजीविका व लघुउद्योग",
          description:
            "सूक्ष्म उद्योग कर्ज, पथारी व्यावसायिक मदत आणि ग्रामीण रोजगार हमी योजना.",
          samplePrompt: "लघुउद्योग किंवा स्वयंरोजगारासाठी कोणत्या योजना आहेत?",
        },
      ],
    },
    aboutPage: {
      eyebrow: "उपक्रमाविषयी",
      title: "नागरिक आणि सरकारी योजनांमधील सेतू",
      subtitle:
        "केवळ भारतीय सरकारी योजनांचा शोध, पात्रता, लाभ, आवश्यक कागदपत्रे आणि अर्ज प्रक्रियेसाठी तयार केलेला प्रादेशिक भाषा AI सहाय्यक.",
      missionTitle: "आमचा उद्देश",
      missionBody:
        "भाषेची अडचण आणि विखुरलेल्या माहितीमुळे अनेक पात्र नागरिक सरकारी योजनांच्या लाभापासून वंचित राहतात. योजनासेतू AI English, हिन्दी आणि मराठीमध्ये स्पष्ट व सुटसुटीत मार्गदर्शन देते.",
      scopeTitle: "हा सहाय्यक कोणती माहिती देतो",
      scopeItems: [
        "विविध नागरिक गटांनुसार सरकारी योजनांची माहिती",
        "पात्रतेच्या अटी व लाभार्थी निकष",
        "योजनेतून मिळणारे आर्थिक किंवा इतर लाभ",
        "आवश्यक कागदपत्रांची तपासणी यादी",
        "अर्ज करण्याची पद्धत आणि अधिकृत सरकारी पोर्टल दुवे",
      ],
      standardsTitle: "अचूकता व जन-विश्वास मानके",
      standardsItems: [
        "फक्त सरकारी योजनांच्या माहितीपुरते मर्यादित — वैद्यकीय, कायदेशीर किंवा इतर अनावश्यक चॅट नाही.",
        "केवळ बॅकएंड AI प्रणालीकडून मिळालेली माहिती दाखवली जाते; तारखा किंवा दुवे कधीही बनवले जात नाहीत.",
        "अर्ज करण्यापूर्वी संबंधित सरकारी कार्यालयाकडून खात्री करण्याची स्पष्ट सूचना दिली जाते.",
      ],
      systemStatusTitle: "थेट बॅकएंड जोडणी स्थिती",
    },
    assistant: {
      title: "सरकारी योजना AI सहाय्यक",
      subtitle:
        "तुमची भाषा निवडा आणि पात्रता, कागदपत्रे किंवा अर्जाविषयी टाइप करून किंवा बोलून विचारा.",
      clearChat: "नवीन संवाद",
      welcomeTitle: "नमस्कार! सरकारी योजनेबाबत तुम्हाला कोणती मदत हवी आहे?",
      welcomeMessage:
        "तुम्ही पात्र असलेल्या योजना, आवश्यक कागदपत्रे, लाभ किंवा अर्ज कुठे करायचा याबद्दल विचारा. खालील उदाहरणांपैकी एक निवडा किंवा बोलण्यासाठी मायक्रोफोन दाबा.",
      examplesHeading: "नमुना प्रश्न",
      inputPlaceholder:
        "सरकारी योजना, पात्रता किंवा कागदपत्रांबद्दल विचारा...",
      sendButton: "पाठवा",
      sendingLabel: "शोधत आहे...",
      micStart: "बोलून विचारा",
      micStop: "ऐकणे थांबवा",
      micListening: "ऐकत आहे... कृपया बोला, नंतर मजकूर तपासा.",
      micHint:
        "English, हिन्दी किंवा मराठीमध्ये बोलण्यासाठी मायक्रोफोन दाबा. पाठवण्यापूर्वी तुम्ही मजकूर बदलू शकता.",
      micUnsupported:
        "या ब्राउझरमध्ये व्हॉइस रेकग्निशन उपलब्ध नाही. कृपया टाइप करा किंवा Chrome / Edge वापरा.",
      micPermissionDenied:
        "मायक्रोफोनची परवानगी नाकारली आहे. कृपया ब्राउझर सेटिंग्जमध्ये परवानगी द्या आणि पुन्हा प्रयत्न करा.",
      micNoSpeech:
        "आवाज ऐकू आला नाही. कृपया मायक्रोफोन दाबून स्पष्ट बोला.",
      micGenericError:
        "आवाज नोंदवताना अडचण आली. कृपया पुन्हा प्रयत्न करा किंवा टाइप करा.",
      loadingText: "योजनेची माहिती आणि अधिकृत स्रोत तपासत आहे...",
      retryButton: "पुन्हा प्रयत्न करा",
      demoBannerTitle: "तात्पुरता UI डेमो मोड",
      demoBannerText:
        "बॅकएंड API सध्या उपलब्ध नाही. सुटसुटीत योजना कार्ड UI दाखवण्यासाठी स्पष्टपणे चिन्हांकित डेमो माहिती दाखवली जात आहे.",
      placeholderBannerTitle: "बॅकएंड जोडलेले आहे (AI प्लेसहोल्डर मोड)",
      placeholderBannerText:
        "FastAPI बॅकएंडने PlaceholderAIPipelineService कडून उत्तर दिले आहे (AI_SERVICE_URL अद्याप जोडलेला नाही). UI पाहण्यासाठी खालील डेमो कार्ड तपासू शकता.",
      loadDemoPreviewBtn: "सुटसुटीत कार्ड डेमो पहा",
      statusConnected: "AI प्रणाली सक्रिय",
      statusPlaceholder: "बॅकएंड तयार (प्लेसहोल्डर AI)",
      statusOffline: "बॅकएंड ऑफलाइन (डेमो मोड)",
      charCountSuffix: "अक्षरे",
      queryTooLongError: "तुमचा प्रश्न कमाल मर्यादेपेक्षा मोठा आहे.",
      emptyQueryError: "कृपया आधी प्रश्न लिहा किंवा बोला.",
      youLabel: "तुम्ही",
      assistantLabel: "योजनासेतू सहाय्यक",
    },
    answerCard: {
      schemeNameLabel: "योजना तपशील",
      overview: "सारांश",
      eligibility: "पात्रता",
      benefits: "लाभ",
      requiredDocuments: "आवश्यक कागदपत्रे",
      applicationProcess: "अर्ज प्रक्रिया",
      whereToApply: "अर्ज कुठे करावा",
      officialSources: "अधिकृत स्रोत दुवे",
      lastUpdated: "शेवटचे अद्यतन",
      openSourceLink: "अधिकृत स्रोत पहा",
      helpfulPrompt: "ही माहिती उपयुक्त होती का?",
      helpfulBtn: "उपयुक्त",
      notHelpfulBtn: "उपयुक्त नाही",
      feedbackThanks: "तुमच्या अभिप्रायाबद्दल धन्यवाद.",
      feedbackCommentPlaceholder: "ऐच्छिक: यात काय सुधारणा करता येईल ते लिहा...",
      feedbackSubmit: "अभिप्राय पाठवा",
      feedbackSkip: "वगळा",
      feedbackCategories: {
        accuracy: "अचूकता",
        language_quality: "भाषेची गुणवत्ता",
        relevance: "सुसंगतता",
        completeness: "पूर्णता",
        other: "इतर",
      },
      disclaimer:
        "ही माहिती उपलब्ध अधिकृत स्त्रोतांवर आधारित आहे. अर्ज करण्यापूर्वी कृपया संबंधित सरकारी कार्यालयाकडून तपशीलाची खात्री करून घ्या.",
    },
    footer: {
      description:
        "नागरिकांना भारतीय सरकारी योजना, पात्रता, कागदपत्रे आणि अर्ज पद्धती समजून घेण्यासाठी मदत करणारा बहुभाषिक जन-सेवा मंच.",
      quickLinksTitle: "प्लॅटफॉर्म",
      languagesTitle: "समर्थित भाषा",
      portalsTitle: "अधिकृत संदर्भ पोर्टल्स",
      disclaimer:
        "अस्वीकरण: योजनासेतू AI हा माहिती देणारा सहाय्यक आहे. अर्ज सादर करण्यापूर्वी नेहमी अधिकृत सरकारी पोर्टलवर नियम, मुदत आणि पात्रतेची खात्री करा.",
      copyright: "योजनासेतू AI • प्रादेशिक भाषा जन-माहिती उपक्रम",
    },
  },
};
