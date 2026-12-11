import { QueryResponse, SupportedLanguageCode } from "../types/api";

/**
 * Temporary UI demonstration payload used ONLY when the backend is unavailable
 * or when the user explicitly clicks "Preview Structured Card UI" while the
 * backend is in PlaceholderAIPipelineService mode.
 *
 * Every demonstration card is explicitly marked in the UI as temporary demo
 * output and links only to official national discovery portals.
 */
export function buildDemoResponse(
  query: string,
  language: SupportedLanguageCode
): QueryResponse {
  const normalized = query.toLowerCase();
  const isFarmerQuery =
    normalized.includes("farmer") ||
    normalized.includes("kisan") ||
    normalized.includes("किसान") ||
    normalized.includes("शेतक");

  if (language === "mr") {
    const answerJson = isFarmerQuery
      ? {
          scheme_name: "नमुना योजना कार्ड (UI डेमो): शेतकरी उत्पन्न सहाय्य मार्गदर्शन",
          overview:
            "हे तात्पुरते UI डेमो उदाहरण आहे. प्रत्यक्ष AI मॉड्यूल जोडल्यानंतर येथे संबंधित शासकीय योजनेचा अधिकृत सारांश दिसेल.",
          eligibility: [
            "अर्जदार भारताचा कायमस्वरूपी रहिवासी असावा आणि योजनेतील भूधारक/शेतकरी निकष पूर्ण करत असावा.",
            "उत्पन्न व कुटुंब मर्यादा संबंधित योजनेच्या शासन निर्णयानुसार लागू राहतील.",
          ],
          benefits: [
            "पात्र शेतकरी कुटुंबांना थेट लाभ हस्तांतरण (DBT) द्वारे बँक खात्यात आर्थिक मदत दिली जाते.",
          ],
          required_documents: [
            "आधार कार्ड",
            "जमिनीची कागदपत्रे (उदा. ७/१२ उतारा व ८-अ)",
            "आधार-संलग्न बँक खाते पासबुक",
            "सक्रिय मोबाईल क्रमांक",
          ],
          application_process: [
            "अधिकृत पोर्टलवर किंवा जवळच्या आपले सरकार / CSC केंद्रावर नोंदणी करा.",
            "आधार व जमिनीचा तपशील अचूक भरून कागदपत्रे अपलोड करा.",
            "अर्ज क्रमांक जतन करून अर्जाची स्थिती ऑनलाइन तपासा.",
          ],
          where_to_apply:
            "अधिकृत सरकारी पोर्टल (उदा. myScheme / संबंधित कृषी पोर्टल) किंवा जवळचे CSC / कृषी कार्यालय.",
          last_updated: "UI डेमो नमुना — अधिकृत पोर्टलवर तारीख तपासा",
        }
      : {
          scheme_name: "नमुना योजना कार्ड (UI डेमो): नागरिक कल्याण योजना मार्गदर्शन",
          overview:
            "बॅकएंड AI सेवा जोडल्यानंतर तुमच्या प्रश्नानुसार संबंधित केंद्र किंवा राज्य शासनाच्या योजनेची सविस्तर माहिती येथे दिसेल.",
          eligibility: [
            "वयोमर्यादा, वार्षिक कौटुंबिक उत्पन्न आणि रहिवासी दाखला यावर आधारित पात्रता.",
            "लाभार्थी प्रवर्ग (विद्यार्थी, महिला, ज्येष्ठ नागरिक किंवा कामगार) नुसार विशेष अटी.",
          ],
          benefits: [
            "पात्रतेनुसार थेट आर्थिक सहाय्य, अनुदान किंवा कल्याणकारी सेवा.",
          ],
          required_documents: [
            "आधार कार्ड / ओळखपत्र",
            "रेशन कार्ड किंवा रहिवासी पुरावा",
            "उत्पन्नाचा दाखला",
            "बँक खाते तपशील (IFSC सह)",
          ],
          application_process: [
            "myScheme किंवा संबंधित राज्य पोर्टलवर पात्रता तपासा.",
            "आवश्यक कागदपत्रांसह ऑनलाइन किंवा CSC केंद्रामार्फत अर्ज सादर करा.",
          ],
          where_to_apply: "अधिकृत सरकारी पोर्टल किंवा जवळचे आपले सरकार / CSC केंद्र.",
          last_updated: "UI डेमो नमुना — अधिकृत पोर्टलवर तारीख तपासा",
        };

    return {
      success: true,
      answer: JSON.stringify(answerJson),
      language: "mr",
      sources: [
        {
          title: "myScheme — राष्ट्रीय सरकारी योजना पोर्टल",
          url: "https://www.myscheme.gov.in/",
          snippet:
            "केंद्र व राज्य शासनाच्या योजनांसाठी अधिकृत शोध पोर्टल.",
        },
        {
          title: "National Portal of India",
          url: "https://www.india.gov.in/",
          snippet: "भारत सरकारचे अधिकृत नागरिक माहिती पोर्टल.",
        },
      ],
      is_mock: true,
      error: null,
    };
  }

  if (language === "hi") {
    const answerJson = isFarmerQuery
      ? {
          scheme_name: "नमूना योजना कार्ड (UI डेमो): किसान सहायता मार्गदर्शन",
          overview:
            "यह एक अस्थायी UI डेमो उदाहरण है। लाइव AI पाइपलाइन जुड़ने के बाद यहां आपके प्रश्न से जुड़ी वास्तविक सरकारी योजना का विवरण दिखेगा।",
          eligibility: [
            "आवेदक भारत का नागरिक हो और संबंधित किसान योजना की भूमि व आय शर्तों को पूरा करता हो।",
            "पात्रता की अंतिम शर्तें योजना के आधिकारिक दिशानिर्देशों के अनुसार लागू होती हैं।",
          ],
          benefits: [
            "पात्र किसान परिवारों को प्रत्यक्ष लाभ अंतरण (DBT) के माध्यम से सीधे बैंक खाते में सहायता प्रदान की जाती है।",
          ],
          required_documents: [
            "आधार कार्ड",
            "भूमि स्वामित्व दस्तावेज़ (खसरा / खतौनी)",
            "आधार से जुड़ा बैंक खाता विवरण",
            "सक्रिय मोबाइल नंबर",
          ],
          application_process: [
            "आधिकारिक पोर्टल पर या नजदीकी सीएससी (CSC) केंद्र के माध्यम से पंजीकरण करें।",
            "किसान पहचान, भूमि और बैंक विवरण की ई-केवाईसी (e-KYC) सत्यापन प्रक्रिया पूरी करें।",
            "पंजीकरण संख्या सुरक्षित रखें और पोर्टल पर आवेदन स्थिति जांचें।",
          ],
          where_to_apply:
            "संबंधित आधिकारिक कृषि पोर्टल, myScheme पोर्टल या नजदीकी जन सेवा केंद्र (CSC)।",
          last_updated: "UI डेमो पूर्वावलोकन — आधिकारिक पोर्टल पर सत्यापित करें",
        }
      : {
          scheme_name: "नमूना योजना कार्ड (UI डेमो): नागरिक कल्याण योजना मार्गदर्शन",
          overview:
            "यह संरचित कार्ड UI दिखाने के लिए एक अस्थायी डेमो उत्तर है। वास्तविक AI मॉड्यूल सक्रिय होने पर आधिकारिक योजना विवरण प्रदर्शित होंगे।",
          eligibility: [
            "आयु, वार्षिक पारिवारिक आय और निवास प्रमाण के आधार पर पात्रता मानदंड।",
            "श्रेणी (छात्र, महिला, वरिष्ठ नागरिक या श्रमिक) के अनुसार अतिरिक्त शर्तें।",
          ],
          benefits: [
            "योजना के नियमों के अनुसार प्रत्यक्ष आर्थिक सहायता, छात्रवृत्ति या कल्याणकारी लाभ।",
          ],
          required_documents: [
            "आधार कार्ड",
            "राशन कार्ड या निवास प्रमाणपत्र",
            "आय प्रमाणपत्र",
            "बैंक पासबुक (IFSC कोड सहित)",
          ],
          application_process: [
            "myScheme या संबंधित राज्य सरकार के पोर्टल पर अपनी पात्रता जांचें।",
            "आवश्यक दस्तावेज़ अपलोड कर ऑनलाइन या नजदीकी CSC केंद्र से आवेदन जमा करें।",
          ],
          where_to_apply: "आधिकारिक सरकारी पोर्टल या नजदीकी जन सेवा केंद्र (CSC)।",
          last_updated: "UI डेमो पूर्वावलोकन — आधिकारिक पोर्टल पर सत्यापित करें",
        };

    return {
      success: true,
      answer: JSON.stringify(answerJson),
      language: "hi",
      sources: [
        {
          title: "myScheme — राष्ट्रीय सरकारी योजना पोर्टल",
          url: "https://www.myscheme.gov.in/",
          snippet:
            "केंद्र और राज्य सरकार की योजनाओं को खोजने का आधिकारिक पोर्टल।",
        },
        {
          title: "भारत सरकार राष्ट्रीय पोर्टल",
          url: "https://www.india.gov.in/",
          snippet: "सरकारी सेवाओं और योजनाओं के लिए केंद्रीय पोर्टल।",
        },
      ],
      is_mock: true,
      error: null,
    };
  }

  const answerJson = isFarmerQuery
    ? {
        scheme_name: "Sample Scheme Card (UI Demo): Farmer Welfare Guidance",
        overview:
          "This is a temporary UI demonstration preview. Once the live AI/RAG pipeline is connected, this card will display verified details retrieved from official scheme guidelines.",
        eligibility: [
          "Applicant must be an Indian resident meeting the landholding or cultivator criteria specified by the scheme.",
          "Income and household exclusion rules apply as notified in official department guidelines.",
        ],
        benefits: [
          "Eligible farmer households receive structured financial assistance or input subsidies via Direct Benefit Transfer (DBT).",
        ],
        required_documents: [
          "Aadhaar Card",
          "Landholding / Record of Rights document",
          "Aadhaar-seeded Bank Account Passbook",
          "Active Mobile Number for OTP verification",
        ],
        application_process: [
          "Check eligibility and register on the official scheme portal or at a nearby Common Service Centre (CSC).",
          "Complete e-KYC and upload required identity and land records.",
          "Save the acknowledgement number to track application status online.",
        ],
        where_to_apply:
          "Official Central/State Agriculture Portal, myScheme Portal, or nearest CSC / Krishi Bhavan office.",
        last_updated: "UI Demo Preview — verify live date on official portal",
      }
    : {
        scheme_name: "Sample Scheme Card (UI Demo): Citizen Welfare Guidance",
        overview:
          "This is a temporary UI demonstration preview showing how structured government scheme responses appear when returned by the AI pipeline.",
        eligibility: [
          "Eligibility depends on age, household income ceiling, state domicile, and beneficiary category.",
          "Certain schemes prioritize students, women, senior citizens, or unorganized sector workers.",
        ],
        benefits: [
          "Direct financial assistance, educational scholarship, or subsidized public welfare support based on scheme rules.",
        ],
        required_documents: [
          "Aadhaar Card or Government Photo ID",
          "Residence / Domicile Proof or Ration Card",
          "Valid Income Certificate",
          "Bank Account Details with IFSC Code",
        ],
        application_process: [
          "Verify scheme criteria on the official myScheme portal or state welfare website.",
          "Fill out the online application form or visit your nearest CSC / Tehsil office.",
          "Attach required documents and keep the receipt for tracking.",
        ],
        where_to_apply:
          "Official government scheme portal or nearest Common Service Centre (CSC).",
        last_updated: "UI Demo Preview — verify live date on official portal",
      };

  return {
    success: true,
    answer: JSON.stringify(answerJson),
    language: "en",
    sources: [
      {
        title: "myScheme — National Portal for Government Schemes",
        url: "https://www.myscheme.gov.in/",
        snippet:
          "Official Government of India platform to discover central and state schemes.",
      },
      {
        title: "National Portal of India",
        url: "https://www.india.gov.in/",
        snippet:
          "Single-window official source for Government of India citizen services.",
      },
    ],
    is_mock: true,
    error: null,
  };
}
