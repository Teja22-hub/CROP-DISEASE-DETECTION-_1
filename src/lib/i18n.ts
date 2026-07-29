export type Language = 'en' | 'hi' | 'te';

export interface Translations {
  appName: string;
  tagline: string;
  nav: {
    home: string;
    detect: string;
    history: string;
    library: string;
    weather: string;
    assistant: string;
    maps: string;
    community: string;
    dashboard: string;
    login: string;
    register: string;
    logout: string;
  };
  hero: {
    title: string;
    subtitle: string;
    detectBtn: string;
    learnMoreBtn: string;
    statFarmers: string;
    statAccuracy: string;
    statCrops: string;
  };
  detectPage: {
    title: string;
    subtitle: string;
    dragDropText: string;
    browseText: string;
    cameraText: string;
    selectCropText: string;
    analyzingText: string;
    heatmapToggle: string;
    confidence: string;
    severity: string;
    symptoms: string;
    causes: string;
    treatment: string;
    organicTreatment: string;
    chemicalTreatment: string;
    fertilizer: string;
    recovery: string;
    downloadReport: string;
    speakDiagnosis: string;
    stopSpeech: string;
  };
  roles: {
    farmer: string;
    expert: string;
    admin: string;
  };
}

export const dictionary: Record<Language, Translations> = {
  en: {
    appName: "CropShield AI",
    tagline: "Empowering Farmers with AI-Driven Crop Health & Disease Protection",
    nav: {
      home: "Home",
      detect: "Detect Disease",
      history: "Scan History",
      library: "Disease Library",
      weather: "Weather Risk",
      assistant: "AI Assistant",
      maps: "Agri Maps",
      community: "Community",
      dashboard: "Dashboard",
      login: "Log In",
      register: "Register",
      logout: "Log Out",
    },
    hero: {
      title: "Protect Your Crops with Next-Gen AI Diagnostics",
      subtitle: "Upload a leaf photo to instantly identify plant diseases, get expert-backed organic & chemical treatments, and monitor farm health in real time.",
      detectBtn: "Scan Crop Leaf Now",
      learnMoreBtn: "Explore Features",
      statFarmers: "50,000+ Farmers Helped",
      statAccuracy: "98.6% AI Accuracy",
      statCrops: "16+ Supported Crops",
    },
    detectPage: {
      title: "AI Crop Disease Diagnostic Engine",
      subtitle: "Select your crop type and upload a clear leaf image for instantaneous neural network diagnosis.",
      dragDropText: "Drag & drop leaf photo here, or browse from device",
      browseText: "Upload Image File",
      cameraText: "Use Live Camera",
      selectCropText: "Select Target Crop",
      analyzingText: "Analyzing leaf cellular structures & scanning pathogen patterns...",
      heatmapToggle: "Toggle Infected Area Visualizer Heatmap",
      confidence: "AI Detection Confidence",
      severity: "Infection Severity",
      symptoms: "Key Symptoms Identified",
      causes: "Root Causes & Environmental Drivers",
      treatment: "Recommended Action Plan",
      organicTreatment: "Organic & Eco-Friendly Solutions",
      chemicalTreatment: "Targeted Chemical & Pesticide Remedies",
      fertilizer: "Nutritional & Fertilizer Recovery Plan",
      recovery: "Estimated Recovery Timeline",
      downloadReport: "Download PDF Diagnostic Report",
      speakDiagnosis: "Listen to Audio Diagnosis",
      stopSpeech: "Stop Audio",
    },
    roles: {
      farmer: "Farmer",
      expert: "Agriculture Expert",
      admin: "Platform Administrator",
    }
  },
  hi: {
    appName: "क्रॉपशील्ड एआई (CropShield AI)",
    tagline: "एआई-संचालित फसल स्वास्थ्य और बीमारी सुरक्षा के साथ किसानों का सशक्तिकरण",
    nav: {
      home: "मुख्य पृष्ठ",
      detect: "बीमारी पहचानें",
      history: "स्कैन इतिहास",
      library: "रोग पुस्तकालय",
      weather: "मौसम जोखिम",
      assistant: "एआई सहायक",
      maps: "कृषि मानचित्र",
      community: "समुदाय",
      dashboard: "डैशबोर्ड",
      login: "लॉग इन",
      register: "पंजीकरण करें",
      logout: "लॉग आउट",
    },
    hero: {
      title: "नेक्स्ट-जेन एआई से अपनी फसलों की रक्षा करें",
      subtitle: "पौधों की बीमारियों की तुरंत पहचान करने, जैविक और रासायनिक उपचार प्राप्त करने के लिए पत्ती की फोटो अपलोड करें।",
      detectBtn: "अभी पत्ती स्कैन करें",
      learnMoreBtn: "विशेषताएं देखें",
      statFarmers: "50,000+ किसानों की सहायता",
      statAccuracy: "98.6% एआई सटीकता",
      statCrops: "16+ समर्थित फसलें",
    },
    detectPage: {
      title: "एआई फसल रोग निदान इंजन",
      subtitle: "न्यूरल नेटवर्क निदान के लिए अपनी फसल का चयन करें और पत्ती की स्पष्ट छवि अपलोड करें।",
      dragDropText: "पत्ती की फोटो यहां खींचें और छोड़ें, या डिवाइस से चुनें",
      browseText: "इमेज फाइल अपलोड करें",
      cameraText: "लाइव कैमरा उपयोग करें",
      selectCropText: "फसल का चयन करें",
      analyzingText: "पत्ती की कोशिकाओं का विश्लेषण और रोगज़नक़ पैटर्न स्कैन किया जा रहा है...",
      heatmapToggle: "संक्रमित क्षेत्र हीटमैप टॉगल करें",
      confidence: "एआई पहचान आत्मविश्वास",
      severity: "संक्रमण की गंभीरता",
      symptoms: "पहचाने गए मुख्य लक्षण",
      causes: "मूल कारण और पर्यावरण कारक",
      treatment: "अनुशंसित कार्य योजना",
      organicTreatment: "जैविक और पर्यावरण-अनुकूल समाधान",
      chemicalTreatment: "रासायनिक और कीटनाशक उपचार",
      fertilizer: "पोषण और उर्वरक पुनर्प्राप्ति योजना",
      recovery: "अनुमानित सुधार का समय",
      downloadReport: "पीडीएफ निदान रिपोर्ट डाउनलोड करें",
      speakDiagnosis: "ऑडियो निदान सुनें",
      stopSpeech: "ऑडियो बंद करें",
    },
    roles: {
      farmer: "किसान",
      expert: "कृषि विशेषज्ञ",
      admin: "मंच प्रशासक",
    }
  },
  te: {
    appName: "క్రాప్‌షీల్డ్ AI (CropShield AI)",
    tagline: "AI సాంకేతికతతో పంట ఆరోగ్యం మరియు తెగుళ్ల నివారణ",
    nav: {
      home: "హోమ్",
      detect: "తెగులు గుర్తింపు",
      history: "స్కాన్ చరిత్ర",
      library: "తెగుళ్ల గ్రంథాలయం",
      weather: "వాతావరణ ప్రమాదం",
      assistant: "AI అసిస్టెంట్",
      maps: "వ్యవసాయ మ్యాప్స్",
      community: "కమ్యూనిటీ",
      dashboard: "డాష్‌బోర్డ్",
      login: "లాగిన్",
      register: "రిజిస్టర్",
      logout: "లాగౌట్",
    },
    hero: {
      title: "అధునాతన AI తో మీ పంటలను కాపాడుకోండి",
      subtitle: "పంట ఆకు ఫోటోను అప్‌లోడ్ చేసి క్షణాల్లో తెగుళ్లను గుర్తించండి మరియు సేంద్రీయ/రసాయన నివారణోపాయాలు పొందండి.",
      detectBtn: "ఇప్పుడే ఆకు స్కాన్ చేయండి",
      learnMoreBtn: "మరిన్ని వివరాలు",
      statFarmers: "50,000+ రైతులు",
      statAccuracy: "98.6% AI ఖచ్చితత్వం",
      statCrops: "16+ మద్దతు ఉన్న పంటలు",
    },
    detectPage: {
      title: "AI పంట తెగుళ్ల నిర్ధారణ ఇంజిన్",
      subtitle: "మీ పంటను ఎంచుకుని ఆకు స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి.",
      dragDropText: "ఆకు ఫోటోను ఇక్కడ వేయండి, లేదా ఫైల్ ఎంచుకోండి",
      browseText: "ఫోటో అప్‌లోడ్ చేయండి",
      cameraText: "లైవ్ కెమెరా వాడండి",
      selectCropText: "పంటను ఎంచుకోండి",
      analyzingText: "ఆకు నిర్మాణాన్ని మరియు తెగులు వ్యాప్తిని AI విశ్లేషిస్తోంది...",
      heatmapToggle: "బాధిత ప్రాంతాల హీట్‌మ్యాప్ చూపించు",
      confidence: "AI నిర్ధారణ ఖచ్చితత్వం",
      severity: "తెగులు తీవ్రత",
      symptoms: "ప్రధాన లక్షణాలు",
      causes: "మూల కారణాలు",
      treatment: "సిఫార్సు చేసిన నివారణలు",
      organicTreatment: "సేంద్రీయ మరియు ప్రకృతి నివారణలు",
      chemicalTreatment: "రసాయన మందుల నివారణలు",
      fertilizer: "ఎరువులు మరియు పోషకాల యాజమాన్యం",
      recovery: "పంట కోలుకునే అంచనా సమయం",
      downloadReport: "PDF రిపోర్ట్ డౌన్‌లోడ్ చేసుకోండి",
      speakDiagnosis: "వాయిస్ ద్వారా వినండి",
      stopSpeech: "వాయిస్ ఆపు",
    },
    roles: {
      farmer: "రైతు",
      expert: "వ్యవసాయ నిపుణుడు",
      admin: "అడ్మినిస్ట్రేటర్",
    }
  }
};
