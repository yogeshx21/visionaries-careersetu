// 4 languages: en, hi, hinglish, mr. Naya text add karna ho to har language me same key daalo.
const I18N = {
en:{nav_home:"Home",nav_dash:"Dashboard",nav_settings:"Settings",
 hero_title:"From classroom to career, with AI beside you",hero_sub:"Admissions, performance, resume, career path and interview practice. One platform for every student.",
 start:"Start now",explore:"See features",features_title:"Seven tools, one platform",how_title:"How it works",
 s1:"Create your profile",s2:"AI analyses your skills and marks",s3:"Get your career roadmap",
 team_title:"Team Visionaries",team_text:"Dream • Innovate • Build",welcome:"Your dashboard",choose_lang:"Choose your language",
 set_lang:"Language",set_theme:"Theme",set_sound:"Sound",set_font:"Font size",set_motion:"Animations",dark:"Dark",light:"Light",small:"Small",medium:"Medium",large:"Large",
 soon:"is coming soon",
 m:["Admission Assistant","Student Management","Performance Prediction","Resume Analyzer","Career Recommendation","Learning Path","Interview Prep"],
 d:["Ask about eligibility, fees and documents","Attendance, marks and notices","Predict grades and spot weak subjects","ATS score and fixes for your resume","Careers that fit your skills","A step-by-step plan with resources","Practice HR and technical rounds"]},
hi:{nav_home:"होम",nav_dash:"डैशबोर्ड",nav_settings:"सेटिंग्स",
 hero_title:"पढ़ाई से करियर तक, AI आपके साथ",hero_sub:"एडमिशन, परफॉर्मेंस, रिज्यूमे, करियर पाथ और इंटरव्यू प्रैक्टिस। हर स्टूडेंट के लिए एक प्लेटफ़ॉर्म।",
 start:"शुरू करें",explore:"फीचर्स देखें",features_title:"सात टूल, एक प्लेटफ़ॉर्म",how_title:"यह कैसे काम करता है",
 s1:"अपनी प्रोफ़ाइल बनाएं",s2:"AI आपकी स्किल और मार्क्स का विश्लेषण करे",s3:"अपना करियर रोडमैप पाएं",
 team_title:"टीम विज़नरीज़",team_text:"सपना देखो • नया सोचो • बनाओ",welcome:"आपका डैशबोर्ड",choose_lang:"अपनी भाषा चुनें",
 set_lang:"भाषा",set_theme:"थीम",set_sound:"आवाज़",set_font:"फ़ॉन्ट साइज़",set_motion:"एनिमेशन",dark:"डार्क",light:"लाइट",small:"छोटा",medium:"मध्यम",large:"बड़ा",
 soon:"जल्द आ रहा है",
 m:["एडमिशन असिस्टेंट","स्टूडेंट मैनेजमेंट","परफॉर्मेंस प्रेडिक्शन","रिज्यूमे एनालाइज़र","करियर सुझाव","लर्निंग पाथ","इंटरव्यू तैयारी"],
 d:["पात्रता, फीस और दस्तावेज़ के बारे में पूछें","अटेंडेंस, मार्क्स और नोटिस","ग्रेड का अनुमान और कमज़ोर विषय","रिज्यूमे का ATS स्कोर और सुधार","आपकी स्किल के हिसाब से करियर","संसाधनों के साथ स्टेप-बाय-स्टेप प्लान","HR और टेक्निकल राउंड की प्रैक्टिस"]},
hinglish:{nav_home:"Home",nav_dash:"Dashboard",nav_settings:"Settings",
 hero_title:"Padhai se Career tak, AI aapke saath",hero_sub:"Admission, performance, resume, career path aur interview practice. Har student ke liye ek platform.",
 start:"Shuru karo",explore:"Features dekho",features_title:"Saat tools, ek platform",how_title:"Ye kaise kaam karta hai",
 s1:"Apni profile banao",s2:"AI aapki skills aur marks analyze kare",s3:"Apna career roadmap pao",
 team_title:"Team Visionaries",team_text:"Dream • Innovate • Build",welcome:"Aapka dashboard",choose_lang:"Apni language chuno",
 set_lang:"Language",set_theme:"Theme",set_sound:"Sound",set_font:"Font size",set_motion:"Animations",dark:"Dark",light:"Light",small:"Chhota",medium:"Medium",large:"Bada",
 soon:"jaldi aa raha hai",
 m:["Admission Assistant","Student Management","Performance Prediction","Resume Analyzer","Career Recommendation","Learning Path","Interview Prep"],
 d:["Eligibility, fees aur documents pucho","Attendance, marks aur notices","Grade predict karo, weak subject pakdo","Resume ka ATS score aur sudhar","Skills ke hisaab se careers","Resources ke saath step-by-step plan","HR aur technical round ki practice"]},
mr:{nav_home:"मुख्यपृष्ठ",nav_dash:"डॅशबोर्ड",nav_settings:"सेटिंग्ज",
 hero_title:"शिक्षणापासून करिअरपर्यंत, AI तुमच्या सोबत",hero_sub:"प्रवेश, कामगिरी, रिझ्युमे, करिअर मार्ग आणि मुलाखत सराव. प्रत्येक विद्यार्थ्यासाठी एक प्लॅटफॉर्म.",
 start:"सुरू करा",explore:"वैशिष्ट्ये पहा",features_title:"सात साधने, एक प्लॅटफॉर्म",how_title:"हे कसे चालते",
 s1:"तुमची प्रोफाइल तयार करा",s2:"AI तुमची कौशल्ये आणि गुण तपासते",s3:"तुमचा करिअर रोडमॅप मिळवा",
 team_title:"टीम व्हिजनरीज",team_text:"स्वप्न पहा • नवे घडवा • बनवा",welcome:"तुमचा डॅशबोर्ड",choose_lang:"तुमची भाषा निवडा",
 set_lang:"भाषा",set_theme:"थीम",set_sound:"आवाज",set_font:"अक्षर आकार",set_motion:"अ‍ॅनिमेशन",dark:"गडद",light:"फिकट",small:"लहान",medium:"मध्यम",large:"मोठा",
 soon:"लवकरच येत आहे",
 m:["प्रवेश सहाय्यक","विद्यार्थी व्यवस्थापन","कामगिरी अंदाज","रिझ्युमे विश्लेषक","करिअर शिफारस","शिक्षण मार्ग","मुलाखत तयारी"],
 d:["पात्रता, फी आणि कागदपत्रांबद्दल विचारा","हजेरी, गुण आणि सूचना","गुणांचा अंदाज आणि कमकुवत विषय","रिझ्युमेचा ATS स्कोअर आणि सुधारणा","तुमच्या कौशल्यांना साजरे करिअर","साधनांसह टप्प्याटप्प्याने योजना","HR आणि तांत्रिक फेरीचा सराव"]}
};
Object.assign(I18N.en,{hero_title:"Plan your career from the first semester",st1:"tools in one place",st2:"languages",st3:"setup, runs in your browser",cta_title:"Ready to plan your career?",cta_sub:"Create your profile in under a minute."});
Object.assign(I18N.hi,{hero_title:"पहले सेमेस्टर से अपना करियर प्लान करें",st1:"टूल एक जगह",st2:"भाषाएँ",st3:"सेटअप, ब्राउज़र में चलता है",cta_title:"करियर प्लान करने के लिए तैयार?",cta_sub:"एक मिनट से कम में प्रोफ़ाइल बनाएं।"});
Object.assign(I18N.hinglish,{hero_title:"Pehle semester se apna career plan karo",st1:"tools ek jagah",st2:"languages",st3:"setup, browser me chalta hai",cta_title:"Career plan karne ke liye ready?",cta_sub:"Ek minute se kam me profile banao."});
Object.assign(I18N.mr,{hero_title:"पहिल्या सत्रापासून करिअरची योजना करा",st1:"साधने एकाच ठिकाणी",st2:"भाषा",st3:"सेटअप, ब्राउझरमध्ये चालते",cta_title:"करिअर ठरवायला तयार?",cta_sub:"एका मिनिटात प्रोफाइल तयार करा."});
