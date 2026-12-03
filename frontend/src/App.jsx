import { useState } from "react";
import "./App.css";

const crops = [
  {
    id: "tomato",
    name: "Tomato",
    image: "/images/tomato.jpg",
    description: "Detect common tomato leaf diseases.",
  },
  {
    id: "maize",
    name: "Maize",
    image: "/images/maize.jpg",
    description: "Analyze maize leaves for diseases.",
  },
  {
    id: "rice",
    name: "Rice",
    image: "/images/rice.jpg",
    description: "Detect common rice diseases.",
  },
];

const translations = {
  English: {
    home: "Home",
    about: "About",
    guidance: "Guidance",
    dashboard: "Dashboard",
    login: "Login",
    logout: "Logout",
    language: "Language",

    heroTag: "SMART AGRICULTURE",
    heroTitle1: "Smart Crop",
    heroTitle2: " Health Detection",
    heroDescription:
      "Upload a crop leaf image to check its health condition and view disease information.",
    startAnalysis: "Start Analysis →",

    whyAgriGuard: "WHY AGRIGUARD?",
    intelligentProtection: "Intelligent Crop Protection",

    aiDetection: "Crop Detection",
    aiDetectionDesc:
      "Analyze crop leaf images using a computer vision model.",
    fastAnalysis: "Fast Analysis",
    fastAnalysisDesc:
      "Get disease predictions quickly after uploading an image.",
    cropGuidance: "Crop Guidance",
    cropGuidanceDesc:
      "Receive recommended actions and prevention information.",

    supportedCrops: "SUPPORTED CROPS",
    analyzeYourCrops: "Analyze Your Crops",
    analyze: "Analyze",
    analyzeCrop: "Analyze Crop →",

    aboutTag: "ABOUT AGRIGUARD",
    aboutTitle: "Computer Vision for Agriculture",
    about1:
      "AgriGuard is a crop health detection system designed to help identify plant diseases from leaf images.",
    about2:
      "The system uses a machine learning model to analyze uploaded images and provide information about the predicted plant condition.",
    about3:
      "The project demonstrates how computer vision can support agricultural applications.",

    guidanceTag: "FARMER GUIDANCE",
    guidanceTitle: "How to Use AgriGuard",
    guidanceDescription:
      "Follow these simple steps to analyze your crop leaf and understand the plant health result.",

    step1: "Login",
    step1Desc:
      "Click the Login button and continue to the AgriGuard dashboard.",
    step2: "Select a Crop",
    step2Desc:
      "Choose the crop you want to analyze: Tomato, Maize, or Rice.",
    step3: "Upload Leaf Image",
    step3Desc:
      "Upload a clear JPG, JPEG, or PNG image of the crop leaf.",
    step4: "Analyze Image",
    step4Desc:
      "Click Analyze Image to submit the image for analysis.",
    step5: "View Results",
    step5Desc:
      "View the predicted plant status, disease, confidence, severity, and recommendations.",

    welcomeBack: "Welcome Back",
    loginDescription:
      "Login to access the crop analysis dashboard.",
    continueDashboard: "Continue to Dashboard",

    // LOGIN
    emailOrPhone: "Email or Phone Number",
    password: "Password",
    enterPassword: "Enter Password",
    loginButton: "Login",
    forgotPassword: "Forgot Password?",
    loginWithOtp: "Login with Mobile OTP",
    dontHaveAccount: "Don't have an account?",
    signUp: "Sign Up",
    mobileNumber: "Mobile Number",
    sendOtp: "Send OTP",
    verifyOtp: "Verify OTP",
    enterOtp: "Enter OTP",
    backToLogin: "← Back to Login",
    forgotPasswordTitle: "Forgot Password",
    forgotPasswordDescription:
      "Enter your email or mobile number to reset your password.",
    resetPassword: "Reset Password",
    newPassword: "New Password",
    confirmPassword: "Confirm Password",
    resetPasswordButton: "Reset Password",
    createAccount: "Create Account",
    fullName: "Full Name",
    signUpButton: "Create Account",
    otpDescription:
      "Enter the OTP sent to your mobile number.",
    resetOtpDescription:
      "Enter the OTP and create your new password.",

    dashboardTag: "AGRIGUARD DASHBOARD",
    selectCrop: "Select a Crop",
    selectCropDescription:
      "Choose a crop to start disease analysis.",

    backDashboard: "← Back to Dashboard",
    analysisTag: "CROP ANALYSIS",
    healthAnalysis: "Health Analysis",
    uploadLeaf: "Upload Leaf Image",
    uploadDescription:
      "Supported image formats: JPG, JPEG, PNG",
    chooseImage: "Choose Image",
    selected: "Selected:",
    analyzing: "Analyzing...",
    analyzeImage: "Analyze Image",

    plantStatus: "Plant Status:",
    disease: "Disease",
    confidence: "Confidence",
    severity: "Severity",
    lowConfidence: "Low confidence. Retake the photo closer to the leaf in good light and treat this result as a guess.",
    pest: "Pest",
    recommendedAction: "Recommended Action",
    prevention: "Prevention",
    notAvailable: "Not available",
    notDetected: "Not detected",
    tomatoHealth: "TOMATO HEALTH ANALYSIS",

    footerDescription:
      "Crop health detection system.",
    footerProject:
      "Computer Vision Based Pest and Disease Detection System for Agricultural Crops",
    footerBottom: "© 2026 AgriGuard. Academic Project.",

    uploadFirst: "Please upload a crop leaf image first.",
    selectCropFirst: "Please select a crop first.",
    modelNotConnected:
      "model is not connected yet. Tomato analysis is currently available.",
    serverError: "Server returned an error.",
    backendError:
      "Unable to connect to the analysis server. Make sure FastAPI is running on port 8080.",
  },

  Telugu: {
    home: "హోమ్",
    about: "మా గురించి",
    guidance: "మార్గదర్శకం",
    dashboard: "డ్యాష్‌బోర్డ్",
    login: "లాగిన్",
    logout: "లాగౌట్",
    language: "భాష",

    heroTag: "స్మార్ట్ వ్యవసాయం",
    heroTitle1: "స్మార్ట్ పంట",
    heroTitle2: " ఆరోగ్య గుర్తింపు",
    heroDescription:
      "ఆధునిక కంప్యూటర్ విజన్ సాంకేతికత ఉపయోగించి పంట వ్యాధులను గుర్తించండి. ఆకు చిత్రాన్ని Upload చేసి వెంటనే ఆరోగ్య విశ్లేషణ పొందండి.",
    startAnalysis: "విశ్లేషణ ప్రారంభించండి →",

    whyAgriGuard: "ఎందుకు AGRIGUARD?",
    intelligentProtection: "తెలివైన పంట రక్షణ",

    aiDetection: "పంట గుర్తింపు",
    aiDetectionDesc:
      "కంప్యూటర్ విజన్ మోడల్ ఉపయోగించి పంట ఆకు చిత్రాలను విశ్లేషించండి.",
    fastAnalysis: "వేగవంతమైన విశ్లేషణ",
    fastAnalysisDesc:
      "చిత్రాన్ని Upload చేసిన తర్వాత వ్యాధి అంచనాలను త్వరగా పొందండి.",
    cropGuidance: "పంట మార్గదర్శకం",
    cropGuidanceDesc:
      "సిఫార్సు చేసిన చర్యలు మరియు నివారణ సమాచారాన్ని పొందండి.",

    supportedCrops: "మద్దతు ఉన్న పంటలు",
    analyzeYourCrops: "మీ పంటలను విశ్లేషించండి",
    analyze: "విశ్లేషించండి",
    analyzeCrop: "పంటను విశ్లేషించండి →",

    aboutTag: "AGRIGUARD గురించి",
    aboutTitle: "వ్యవసాయం కోసం కంప్యూటర్ విజన్",
    about1:
      "AgriGuard అనేది ఆకు చిత్రాల ద్వారా మొక్కల వ్యాధులను గుర్తించడంలో సహాయపడే పంట ఆరోగ్య గుర్తింపు వ్యవస్థ.",
    about2:
      "ఈ సిస్టమ్ Upload చేసిన చిత్రాలను విశ్లేషించి, అంచనా వేసిన మొక్క పరిస్థితి గురించి సమాచారాన్ని అందిస్తుంది.",
    about3:
      "ఆధునిక కంప్యూటర్ విజన్ సాంకేతికత‌ను వ్యవసాయంలో ఎలా ఉపయోగించవచ్చో ఈ ప్రాజెక్ట్ చూపిస్తుంది.",

    guidanceTag: "రైతుల మార్గదర్శకం",
    guidanceTitle: "AgriGuard ను ఎలా ఉపయోగించాలి",
    guidanceDescription:
      "మీ పంట ఆకును విశ్లేషించడానికి మరియు మొక్క ఆరోగ్య ఫలితాన్ని అర్థం చేసుకోవడానికి ఈ సులభమైన దశలను అనుసరించండి.",

    step1: "లాగిన్ చేయండి",
    step1Desc:
      "Login బటన్‌పై క్లిక్ చేసి AgriGuard Dashboard‌కు వెళ్లండి.",
    step2: "పంటను ఎంచుకోండి",
    step2Desc:
      "మీరు విశ్లేషించాలనుకునే పంటను ఎంచుకోండి: Tomato, Maize లేదా Rice.",
    step3: "ఆకు చిత్రాన్ని Upload చేయండి",
    step3Desc:
      "పంట ఆకుకు సంబంధించిన స్పష్టమైన JPG, JPEG లేదా PNG చిత్రాన్ని Upload చేయండి.",
    step4: "చిత్రాన్ని విశ్లేషించండి",
    step4Desc:
      "చిత్రాన్ని విశ్లేషణ కోసం పంపడానికి Analyze Image బటన్‌పై క్లిక్ చేయండి.",
    step5: "ఫలితాలను చూడండి",
    step5Desc:
      "మొక్క స్థితి, వ్యాధి, Confidence, Severity మరియు సూచనలను చూడండి.",

    welcomeBack: "స్వాగతం",
    loginDescription:
      "పంట విశ్లేషణ Dashboard‌ను ఉపయోగించడానికి Login చేయండి.",
    continueDashboard: "Dashboard‌కు కొనసాగండి",

    // LOGIN
    emailOrPhone: "ఇమెయిల్ లేదా ఫోన్ నంబర్",
    password: "పాస్‌వర్డ్",
    enterPassword: "పాస్‌వర్డ్ నమోదు చేయండి",
    loginButton: "లాగిన్",
    forgotPassword: "పాస్‌వర్డ్ మర్చిపోయారా?",
    loginWithOtp: "మొబైల్ OTPతో లాగిన్",
    dontHaveAccount: "ఖాతా లేదా?",
    signUp: "సైన్ అప్",
    mobileNumber: "మొబైల్ నంబర్",
    sendOtp: "OTP పంపండి",
    verifyOtp: "OTP ధృవీకరించండి",
    enterOtp: "OTP నమోదు చేయండి",
    backToLogin: "← లాగిన్‌కు తిరిగి వెళ్లండి",
    forgotPasswordTitle: "పాస్‌వర్డ్ మర్చిపోయారా",
    forgotPasswordDescription:
      "పాస్‌వర్డ్ రీసెట్ చేయడానికి మీ ఇమెయిల్ లేదా మొబైల్ నంబర్ నమోదు చేయండి.",
    resetPassword: "పాస్‌వర్డ్ రీసెట్",
    newPassword: "కొత్త పాస్‌వర్డ్",
    confirmPassword: "పాస్‌వర్డ్ నిర్ధారించండి",
    resetPasswordButton: "పాస్‌వర్డ్ రీసెట్ చేయండి",
    createAccount: "ఖాతా సృష్టించండి",
    fullName: "పూర్తి పేరు",
    signUpButton: "ఖాతా సృష్టించండి",
    otpDescription:
      "మీ మొబైల్ నంబర్‌కు పంపిన OTP నమోదు చేయండి.",
    resetOtpDescription:
      "OTP నమోదు చేసి కొత్త పాస్‌వర్డ్ సృష్టించండి.",

    dashboardTag: "AGRIGUARD డ్యాష్‌బోర్డ్",
    selectCrop: "పంటను ఎంచుకోండి",
    selectCropDescription:
      "వ్యాధి విశ్లేషణ ప్రారంభించడానికి పంటను ఎంచుకోండి.",

    backDashboard: "← Dashboard‌కు తిరిగి వెళ్లండి",
    analysisTag: "పంట విశ్లేషణ",
    healthAnalysis: "ఆరోగ్య విశ్లేషణ",
    uploadLeaf: "ఆకు చిత్రాన్ని Upload చేయండి",
    uploadDescription:
      "మద్దతు ఉన్న చిత్ర ఫార్మాట్లు: JPG, JPEG, PNG",
    chooseImage: "చిత్రాన్ని ఎంచుకోండి",
    selected: "ఎంచుకున్నది:",
    analyzing: "విశ్లేషిస్తోంది...",
    analyzeImage: "చిత్రాన్ని విశ్లేషించండి",

    plantStatus: "మొక్క స్థితి:",
    disease: "వ్యాధి",
    confidence: "నమ్మక స్థాయి",
    severity: "తీవ్రత",
    lowConfidence: "తక్కువ నమ్మకం. మంచి వెలుతురులో ఆకుకు దగ్గరగా మళ్లీ ఫోటో తీయండి; ఈ ఫలితం అంచనా మాత్రమే.",
    pest: "పురుగు",
    recommendedAction: "సిఫార్సు చేసిన చర్య",
    prevention: "నివారణ",
    notAvailable: "అందుబాటులో లేదు",
    notDetected: "గుర్తించబడలేదు",
    tomatoHealth: "టమాటా ఆరోగ్య విశ్లేషణ",

    footerDescription:
      "పంట ఆరోగ్య గుర్తింపు వ్యవస్థ.",
    footerProject:
      "వ్యవసాయ పంటల కోసం కంప్యూటర్ విజన్ ఆధారిత పురుగు మరియు వ్యాధి గుర్తింపు వ్యవస్థ",
    footerBottom: "© 2026 AgriGuard. విద్యా ప్రాజెక్ట్.",

    uploadFirst: "ముందుగా పంట ఆకు చిత్రాన్ని Upload చేయండి.",
    selectCropFirst: "ముందుగా పంటను ఎంచుకోండి.",
    modelNotConnected:
      "మోడల్ ఇంకా కనెక్ట్ కాలేదు. ప్రస్తుతం Tomato విశ్లేషణ మాత్రమే అందుబాటులో ఉంది.",
    serverError: "సర్వర్ లోపాన్ని చూపించింది.",
    backendError:
      "సర్వర్‌కు కనెక్ట్ కాలేకపోయింది. FastAPI port 8080లో నడుస్తుందో లేదో చూడండి.",
  },

  Hindi: {
    home: "होम",
    about: "हमारे बारे में",
    guidance: "मार्गदर्शन",
    dashboard: "डैशबोर्ड",
    login: "लॉगिन",
    logout: "लॉगआउट",
    language: "भाषा",

    heroTag: "स्मार्ट कृषि",
    heroTitle1: "स्मार्ट फसल",
    heroTitle2: " स्वास्थ्य पहचान",
    heroDescription:
      "आधुनिक कंप्यूटर विज़न तकनीक का उपयोग करके फसल रोगों का पता लगाएँ। पत्ती की तस्वीर Upload करें और तुरंत स्वास्थ्य विश्लेषण प्राप्त करें।",
    startAnalysis: "विश्लेषण शुरू करें →",

    whyAgriGuard: "AGRIGUARD क्यों?",
    intelligentProtection: "बुद्धिमान फसल सुरक्षा",

    aiDetection: "फसल पहचान",
    aiDetectionDesc:
      "कंप्यूटर विज़न मॉडल का उपयोग करके फसल की पत्ती की तस्वीरों का विश्लेषण करें।",
    fastAnalysis: "तेज़ विश्लेषण",
    fastAnalysisDesc:
      "तस्वीर Upload करने के बाद जल्दी से रोग की भविष्यवाणी प्राप्त करें।",
    cropGuidance: "फसल मार्गदर्शन",
    cropGuidanceDesc:
      "अनुशंसित कार्य और रोकथाम की जानकारी प्राप्त करें।",

    supportedCrops: "समर्थित फसलें",
    analyzeYourCrops: "अपनी फसलों का विश्लेषण करें",
    analyze: "विश्लेषण करें",
    analyzeCrop: "फसल का विश्लेषण करें →",

    aboutTag: "AGRIGUARD के बारे में",
    aboutTitle: "कृषि के लिए कंप्यूटर विज़न",
    about1:
      "AgriGuard एक फसल स्वास्थ्य पहचान प्रणाली है जो पत्ती की तस्वीरों से पौधों के रोगों की पहचान करने में सहायता करती है।",
    about2:
      "यह सिस्टम Upload की गई तस्वीरों का विश्लेषण करता है और अनुमानित पौधे की स्थिति के बारे में जानकारी देता है।",
    about3:
      "यह प्रोजेक्ट दिखाता है कि आधुनिक कंप्यूटर विज़न तकनीक का उपयोग कृषि में कैसे किया जा सकता है।",

    guidanceTag: "किसान मार्गदर्शन",
    guidanceTitle: "AgriGuard का उपयोग कैसे करें",
    guidanceDescription:
      "अपनी फसल की पत्ती का विश्लेषण करने और पौधे के स्वास्थ्य परिणाम को समझने के लिए इन आसान चरणों का पालन करें।",

    step1: "लॉगिन करें",
    step1Desc:
      "Login बटन पर क्लिक करें और AgriGuard Dashboard पर जाएँ.",
    step2: "फसल चुनें",
    step2Desc:
      "जिस फसल का विश्लेषण करना है उसे चुनें: Tomato, Maize या Rice.",
    step3: "पत्ती की तस्वीर Upload करें",
    step3Desc:
      "फसल की पत्ती की स्पष्ट JPG, JPEG या PNG तस्वीर Upload करें.",
    step4: "तस्वीर का विश्लेषण करें",
    step4Desc:
      "तस्वीर का विश्लेषण करने के लिए Analyze Image बटन पर क्लिक करें.",
    step5: "परिणाम देखें",
    step5Desc:
      "पौधे की स्थिति, रोग, Confidence, Severity और सुझाव देखें.",

    welcomeBack: "वापसी पर स्वागत है",
    loginDescription:
      "फसल विश्लेषण Dashboard का उपयोग करने के लिए Login करें.",
    continueDashboard: "Dashboard पर जाएँ",

    // LOGIN
    emailOrPhone: "ईमेल या फोन नंबर",
    password: "पासवर्ड",
    enterPassword: "पासवर्ड दर्ज करें",
    loginButton: "लॉगिन",
    forgotPassword: "पासवर्ड भूल गए?",
    loginWithOtp: "मोबाइल OTP से लॉगिन",
    dontHaveAccount: "खाता नहीं है?",
    signUp: "साइन अप",
    mobileNumber: "मोबाइल नंबर",
    sendOtp: "OTP भेजें",
    verifyOtp: "OTP सत्यापित करें",
    enterOtp: "OTP दर्ज करें",
    backToLogin: "← लॉगिन पर वापस जाएँ",
    forgotPasswordTitle: "पासवर्ड भूल गए",
    forgotPasswordDescription:
      "पासवर्ड रीसेट करने के लिए अपना ईमेल या मोबाइल नंबर दर्ज करें.",
    resetPassword: "पासवर्ड रीसेट",
    newPassword: "नया पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    resetPasswordButton: "पासवर्ड रीसेट करें",
    createAccount: "खाता बनाएँ",
    fullName: "पूरा नाम",
    signUpButton: "खाता बनाएँ",
    otpDescription:
      "अपने मोबाइल नंबर पर भेजा गया OTP दर्ज करें.",
    resetOtpDescription:
      "OTP दर्ज करें और अपना नया पासवर्ड बनाएँ.",

    dashboardTag: "AGRIGUARD डैशबोर्ड",
    selectCrop: "फसल चुनें",
    selectCropDescription:
      "रोग विश्लेषण शुरू करने के लिए एक फसल चुनें.",

    backDashboard: "← Dashboard पर वापस जाएँ",
    analysisTag: "फसल विश्लेषण",
    healthAnalysis: "स्वास्थ्य विश्लेषण",
    uploadLeaf: "पत्ती की तस्वीर Upload करें",
    uploadDescription:
      "समर्थित चित्र प्रारूप: JPG, JPEG, PNG",
    chooseImage: "तस्वीर चुनें",
    selected: "चयनित:",
    analyzing: "विश्लेषण हो रहा है...",
    analyzeImage: "तस्वीर का विश्लेषण करें",

    plantStatus: "पौधे की स्थिति:",
    disease: "रोग",
    confidence: "विश्वास स्तर",
    severity: "गंभीरता",
    lowConfidence: "कम विश्वास। अच्छी रोशनी में पत्ते के पास से दोबारा फोटो लें; इस परिणाम को अनुमान ही समझें।",
    pest: "कीट",
    recommendedAction: "अनुशंसित कार्य",
    prevention: "रोकथाम",
    notAvailable: "उपलब्ध नहीं",
    notDetected: "पता नहीं चला",
    tomatoHealth: "टमाटर स्वास्थ्य विश्लेषण",

    footerDescription:
      "फसल स्वास्थ्य पहचान प्रणाली।",
    footerProject:
      "कृषि फसलों के लिए कंप्यूटर विज़न आधारित कीट और रोग पहचान प्रणाली",
    footerBottom: "© 2026 AgriGuard. शैक्षणिक प्रोजेक्ट।",

    uploadFirst: "कृपया पहले फसल की पत्ती की तस्वीर Upload करें।",
    selectCropFirst: "कृपया पहले फसल चुनें।",
    modelNotConnected:
      "मॉडल अभी कनेक्ट नहीं है। वर्तमान में केवल Tomato विश्लेषण उपलब्ध है।",
    serverError: "सर्वर ने एक त्रुटि दिखाई।",
    backendError:
      "सर्वर से कनेक्ट नहीं हो पाया। सुनिश्चित करें कि FastAPI port 8080 पर चल रहा है।",
  },

  Kannada: {
    home: "ಮುಖಪುಟ",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    guidance: "ಮಾರ್ಗದರ್ಶನ",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    login: "ಲಾಗಿನ್",
    logout: "ಲಾಗೌಟ್",
    language: "ಭಾಷೆ",

    heroTag: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ",
    heroTitle1: "ಸ್ಮಾರ್ಟ್ ಬೆಳೆ",
    heroTitle2: " ಆರೋಗ್ಯ ಪತ್ತೆ",
    heroDescription:
      "ಆಧುನಿಕ ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ತಂತ್ರಜ್ಞಾನ ಬಳಸಿ ಬೆಳೆ ರೋಗಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಿ. ಎಲೆಯ ಚಿತ್ರವನ್ನು Upload ಮಾಡಿ ತಕ್ಷಣ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ ಪಡೆಯಿರಿ.",
    startAnalysis: "ವಿಶ್ಲೇಷಣೆ ಪ್ರಾರಂಭಿಸಿ →",

    whyAgriGuard: "AGRIGUARD ಏಕೆ?",
    intelligentProtection: "ಬುದ್ಧಿವಂತ ಬೆಳೆ ರಕ್ಷಣೆ",

    aiDetection: "ಬೆಳೆ ಪತ್ತೆ",
    aiDetectionDesc:
      "ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ಮಾದರಿಯನ್ನು ಬಳಸಿ ಬೆಳೆ ಎಲೆಗಳ ಚಿತ್ರಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ.",
    fastAnalysis: "ವೇಗವಾದ ವಿಶ್ಲೇಷಣೆ",
    fastAnalysisDesc:
      "ಚಿತ್ರವನ್ನು Upload ಮಾಡಿದ ನಂತರ ರೋಗದ ಮುನ್ಸೂಚನೆಯನ್ನು ವೇಗವಾಗಿ ಪಡೆಯಿರಿ.",
    cropGuidance: "ಬೆಳೆ ಮಾರ್ಗದರ್ಶನ",
    cropGuidanceDesc:
      "ಶಿಫಾರಸು ಮಾಡಿದ ಕ್ರಮಗಳು ಮತ್ತು ತಡೆಗಟ್ಟುವ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಿರಿ.",

    supportedCrops: "ಬೆಂಬಲಿತ ಬೆಳೆಗಳು",
    analyzeYourCrops: "ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    analyze: "ವಿಶ್ಲೇಷಿಸಿ",
    analyzeCrop: "ಬೆಳೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ →",

    aboutTag: "AGRIGUARD ಬಗ್ಗೆ",
    aboutTitle: "ಕೃಷಿಗಾಗಿ ಕಂಪ್ಯೂಟರ್ ವಿಷನ್",
    about1:
      "AgriGuard ಎಲೆಗಳ ಚಿತ್ರಗಳಿಂದ ಸಸ್ಯ ರೋಗಗಳನ್ನು ಗುರುತಿಸಲು ಸಹಾಯ ಮಾಡುವ ಬೆಳೆ ಆರೋಗ್ಯ ಪತ್ತೆ ವ್ಯವಸ್ಥೆಯಾಗಿದೆ.",
    about2:
      "ಈ ವ್ಯವಸ್ಥೆಯು Upload ಮಾಡಿದ ಚಿತ್ರಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ, ಊಹಿಸಲಾದ ಸಸ್ಯದ ಸ್ಥಿತಿಯ ಬಗ್ಗೆ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ.",
    about3:
      "ಆಧುನಿಕ ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ತಂತ್ರಜ್ಞಾನ ಅನ್ನು ಕೃಷಿಯಲ್ಲಿ ಹೇಗೆ ಬಳಸಬಹುದು ಎಂಬುದನ್ನು ಈ ಪ್ರಾಜೆಕ್ಟ್ ತೋರಿಸುತ್ತದೆ.",

    guidanceTag: "ರೈತರ ಮಾರ್ಗದರ್ಶನ",
    guidanceTitle: "AgriGuard ಅನ್ನು ಹೇಗೆ ಬಳಸುವುದು",
    guidanceDescription:
      "ನಿಮ್ಮ ಬೆಳೆಯ ಎಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಮತ್ತು ಸಸ್ಯ ಆರೋಗ್ಯ ಫಲಿತಾಂಶವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಈ ಸರಳ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.",

    step1: "ಲಾಗಿನ್ ಮಾಡಿ",
    step1Desc:
      "Login ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ AgriGuard Dashboard ಗೆ ಹೋಗಿ.",
    step2: "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ",
    step2Desc:
      "ವಿಶ್ಲೇಷಿಸಬೇಕಾದ ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ: Tomato, Maize ಅಥವಾ Rice.",
    step3: "ಎಲೆಯ ಚಿತ್ರವನ್ನು Upload ಮಾಡಿ",
    step3Desc:
      "ಬೆಳೆಯ ಎಲೆಯ ಸ್ಪಷ್ಟವಾದ JPG, JPEG ಅಥವಾ PNG ಚಿತ್ರವನ್ನು Upload ಮಾಡಿ.",
    step4: "ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    step4Desc:
      "ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಣೆಗೆ ಕಳುಹಿಸಲು Analyze Image ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    step5: "ಫಲಿತಾಂಶವನ್ನು ನೋಡಿ",
    step5Desc:
      "ಸಸ್ಯದ ಸ್ಥಿತಿ, ರೋಗ, Confidence, Severity ಮತ್ತು ಸಲಹೆಗಳನ್ನು ನೋಡಿ.",

    welcomeBack: "ಮತ್ತೆ ಸ್ವಾಗತ",
    loginDescription:
      "ಬೆಳೆ ವಿಶ್ಲೇಷಣೆ Dashboard ಅನ್ನು ಬಳಸಲು Login ಮಾಡಿ.",
    continueDashboard: "Dashboard ಗೆ ಮುಂದುವರಿಯಿರಿ",

    // LOGIN
    emailOrPhone: "ಇಮೇಲ್ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    enterPassword: "ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
    loginButton: "ಲಾಗಿನ್",
    forgotPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
    loginWithOtp: "ಮೊಬೈಲ್ OTP ಮೂಲಕ ಲಾಗಿನ್",
    dontHaveAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
    signUp: "ಸೈನ್ ಅಪ್",
    mobileNumber: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    sendOtp: "OTP ಕಳುಹಿಸಿ",
    verifyOtp: "OTP ಪರಿಶೀಲಿಸಿ",
    enterOtp: "OTP ನಮೂದಿಸಿ",
    backToLogin: "← ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
    forgotPasswordTitle: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ",
    forgotPasswordDescription:
      "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಲು ನಿಮ್ಮ ಇಮೇಲ್ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
    resetPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
    newPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್",
    confirmPassword: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
    resetPasswordButton: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
    createAccount: "ಖಾತೆ ರಚಿಸಿ",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    signUpButton: "ಖಾತೆ ರಚಿಸಿ",
    otpDescription:
      "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಕಳುಹಿಸಲಾದ OTP ನಮೂದಿಸಿ.",
    resetOtpDescription:
      "OTP ನಮೂದಿಸಿ ಮತ್ತು ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ.",

    dashboardTag: "AGRIGUARD ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    selectCrop: "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ",
    selectCropDescription:
      "ರೋಗ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ಬೆಳೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",

    backDashboard: "← Dashboard ಗೆ ಹಿಂತಿರುಗಿ",
    analysisTag: "ಬೆಳೆ ವಿಶ್ಲೇಷಣೆ",
    healthAnalysis: "ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ",
    uploadLeaf: "ಎಲೆಯ ಚಿತ್ರವನ್ನು Upload ಮಾಡಿ",
    uploadDescription:
      "ಬೆಂಬಲಿತ ಚಿತ್ರ ಫಾರ್ಮ್ಯಾಟ್‌ಗಳು: JPG, JPEG, PNG",
    chooseImage: "ಚಿತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ",
    selected: "ಆಯ್ಕೆ ಮಾಡಿದ್ದು:",
    analyzing: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    analyzeImage: "ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಿ",

    plantStatus: "ಸಸ್ಯದ ಸ್ಥಿತಿ:",
    disease: "ರೋಗ",
    confidence: "ನಂಬಿಕೆ ಮಟ್ಟ",
    severity: "ತೀವ್ರತೆ",
    lowConfidence: "ಕಡಿಮೆ ವಿಶ್ವಾಸ. ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿ ಎಲೆಗೆ ಹತ್ತಿರದಿಂದ ಮತ್ತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ; ಈ ಫಲಿತಾಂಶ ಕೇವಲ ಅಂದಾಜು.",
    pest: "ಕೀಟ",
    recommendedAction: "ಶಿಫಾರಸು ಮಾಡಿದ ಕ್ರಮ",
    prevention: "ತಡೆಗಟ್ಟುವಿಕೆ",
    notAvailable: "ಲಭ್ಯವಿಲ್ಲ",
    notDetected: "ಪತ್ತೆಯಾಗಿಲ್ಲ",
    tomatoHealth: "ಟೊಮೆಟೊ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ",

    footerDescription:
      "ಬೆಳೆ ಆರೋಗ್ಯ ಪತ್ತೆ ವ್ಯವಸ್ಥೆ.",
    footerProject:
      "ಕೃಷಿ ಬೆಳೆಗಳಿಗಾಗಿ ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ಆಧಾರಿತ ಕೀಟ ಮತ್ತು ರೋಗ ಪತ್ತೆ ವ್ಯವಸ್ಥೆ",
    footerBottom: "© 2026 AgriGuard. ಶೈಕ್ಷಣಿಕ ಪ್ರಾಜೆಕ್ಟ್.",

    uploadFirst: "ದಯವಿಟ್ಟು ಮೊದಲು ಬೆಳೆ ಎಲೆಯ ಚಿತ್ರವನ್ನು Upload ಮಾಡಿ.",
    selectCropFirst: "ದಯವಿಟ್ಟು ಮೊದಲು ಬೆಳೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
    modelNotConnected:
      "ಮಾದರಿ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ. ಪ್ರಸ್ತುತ Tomato ವಿಶ್ಲೇಷಣೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ.",
    serverError: "ಸರ್ವರ್ ದೋಷವನ್ನು ತೋರಿಸಿದೆ.",
    backendError:
      "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. FastAPI port 8080 ನಲ್ಲಿ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
  },
};

const cropTranslations = {
  English: {
    tomato: {
      name: "Tomato",
      description: "Detect common tomato leaf diseases.",
    },
    maize: {
      name: "Maize",
      description: "Analyze maize leaves for diseases.",
    },
    rice: {
      name: "Rice",
      description: "Detect common rice diseases.",
    },
  },

  Telugu: {
    tomato: {
      name: "టమాటా",
      description: "సాధారణ టమాటా ఆకు వ్యాధులను గుర్తించండి.",
    },
    maize: {
      name: "మొక్కజొన్న",
      description: "మొక్కజొన్న ఆకులను వ్యాధుల కోసం విశ్లేషించండి.",
    },
    rice: {
      name: "వరి",
      description: "సాధారణ వరి వ్యాధులను గుర్తించండి.",
    },
  },

  Hindi: {
    tomato: {
      name: "टमाटर",
      description: "टमाटर की सामान्य पत्ती के रोगों का पता लगाएँ।",
    },
    maize: {
      name: "मक्का",
      description: "मक्के की पत्तियों का रोगों के लिए विश्लेषण करें।",
    },
    rice: {
      name: "चावल",
      description: "चावल के सामान्य रोगों का पता लगाएँ।",
    },
  },

  Kannada: {
    tomato: {
      name: "ಟೊಮೆಟೊ",
      description: "ಸಾಮಾನ್ಯ ಟೊಮೆಟೊ ಎಲೆ ರೋಗಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಿ.",
    },
    maize: {
      name: "ಮೆಕ್ಕೆಜೋಳ",
      description: "ಮೆಕ್ಕೆಜೋಳದ ಎಲೆಗಳನ್ನು ರೋಗಗಳಿಗಾಗಿ ವಿಶ್ಲೇಷಿಸಿ.",
    },
    rice: {
      name: "ಅಕ್ಕಿ",
      description: "ಸಾಮಾನ್ಯ ಅಕ್ಕಿ ರೋಗಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಿ.",
    },
  },
};

function App() {
  const [page, setPage] = useState("home");
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // ================= LOGIN STATES =================

  const [loginMode, setLoginMode] = useState("login");
  const [loginInput, setLoginInput] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [otp, setOtp] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupInput, setSignupInput] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  // ================= LANGUAGE FOR WHOLE WEBSITE =================

  const [language, setLanguage] = useState("English");

  const t = translations[language];

  const getCropName = (cropId) => {
    return cropTranslations[language][cropId].name;
  };

  const getCropDescription = (cropId) => {
    return cropTranslations[language][cropId].description;
  };

  const goToPage = (newPage) => {
    setPage(newPage);
    setError("");

    if (newPage === "login") {
      setLoginMode("login");
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  // ================= LOGIN =================

  const handleLogin = () => {
    if (!loginInput || !password) {
      setError("Please enter your email/phone and password.");
      return;
    }

    setError("");
    setLoggedIn(true);
    setPage("dashboard");
  };

  // ================= OTP LOGIN =================

  const handleSendOtp = () => {
    if (!loginInput) {
      setError("Please enter your mobile number.");
      return;
    }

    setError("");

    // Demo OTP
    alert("Demo OTP: 123456");

    setLoginMode("verifyOtp");
  };

  const handleVerifyOtp = () => {
    if (!otp) {
      setError("Please enter OTP.");
      return;
    }

    if (otp !== "123456") {
      setError("Invalid OTP. Please use the demo OTP: 123456");
      return;
    }

    setError("");
    setLoggedIn(true);
    setPage("dashboard");
    setLoginMode("login");
    setOtp("");
  };

  // ================= FORGOT PASSWORD =================

  const handleForgotPassword = () => {
    if (!loginInput) {
      setError("Please enter your email or mobile number.");
      return;
    }

    setError("");

    // Demo OTP
    alert("Demo OTP: 123456");

    setLoginMode("forgotOtp");
  };

  const handleResetPassword = () => {
    if (!otp || !newPassword || !confirmPassword) {
      setError("Please fill all fields.");
      return;
    }

    if (otp !== "123456") {
      setError("Invalid OTP. Please use the demo OTP: 123456");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");

    alert("Password reset successfully.");

    setLoginMode("login");
    setOtp("");
    setNewPassword("");
    setConfirmPassword("");
  };

  // ================= SIGN UP =================

  const handleSignup = () => {
    if (!signupName || !signupInput || !signupPassword) {
      setError("Please fill all sign up fields.");
      return;
    }

    setError("");

    alert("Account created successfully.");

    setLoginInput(signupInput);
    setPassword(signupPassword);

    setSignupName("");
    setSignupInput("");
    setSignupPassword("");

    setLoginMode("login");
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setSelectedCrop(null);
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setPage("home");

    setLoginMode("login");
    setLoginInput("");
    setPassword("");
    setOtp("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const selectCrop = (crop) => {
    setSelectedCrop(crop);
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError("");
    setPage("analyze");
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setError("");
  };

  const analyzeImage = async () => {
    if (!selectedFile) {
      setError(t.uploadFirst);
      return;
    }

    if (!selectedCrop) {
      setError(t.selectCropFirst);
      return;
    }

    setLoading(true);
    setResult(null);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("crop", selectedCrop.id);
const response = await fetch("http://127.0.0.1:8080/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || t.serverError);
      }

      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err.message || t.backendError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div
          className="logo"
          onClick={() => goToPage("home")}
        >
          🌿 AgriGuard
        </div>

        <div className="nav-links">

          <button onClick={() => goToPage("home")}>
            {t.home}
          </button>

          <button onClick={() => goToPage("about")}>
            {t.about}
          </button>

          <button onClick={() => goToPage("guidance")}>
            {t.guidance}
          </button>

          {loggedIn && (
            <button onClick={() => goToPage("dashboard")}>
              {t.dashboard}
            </button>
          )}

          {!loggedIn ? (
            <button
              className="nav-login"
              onClick={() => goToPage("login")}
            >
              {t.login}
            </button>
          ) : (
            <button
              className="nav-login"
              onClick={handleLogout}
            >
              {t.logout}
            </button>
          )}

          {/* LANGUAGE SELECTOR */}

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="language-selector"
          >
            <option value="English">English</option>
            <option value="Telugu">తెలుగు</option>
            <option value="Hindi">हिंदी</option>
            <option value="Kannada">ಕನ್ನಡ</option>
          </select>

        </div>

      </nav>


      {/* ================= HOME ================= */}

      {page === "home" && (

        <main>

          <section className="hero">

            <div className="hero-content">

              <p className="hero-tag">
                {t.heroTag}
              </p>

              <h1>
                {t.heroTitle1}
                <span>{t.heroTitle2}</span>
              </h1>

              <p className="hero-description">
                {t.heroDescription}
              </p>

              <button
                className="primary-button"
                onClick={() =>
                  loggedIn
                    ? goToPage("dashboard")
                    : goToPage("login")
                }
              >
                {t.startAnalysis}
              </button>

            </div>

            <div className="hero-image">

              <img
                src="/images/hero.jpg"
                alt="Agriculture"
              />

            </div>

          </section>


          {/* FEATURES */}

          <section className="section">

            <div className="section-heading">

              <p>{t.whyAgriGuard}</p>

              <h2>
                {t.intelligentProtection}
              </h2>

            </div>

            <div className="feature-grid">

              <div className="feature-card">

                <div className="feature-icon">
                  🤖
                </div>

                <h3>
                  {t.aiDetection}
                </h3>

                <p>
                  {t.aiDetectionDesc}
                </p>

              </div>


              <div className="feature-card">

                <div className="feature-icon">
                  ⚡
                </div>

                <h3>
                  {t.fastAnalysis}
                </h3>

                <p>
                  {t.fastAnalysisDesc}
                </p>

              </div>


              <div className="feature-card">

                <div className="feature-icon">
                  🌱
                </div>

                <h3>
                  {t.cropGuidance}
                </h3>

                <p>
                  {t.cropGuidanceDesc}
                </p>

              </div>

            </div>

          </section>


          {/* CROPS */}

          <section className="section crop-section">

            <div className="section-heading">

              <p>
                {t.supportedCrops}
              </p>

              <h2>
                {t.analyzeYourCrops}
              </h2>

            </div>

            <div className="crop-grid">

              {crops.map((crop) => (

                <div
                  className="crop-card"
                  key={crop.id}
                >

                  <img
                    src={crop.image}
                    alt={getCropName(crop.id)}
                  />

                  <div className="crop-card-content">

                    <h3>
                      {getCropName(crop.id)}
                    </h3>

                    <p>
                      {getCropDescription(crop.id)}
                    </p>

                    <button
                      onClick={() => {
                        if (loggedIn) {
                          selectCrop(crop);
                        } else {
                          goToPage("login");
                        }
                      }}
                    >
                      {t.analyze} {getCropName(crop.id)} →
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </section>

        </main>

      )}


      {/* ================= ABOUT ================= */}

      {page === "about" && (

        <main className="page-container">

          <section className="simple-page">

            <p className="page-tag">
              {t.aboutTag}
            </p>

            <h1>
              {t.aboutTitle}
            </h1>

            <p>
              {t.about1}
            </p>

            <p>
              {t.about2}
            </p>

            <p>
              {t.about3}
            </p>

          </section>

        </main>

      )}


      {/* ================= GUIDANCE ================= */}

      {page === "guidance" && (

        <main className="page-container">

          <section className="simple-page">

            <p className="page-tag">
              {t.guidanceTag}
            </p>

            <h1>
              {t.guidanceTitle}
            </h1>

            <p>
              {t.guidanceDescription}
            </p>


            <div className="language-box">

              <label>
                {t.language}
              </label>

              <select
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value)
                }
              >

                <option value="English">
                  English
                </option>

                <option value="Telugu">
                  తెలుగు
                </option>

                <option value="Hindi">
                  हिंदी
                </option>

                <option value="Kannada">
                  ಕನ್ನಡ
                </option>

              </select>

            </div>


            <div className="guidance-content">

              <div className="guidance-step">

                <span>
                  01
                </span>

                <div>

                  <h3>
                    {t.step1}
                  </h3>

                  <p>
                    {t.step1Desc}
                  </p>

                </div>

              </div>


              <div className="guidance-step">

                <span>
                  02
                </span>

                <div>

                  <h3>
                    {t.step2}
                  </h3>

                  <p>
                    {t.step2Desc}
                  </p>

                </div>

              </div>


              <div className="guidance-step">

                <span>
                  03
                </span>

                <div>

                  <h3>
                    {t.step3}
                  </h3>

                  <p>
                    {t.step3Desc}
                  </p>

                </div>

              </div>


              <div className="guidance-step">

                <span>
                  04
                </span>

                <div>

                  <h3>
                    {t.step4}
                  </h3>

                  <p>
                    {t.step4Desc}
                  </p>

                </div>

              </div>


              <div className="guidance-step">

                <span>
                  05
                </span>

                <div>

                  <h3>
                    {t.step5}
                  </h3>

                  <p>
                    {t.step5Desc}
                  </p>

                </div>

              </div>

            </div>

          </section>

        </main>

      )}


      {/* ================= LOGIN ================= */}

      {page === "login" && (

        <main className="page-container">

          <section className="login-card">

            <div className="login-icon">
              🌿
            </div>

            <p className="page-tag">
              AGRIGUARD
            </p>


            {/* ================= NORMAL LOGIN ================= */}

            {loginMode === "login" && (

              <>

                <h1>
                  {t.welcomeBack}
                </h1>

                <p>
                  {t.loginDescription}
                </p>

                <div className="login-form">

                  <input
                    type="text"
                    placeholder={t.emailOrPhone}
                    value={loginInput}
                    onChange={(e) =>
                      setLoginInput(e.target.value)
                    }
                    className="login-input"
                  />


                  <div className="password-wrapper">

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder={t.enterPassword}
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      className="login-input"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword
                        ? "Hide"
                        : "Show"}
                    </button>

                  </div>


                  <button
                    className="forgot-button"
                    onClick={() => {
                      setError("");
                      setLoginMode("forgot");
                    }}
                  >
                    {t.forgotPassword}
                  </button>


                  <button
                    className="primary-button login-button"
                    onClick={handleLogin}
                  >
                    {t.loginButton}
                  </button>


                  <div className="login-divider">
                    <span>OR</span>
                  </div>


                  <button
                    className="otp-button"
                    onClick={() => {
                      setError("");
                      setLoginMode("otp");
                    }}
                  >
                    {t.loginWithOtp}
                  </button>


                  <p className="signup-text">

                    {t.dontHaveAccount}{" "}

                    <button
                      className="signup-button"
                      onClick={() => {
                        setError("");
                        setLoginMode("signup");
                      }}
                    >
                      {t.signUp}
                    </button>

                  </p>

                </div>

              </>

            )}


            {/* ================= MOBILE OTP ================= */}

            {loginMode === "otp" && (

              <>

                <h1>
                  {t.loginWithOtp}
                </h1>

                <p>
                  Enter your mobile number to receive OTP.
                </p>

                <div className="login-form">

                  <input
                    type="tel"
                    placeholder={t.mobileNumber}
                    value={loginInput}
                    onChange={(e) =>
                      setLoginInput(e.target.value)
                    }
                    className="login-input"
                  />


                  <button
                    className="primary-button login-button"
                    onClick={handleSendOtp}
                  >
                    {t.sendOtp}
                  </button>


                  <button
                    className="back-login-button"
                    onClick={() => {
                      setError("");
                      setLoginMode("login");
                    }}
                  >
                    {t.backToLogin}
                  </button>

                </div>

              </>

            )}


            {/* ================= VERIFY OTP ================= */}

            {loginMode === "verifyOtp" && (

              <>

                <h1>
                  {t.verifyOtp}
                </h1>

                <p>
                  {t.otpDescription}
                </p>

                <div className="login-form">

                  <input
                    type="text"
                    placeholder={t.enterOtp}
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value)
                    }
                    className="login-input"
                    maxLength="6"
                  />


                  <button
                    className="primary-button login-button"
                    onClick={handleVerifyOtp}
                  >
                    {t.verifyOtp}
                  </button>


                  <button
                    className="back-login-button"
                    onClick={() => {
                      setError("");
                      setLoginMode("otp");
                    }}
                  >
                    {t.backToLogin}
                  </button>

                </div>

              </>

            )}


            {/* ================= FORGOT PASSWORD ================= */}

            {loginMode === "forgot" && (

              <>

                <h1>
                  {t.forgotPasswordTitle}
                </h1>

                <p>
                  {t.forgotPasswordDescription}
                </p>

                <div className="login-form">

                  <input
                    type="text"
                    placeholder={t.emailOrPhone}
                    value={loginInput}
                    onChange={(e) =>
                      setLoginInput(e.target.value)
                    }
                    className="login-input"
                  />


                  <button
                    className="primary-button login-button"
                    onClick={handleForgotPassword}
                  >
                    {t.sendOtp}
                  </button>


                  <button
                    className="back-login-button"
                    onClick={() => {
                      setError("");
                      setLoginMode("login");
                    }}
                  >
                    {t.backToLogin}
                  </button>

                </div>

              </>

            )}


            {/* ================= RESET PASSWORD ================= */}

            {loginMode === "forgotOtp" && (

              <>

                <h1>
                  {t.resetPassword}
                </h1>

                <p>
                  {t.resetOtpDescription}
                </p>

                <div className="login-form">

                  <input
                    type="text"
                    placeholder={t.enterOtp}
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value)
                    }
                    className="login-input"
                    maxLength="6"
                  />


                  <input
                    type="password"
                    placeholder={t.newPassword}
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                    className="login-input"
                  />


                  <input
                    type="password"
                    placeholder={t.confirmPassword}
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    className="login-input"
                  />


                  <button
                    className="primary-button login-button"
                    onClick={handleResetPassword}
                  >
                    {t.resetPasswordButton}
                  </button>


                  <button
                    className="back-login-button"
                    onClick={() => {
                      setError("");
                      setLoginMode("login");
                    }}
                  >
                    {t.backToLogin}
                  </button>

                </div>

              </>

            )}


            {/* ================= SIGN UP ================= */}

            {loginMode === "signup" && (

              <>

                <h1>
                  {t.createAccount}
                </h1>

                <p>
                  Create your AgriGuard account.
                </p>

                <div className="login-form">

                  <input
                    type="text"
                    placeholder={t.fullName}
                    value={signupName}
                    onChange={(e) =>
                      setSignupName(e.target.value)
                    }
                    className="login-input"
                  />


                  <input
                    type="text"
                    placeholder={t.emailOrPhone}
                    value={signupInput}
                    onChange={(e) =>
                      setSignupInput(e.target.value)
                    }
                    className="login-input"
                  />


                  <div className="password-wrapper">

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder={t.enterPassword}
                      value={signupPassword}
                      onChange={(e) =>
                        setSignupPassword(e.target.value)
                      }
                      className="login-input"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword
                        ? "Hide"
                        : "Show"}
                    </button>

                  </div>


                  <button
                    className="primary-button login-button"
                    onClick={handleSignup}
                  >
                    {t.signUpButton}
                  </button>


                  <button
                    className="back-login-button"
                    onClick={() => {
                      setError("");
                      setLoginMode("login");
                    }}
                  >
                    {t.backToLogin}
                  </button>

                </div>

              </>

            )}


            {/* ================= LOGIN ERROR ================= */}

            {error && (

              <div className="login-error">
                ⚠️ {error}
              </div>

            )}

          </section>

        </main>

      )}


      {/* ================= DASHBOARD ================= */}

      {page === "dashboard" && loggedIn && (

        <main className="page-container">

          <section className="dashboard-header">

            <p className="page-tag">
              {t.dashboardTag}
            </p>

            <h1>
              {t.selectCrop}
            </h1>

            <p>
              {t.selectCropDescription}
            </p>

          </section>

          <div className="dashboard-grid">

            {crops.map((crop) => (

              <div
                className="dashboard-card"
                key={crop.id}
              >

                <img
                  src={crop.image}
                  alt={getCropName(crop.id)}
                />

                <div className="dashboard-card-body">

                  <h2>
                    {getCropName(crop.id)}
                  </h2>

                  <p>
                    {getCropDescription(crop.id)}
                  </p>

                  <button
                    className="primary-button"
                    onClick={() => selectCrop(crop)}
                  >
                    {t.analyzeCrop}
                  </button>

                </div>

              </div>

            ))}

          </div>

        </main>

      )}


      {/* ================= ANALYZE ================= */}

      {page === "analyze" && selectedCrop && (

        <main className="page-container">

          <section className="analyze-header">

            <button
              className="back-button"
              onClick={() => goToPage("dashboard")}
            >
              {t.backDashboard}
            </button>

            <p className="page-tag">
              {t.analysisTag}
            </p>

            <h1>
              {getCropName(selectedCrop.id)} {t.healthAnalysis}
            </h1>

            <p>
              Upload a clear image of a{" "}
              {getCropName(selectedCrop.id).toLowerCase()} leaf.
            </p>

          </section>


          <section className="upload-card">

            <div className="upload-icon">
              📷
            </div>

            <h2>
              {t.uploadLeaf}
            </h2>

            <p>
              {t.uploadDescription}
            </p>

            <label className="upload-label">

              {t.chooseImage}

              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
              />

            </label>


            {selectedFile && (

              <p className="file-name">
                {t.selected} {selectedFile.name}
              </p>

            )}


            {preview && (

              <div className="image-preview">

                <img
                  src={preview}
                  alt="Selected crop"
                />

              </div>

            )}


            <button
              className="primary-button analyze-button"
              onClick={analyzeImage}
              disabled={loading}
            >

              {loading
                ? t.analyzing
                : t.analyzeImage}

            </button>

          </section>


          {/* ERROR */}

          {error && (

            <div className="error-message">
              ⚠️ {error}
            </div>

          )}


          {/* ================= RESULT ================= */}

          {result && (
            <div className="result-card health-analysis">
              <div className="result-icon">🌿</div>

              <span className="result-label">
                {getCropName(result.crop)} HEALTH ANALYSIS
              </span>

              <div className="analysis-status">
                <span>🌿 {t.plantStatus}</span>
                <strong
                  className={
                    result.prediction === "Healthy"
                      ? "healthy-text"
                      : "diseased-text"
                  }
                >
                  {result.prediction === "Healthy"
                    ? "HEALTHY"
                    : "DISEASE DETECTED"}
                </strong>
              </div>

              <div className="analysis-row">
                <span>🦠 {t.disease}</span>
                <strong>
                  {result.prediction
                    ? result.prediction.replaceAll("_", " ")
                    : t.notAvailable}
                </strong>
              </div>

              <div className="analysis-row">
                <span>📊 {t.confidence}</span>
                <strong>{result.confidence ?? 0}%</strong>
              </div>

              {Number(result.confidence) < 50 && (
                <p className="low-confidence">{t.lowConfidence}</p>
              )}

              <p className="low-confidence">
                This is a preliminary result. Confirm the plant condition before treatment.
              </p>

              {/* DISEASE MANAGEMENT AND RECOMMENDATIONS */}
              {result.recommendation && (
                <div className="recommendation-section">
                  <h2>🌱 Plant Health Report</h2>

                  <h3>{result.recommendation.title}</h3>
                  <p>{result.recommendation.summary}</p>

                  <div className="recommendation-group">
                    <h3>✅ Recommended Actions</h3>
                    <ul>
                      {result.recommendation.actions?.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="recommendation-group">
                    <h3>🛡️ Prevention Methods</h3>
                    <ul>
                      {result.recommendation.prevention?.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pesticide-guidance">
                    <h3>🧪 Pesticide Recommendation</h3>
                    {Array.isArray(result.recommendation.pesticides) && result.recommendation.pesticides.length > 0 ? (
                      <ul>
                        {result.recommendation.pesticides.map((item, index) => (
                          <li key={index}>{typeof item === "string" ? item : item.name}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>No verified pesticide recommendation is available for this disease.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

        </main>

      )}


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-content">

          <div>

            <h3>
              🌿 AgriGuard
            </h3>

            <p>
              {t.footerDescription}
            </p>

          </div>


          <div>

            <p>
              {t.footerProject}
            </p>

          </div>

        </div>


        <div className="footer-bottom">
          {t.footerBottom}
        </div>

      </footer>

    </div>
  );
}

export default App;