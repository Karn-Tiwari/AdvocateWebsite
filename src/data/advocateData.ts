import {
  BlogArticle,
  CustomPhotos,
  FaqItem,
  PracticeArea,
  SiteContactInfo,
} from '../types/legal';

export const DEFAULT_PHOTOS: CustomPhotos = {
  portraitUrl: '/images/advocate-portrait.jpg',
  libraryUrl: '/images/advocate-library.jpg',
};

export const INITIAL_CONTACT_INFO: SiteContactInfo = {
  name: {
    en: 'Advocate Bheemsen Tiwari',
    hi: 'अधिवक्ता भीमसेन तिवारी',
  },
  enrollmentNumber: 'UP11479/2023',
  court: {
    en: 'District & Sessions Court, Ayodhya',
    hi: 'जिला एवं सत्र न्यायालय, अयोध्या',
  },
  practiceSince: '2023',
  qualification: 'LLB',
  languages: {
    en: 'Hindi and English',
    hi: 'हिन्दी एवं अंग्रेजी',
  },
  location: {
    en: 'Ayodhya, Uttar Pradesh, India',
    hi: 'अयोध्या, उत्तर प्रदेश, भारत',
  },
  office: {
    en: 'Ayodhya District Court',
    hi: 'अयोध्या जिला न्यायालय',
  },
  chamber: {
    en: 'Shed Number 6',
    hi: 'शेड संख्या 6',
  },
  mobile: '9838245226',
  whatsapp: '9838245226',
  email: 'bheemtiwariofficial2310@gmail.com',
  timings: {
    en: 'Monday–Saturday, 10:00 AM–6:00 PM',
    hi: 'सोमवार–शनिवार, प्रातः 10:00 बजे – सायं 6:00 बजे',
  },
  googleMapsUrl: 'https://maps.app.goo.gl/oc5M44vpLBbdZ2BL9',
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'criminal-law',
    slug: 'criminal-law',
    iconName: 'shield',
    title: {
      en: 'Criminal Law',
      hi: 'आपराधिक विधि',
    },
    summary: {
      en: 'Legal representation, procedural guidance, and defense or complainant assistance in criminal matters before Magisterial and Sessions Courts.',
      hi: 'मजिस्ट्रेट एवं सत्र न्यायालयों में आपराधिक प्रकरणों से संबंधित विधिक प्रतिनिधित्व, प्रक्रियात्मक मार्गदर्शन तथा पक्षकार सहायता।',
    },
    details: {
      en: [
        'Representation in FIR-related proceedings, charge-sheet scrutiny, and criminal trial stages.',
        'Applications under applicable provisions of criminal procedure before District & Sessions Courts.',
        'Drafting of complaints, replies, revisions, and miscellaneous criminal applications.',
      ],
      hi: [
        'प्राथमिकी (FIR) से संबंधित कार्यवाहियों, आरोप-पत्र के अवलोकन एवं विचारण (ट्रायल) स्तर पर विधिक प्रतिनिधित्व।',
        'जिला एवं सत्र न्यायालयों में लागू आपराधिक प्रक्रिया के अंतर्गत प्रार्थना-पत्र एवं विधिक पैरवी।',
        'परिवाद, उत्तर, पुनरीक्षण एवं विविध आपराधिक प्रार्थना-पत्रों का विधिक प्रारूपण।',
      ],
    },
    note: {
      en: 'Informational summary — subject to Advocate’s confirmation and case assessment.',
      hi: 'सूचनात्मक विवरण — अधिवक्ता की पुष्टि एवं प्रकरण के परीक्षण के अधीन।',
    },
  },
  {
    id: 'civil-law',
    slug: 'civil-law',
    iconName: 'scale',
    title: {
      en: 'Civil Law',
      hi: 'दीवानी विधि',
    },
    summary: {
      en: 'Assistance in civil suits, injunctions, recovery proceedings, contractual disputes, and declaratory reliefs before Civil Courts.',
      hi: 'दीवानी न्यायालयों में दीवानी वाद, व्यादेश (स्टे), वसूली, संविदात्मक विवाद एवं घोषणात्मक अनुतोष से जुड़े मामलों में विधिक सहायता।',
    },
    details: {
      en: [
        'Drafting and filing of plaints, written statements, interim injunction applications, and civil replies.',
        'Representation in money recovery, specific performance, and contractual dispute suits.',
        'Issuance and response to formal legal notices in civil matters.',
      ],
      hi: [
        'वाद-पत्र, प्रतिवाद-पत्र (लिखित कथन), अंतरिम व्यादेश प्रार्थना-पत्र एवं उत्तरों का प्रारूपण एवं प्रस्तुतिकरण।',
        'धन वसूली, विनिर्दिष्ट अनुपालन एवं संविदात्मक विवादों से संबंधित दीवानी वादों में पैरवी।',
        'दीवानी मामलों में विधिक नोटिस (Legal Notice) भेजना एवं उनका उत्तर तैयार करना।',
      ],
    },
    note: {
      en: 'Informational summary — subject to Advocate’s confirmation and case assessment.',
      hi: 'सूचनात्मक विवरण — अधिवक्ता की पुष्टि एवं प्रकरण के परीक्षण के अधीन।',
    },
  },
  {
    id: 'property-disputes',
    slug: 'property-disputes',
    iconName: 'home',
    title: {
      en: 'Property Disputes',
      hi: 'संपत्ति विवाद',
    },
    summary: {
      en: 'Legal guidance and court representation in title disputes, partition suits, possession claims, and immovable property documentation review.',
      hi: 'स्वामित्व विवाद, बंटवारा वाद, कब्ज़ा संबंधी दावे एवं अचल संपत्ति दस्तावेज़ों के परीक्षण से जुड़े मामलों में विधिक मार्गदर्शन।',
    },
    details: {
      en: [
        'Suits for declaration of title, permanent injunction, and recovery of possession.',
        'Family or co-sharer partition proceedings and boundary dispute representation.',
        'Examination of sale deeds, revenue records, and property-related legal notices.',
      ],
      hi: [
        'स्वामित्व की घोषणा, स्थायी निषेधाज्ञा एवं कब्ज़ा बहाली से संबंधित दीवानी वाद।',
        'सह-स्वामियों अथवा पारिवारिक विभाजन (बंटवारा) एवं सीमा विवादों में न्यायालयीन पैरवी।',
        'बैनामा, राजस्व अभिलेख एवं संपत्ति से जुड़े विधिक दस्तावेज़ों तथा नोटिसों का अवलोकन।',
      ],
    },
    note: {
      en: 'Informational summary — subject to Advocate’s confirmation and case assessment.',
      hi: 'सूचनात्मक विवरण — अधिवक्ता की पुष्टि एवं प्रकरण के परीक्षण के अधीन।',
    },
  },
  {
    id: 'bail-matters',
    slug: 'bail-matters',
    iconName: 'landmark',
    title: {
      en: 'Bail Matters',
      hi: 'जमानत मामले',
    },
    summary: {
      en: 'Procedural preparation and representation for regular bail, anticipatory bail, and related bail applications before competent courts.',
      hi: 'सक्षम न्यायालयों में नियमित जमानत, अग्रिम जमानत एवं संबंधित जमानत प्रार्थना-पत्रों की तैयारी और विधिक पैरवी।',
    },
    details: {
      en: [
        'Preparation and argument of regular bail applications before Magistrate and Sessions Courts.',
        'Guidance and drafting for anticipatory bail applications where legally maintainable.',
        'Assistance with bail bond compliance, sureties verification, and release formalities.',
      ],
      hi: [
        'मजिस्ट्रेट एवं सत्र न्यायालयों में नियमित जमानत प्रार्थना-पत्रों का प्रारूपण एवं बहस।',
        'विधिक रूप से पोषणीय प्रकरणों में अग्रिम जमानत प्रार्थना-पत्रों से संबंधित मार्गदर्शन एवं प्रारूपण।',
        'जमानत मुचलका, जमानतदार सत्यापन एवं रिहाई की विधिक औपचारिकताओं में सहायता।',
      ],
    },
    note: {
      en: 'Informational summary — bail is strictly at the discretion of the Hon’ble Court.',
      hi: 'सूचनात्मक विवरण — जमानत पूर्णतः माननीय न्यायालय के विवेकाधिकार के अधीन होती है।',
    },
  },
  {
    id: 'family-law',
    slug: 'family-law',
    iconName: 'users',
    title: {
      en: 'Family Law',
      hi: 'पारिवारिक विधि',
    },
    summary: {
      en: 'Dignified legal guidance in matrimonial disputes, maintenance proceedings, child custody, and family settlements before Family Courts.',
      hi: 'पारिवारिक न्यायालयों में वैवाहिक विवाद, भरण-पोषण, बाल अभिरक्षा एवं पारिवारिक समझौतों से संबंधित संवेदनशील विधिक मार्गदर्शन।',
    },
    details: {
      en: [
        'Matrimonial petitions including mutual consent divorce, restitution of conjugal rights, and contested matters.',
        'Maintenance applications and replies under applicable personal and statutory laws.',
        'Child custody, visitation rights, and mediation-supported resolution guidance.',
      ],
      hi: [
        'आपसी सहमति से तलाक, दाम्पत्य अधिकारों की पुनर्स्थापना एवं अन्य वैवाहिक याचिकाओं में सहायता।',
        'लागू विधिक प्रावधानों के अंतर्गत भरण-पोषण प्रार्थना-पत्र एवं प्रतिवाद।',
        'बाल अभिरक्षा (कस्टडी), भेंट अधिकार एवं मध्यस्थता के माध्यम से समाधान संबंधी मार्गदर्शन।',
      ],
    },
    note: {
      en: 'Informational summary — subject to Advocate’s confirmation and case assessment.',
      hi: 'सूचनात्मक विवरण — अधिवक्ता की पुष्टि एवं प्रकरण के परीक्षण के अधीन।',
    },
  },
  {
    id: 'other-legal-matters',
    slug: 'other-legal-matters',
    iconName: 'file',
    title: {
      en: 'Other Legal Matters',
      hi: 'अन्य विधिक मामले',
    },
    summary: {
      en: 'Affidavits, legal notices, document verification, and miscellaneous district court proceedings, strictly subject to the Advocate’s confirmation.',
      hi: 'शपथ-पत्र, विधिक नोटिस, दस्तावेज़ सत्यापन एवं जिला न्यायालय से संबंधित अन्य विविध विधिक कार्य, अधिवक्ता की पुष्टि के अधीन।',
    },
    details: {
      en: [
        'Drafting of legal notices, replies, and statutory representations.',
        'General procedural consultation for District Court filings and documentation.',
        'Acceptance of any matter is subject to prior review of facts, jurisdiction, and conflict check.',
      ],
      hi: [
        'विधिक नोटिस, उत्तर एवं वैधानिक प्रतिवेदनों का प्रारूपण।',
        'जिला न्यायालय में दायर होने वाले विविध आवेदनों एवं दस्तावेज़ी प्रक्रिया पर सामान्य मार्गदर्शन।',
        'किसी भी प्रकरण को स्वीकार करना तथ्यों, क्षेत्राधिकार एवं पूर्व जांच के पश्चात अधिवक्ता की पुष्टि के अधीन है।',
      ],
    },
    note: {
      en: 'Strictly subject to Advocate Bheemsen Tiwari’s confirmation.',
      hi: 'पूर्णतः अधिवक्ता भीमसेन तिवारी की पुष्टि के अधीन।',
    },
  },
];

export const INITIAL_ARTICLES: BlogArticle[] = [
  {
    id: 'art-1',
    slug: 'understanding-bail-procedure-district-court',
    category: {
      en: 'Bail & Criminal Procedure',
      hi: 'जमानत एवं आपराधिक प्रक्रिया',
    },
    title: {
      en: 'Understanding Regular and Anticipatory Bail Procedures in District Courts',
      hi: 'जिला न्यायालयों में नियमित एवं अग्रिम जमानत की प्रक्रिया को समझें',
    },
    excerpt: {
      en: 'An informational overview of how bail applications are filed, what documents courts generally examine, and the distinction between regular and anticipatory bail.',
      hi: 'जमानत प्रार्थना-पत्र कैसे प्रस्तुत किए जाते हैं, न्यायालय किन दस्तावेज़ों का अवलोकन करते हैं तथा नियमित व अग्रिम जमानत में क्या अंतर है — एक सामान्य विधिक जानकारी।',
    },
    content: {
      en: [
        'Bail is an established procedural mechanism in criminal jurisprudence designed to balance personal liberty with the requirements of investigation and trial. In India, bail applications before District and Sessions Courts are governed by applicable statutory criminal procedure provisions.',
        'Regular Bail is generally sought after a person has been taken into custody in connection with an alleged offence. Depending on whether the offence is bailable or non-bailable, the application is presented before the competent Magistrate or the Court of Session.',
        'Anticipatory Bail, on the other hand, is a pre-arrest legal remedy sought before the Sessions Court or High Court when a person has a reasonable apprehension of arrest in a non-bailable offence.',
        'During consultation for a bail matter, carrying a copy of the FIR (if available), arrest memo or remand order, identity proof, and relevant background documents helps an advocate examine the procedural posture accurately. Grant or refusal of bail remains entirely within the judicial discretion of the Hon’ble Court.',
      ],
      hi: [
        'जमानत आपराधिक विधि की एक महत्वपूर्ण प्रक्रिया है, जिसका उद्देश्य व्यक्तिगत स्वतंत्रता और निष्पक्ष जांच या विचारण की आवश्यकता के बीच संतुलन बनाए रखना है। जिला एवं सत्र न्यायालयों में जमानत संबंधी प्रार्थना-पत्र लागू आपराधिक प्रक्रिया संहिता/अधिनियम के प्रावधानों के अंतर्गत सुने जाते हैं।',
        'नियमित जमानत (Regular Bail) सामान्यतः किसी व्यक्ति की गिरफ्तारी या न्यायिक अभिरक्षा में लिए जाने के पश्चात मांगी जाती है। अपराध जमानती है या गैर-जमानती, इसके आधार पर प्रार्थना-पत्र सक्षम मजिस्ट्रेट या सत्र न्यायालय के समक्ष प्रस्तुत किया जाता है।',
        'अग्रिम जमानत (Anticipatory Bail) एक गिरफ्तारी-पूर्व विधिक उपचार है, जिसे तब मांगा जाता है जब किसी व्यक्ति को किसी गैर-जमानती अपराध में गिरफ्तारी की युक्तियुक्त आशंका हो।',
        'जमानत संबंधी परामर्श के समय प्राथमिकी (FIR) की प्रति, गिरफ्तारी या रिमांड आदेश (यदि उपलब्ध हो), पहचान पत्र एवं संबंधित दस्तावेज़ साथ लाना प्रकरण को समझने में सहायक होता है। जमानत स्वीकार करना या अस्वीकार करना पूर्णतः माननीय न्यायालय के न्यायिक विवेकाधिकार के अधीन होता है।',
      ],
    },
    publishedAt: '2025-02-10',
    readTimeMinutes: 4,
    status: 'published',
    isApprovedByAdvocate: false,
  },
  {
    id: 'art-2',
    slug: 'essential-documents-property-dispute-consultation',
    category: {
      en: 'Property & Civil Law',
      hi: 'संपत्ति एवं दीवानी विधि',
    },
    title: {
      en: 'Essential Documents to Organize Before Consulting on a Property Dispute',
      hi: 'संपत्ति विवाद पर विधिक परामर्श से पूर्व कौन-से महत्वपूर्ण दस्तावेज़ तैयार रखें',
    },
    excerpt: {
      en: 'A practical checklist of title deeds, revenue extracts, and correspondence that help clarify factual timelines in civil and property disputes.',
      hi: 'बैनामा, खतौनी, नक्शा एवं पत्राचार जैसे आवश्यक दस्तावेज़ों की सूची, जो दीवानी और संपत्ति विवादों में तथ्यों को स्पष्ट करने में सहायक होते हैं।',
    },
    content: {
      en: [
        'Property and immovable land disputes in civil courts rely heavily on documentary chains of title, possession records, and chronological clarity. Before visiting a chamber for an initial consultation, organizing available records saves valuable time and avoids factual gaps.',
        'Key documents generally include registered sale deeds, gift deeds, partition deeds, or wills; latest revenue records such as Khatauni or Khasra extracts (where agricultural or rural land is involved); mutation orders; and municipal tax or electricity receipts showing possession.',
        'If any legal notice has been received or sent, or if a previous suit or revenue proceeding has occurred between the parties, copies of those pleadings and court orders should also be brought along.',
        'Keeping original documents safe while bringing legible photocopies for initial review is generally advisable. Specific legal remedies depend strictly on the facts, limitation period, and jurisdiction of each individual matter.',
      ],
      hi: [
        'दीवानी न्यायालयों में अचल संपत्ति एवं भूमि से जुड़े विवाद मुख्यतः स्वामित्व की श्रृंखला (चेन ऑफ टाइटल), कब्ज़े के प्रमाण और तिथिवार तथ्यों पर आधारित होते हैं। प्रारंभिक विधिक परामर्श से पूर्व उपलब्ध दस्तावेज़ों को व्यवस्थित कर लेना अत्यंत उपयोगी होता है।',
        'सामान्यतः उपयोगी दस्तावेज़ों में पंजीकृत बैनामा, दान-पत्र, बंटवारा-पत्र या वसीयत की प्रति; अद्यतन राजस्व अभिलेख जैसे खतौनी या खसरा उद्धरण; दाखिल-खारिज (नामांतरण) आदेश; तथा कब्ज़ा दर्शाने वाले नगर निगम कर या बिजली बिल आदि शामिल होते हैं।',
        'यदि पक्षकारों के बीच कोई विधिक नोटिस प्राप्त हुआ हो या भेजा गया हो, अथवा पूर्व में कोई दीवानी या राजस्व वाद चला हो, तो उसकी प्रतियां एवं न्यायालय के आदेश भी साथ लाएं।',
        'प्रारंभिक जांच के लिए मूल दस्तावेज़ सुरक्षित रखते हुए स्पष्ट छायाप्रति (फोटोकॉपी) लाना उचित रहता है। प्रत्येक प्रकरण में विधिक उपचार तथ्यों, परिसीमा अवधि एवं क्षेत्राधिकार पर निर्भर करता है।',
      ],
    },
    publishedAt: '2025-01-24',
    readTimeMinutes: 3,
    status: 'published',
    isApprovedByAdvocate: false,
  },
  {
    id: 'art-3',
    slug: 'rights-and-procedure-mutual-family-resolution',
    category: {
      en: 'Family Law',
      hi: 'पारिवारिक विधि',
    },
    title: {
      en: 'Role of Mediation and Statutory Procedure in Family Court Matters',
      hi: 'पारिवारिक न्यायालय के मामलों में मध्यस्थता एवं वैधानिक प्रक्रिया की भूमिका',
    },
    excerpt: {
      en: 'How Family Courts encourage amicable settlement through mediation alongside formal adjudication in matrimonial and maintenance proceedings.',
      hi: 'पारिवारिक न्यायालय किस प्रकार वैवाहिक एवं भरण-पोषण मामलों में औपचारिक सुनवाई के साथ-साथ मध्यस्थता के माध्यम से सौहार्दपूर्ण समाधान को प्रोत्साहित करते हैं।',
    },
    content: {
      en: [
        'Family Courts established under the Family Courts Act prioritize conciliation and dignified resolution of matrimonial and family disputes while safeguarding statutory rights of parties and children.',
        'At an early stage of proceedings—whether involving maintenance, restitution, custody, or dissolution of marriage—courts frequently refer parties to court-annexed mediation centres to explore mutual settlement without prolonged litigation.',
        'Where settlement is not reached, the matter proceeds through formal pleadings, evidence, and hearing in accordance with law. Proper documentation of marriage proof, residence proof, income details (where relevant to maintenance), and prior communications assists in presenting a clear factual record.',
        'This article is purely for general public legal awareness and does not constitute legal advice for any specific case.',
      ],
      hi: [
        'पारिवारिक न्यायालय अधिनियम के अंतर्गत गठित पारिवारिक न्यायालय पक्षकारों एवं बच्चों के वैधानिक अधिकारों की रक्षा करते हुए सुलह और सम्मानजनक समाधान को प्राथमिकता देते हैं।',
        'भरण-पोषण, दाम्पत्य पुनर्स्थापना, बाल अभिरक्षा या विवाह विच्छेद से जुड़े मामलों में प्रारंभिक स्तर पर ही न्यायालय प्रायः पक्षकारों को मध्यस्थता केंद्र भेजते हैं, ताकि लंबी मुकदमेबाज़ी के बिना आपसी सहमति से समाधान तलाशा जा सके।',
        'जहां आपसी समझौता संभव न हो, वहां प्रकरण विधि के अनुसार वाद-पत्र, साक्ष्य और सुनवाई के माध्यम से आगे बढ़ता है। विवाह का प्रमाण, निवास प्रमाण, भरण-पोषण से जुड़े आय विवरण एवं पूर्व पत्राचार के अभिलेख तथ्यों को स्पष्ट रूप से प्रस्तुत करने में सहायक होते हैं।',
        'यह लेख केवल सामान्य जन-जागरूकता के उद्देश्य से है और किसी विशेष प्रकरण के लिए विधिक सलाह नहीं माना जाना चाहिए।',
      ],
    },
    publishedAt: '2025-01-08',
    readTimeMinutes: 3,
    status: 'published',
    isApprovedByAdvocate: false,
  },
];

export const INITIAL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: { en: 'Consultation', hi: 'परामर्श' },
    question: {
      en: 'How can someone request a consultation?',
      hi: 'विधिक परामर्श के लिए समय कैसे लिया जा सकता है?',
    },
    answer: {
      en: 'You can request a consultation by submitting the Appointment Request form on this website, calling 9838245226 during office hours (Monday–Saturday, 10:00 AM–6:00 PM), sending a WhatsApp message to 9838245226, or writing to bheemtiwariofficial2310@gmail.com. Please note that submitting an online request does not confirm an appointment until acknowledged by the office.',
      hi: 'आप इस वेबसाइट पर उपलब्ध अपॉइंटमेंट अनुरोध फ़ॉर्म भरकर, कार्यालय समय (सोमवार–शनिवार, प्रातः 10:00 से सायं 6:00 बजे) के दौरान 9838245226 पर कॉल करके, इसी नंबर पर व्हाट्सएप संदेश भेजकर अथवा bheemtiwariofficial2310@gmail.com पर ईमेल करके परामर्श का अनुरोध कर सकते हैं। कृपया ध्यान दें कि ऑनलाइन अनुरोध भेजने मात्र से अपॉइंटमेंट की पुष्टि नहीं होती, कार्यालय द्वारा पुष्टि आवश्यक है।',
    },
  },
  {
    id: 'faq-2',
    category: { en: 'Preparation', hi: 'तैयारी' },
    question: {
      en: 'What documents should be brought for a legal consultation?',
      hi: 'विधिक परामर्श के लिए अपने साथ कौन-से दस्तावेज़ लाने चाहिए?',
    },
    answer: {
      en: 'Please bring legible photocopies of all papers relevant to your matter—such as any FIR, police notice, court summons, plaint/reply, property deeds, revenue records (Khatauni/Khasra), legal notices exchanged, and a valid government ID. Preparing a brief chronological summary of dates and events is also helpful.',
      hi: 'कृपया अपने प्रकरण से संबंधित सभी दस्तावेज़ों की स्पष्ट छायाप्रतियां साथ लाएं—जैसे प्राथमिकी (FIR), पुलिस नोटिस, न्यायालय का समन, वाद-पत्र/उत्तर, संपत्ति के बैनामा या राजस्व अभिलेख (खतौनी/खसरा), पूर्व में भेजे या प्राप्त विधिक नोटिस तथा वैध पहचान पत्र। घटनाक्रम की तिथिवार संक्षिप्त सूची बनाना भी सहायक होता है।',
    },
  },
  {
    id: 'faq-3',
    category: { en: 'Location', hi: 'स्थान' },
    question: {
      en: 'Where is the advocate’s chamber located?',
      hi: 'अधिवक्ता का चेंबर कहाँ स्थित है?',
    },
    answer: {
      en: 'The chamber is located at Shed Number 6, Ayodhya District Court (District & Sessions Court, Ayodhya), Uttar Pradesh, India. You can also use the Google Maps link on the Contact page for directions.',
      hi: 'चेंबर अयोध्या जिला न्यायालय (जिला एवं सत्र न्यायालय, अयोध्या), उत्तर प्रदेश, भारत परिसर में शेड संख्या 6 में स्थित है। दिशा-निर्देश के लिए आप संपर्क पृष्ठ पर दिए गए गूगल मैप्स लिंक का उपयोग कर सकते हैं।',
    },
  },
  {
    id: 'faq-4',
    category: { en: 'Timings', hi: 'समय' },
    question: {
      en: 'What are the office timings?',
      hi: 'कार्यालय एवं चेंबर का समय क्या है?',
    },
    answer: {
      en: 'Office timings are Monday to Saturday, from 10:00 AM to 6:00 PM (excluding court/public holidays). Prior intimation before visiting is recommended as court hearings take place during court hours.',
      hi: 'कार्यालय का समय सोमवार से शनिवार, प्रातः 10:00 बजे से सायं 6:00 बजे तक है (न्यायालय/सार्वजनिक अवकाशों को छोड़कर)। न्यायालयीन कार्यवाहियों के कारण चेंबर आने से पूर्व फोन या संदेश द्वारा पूर्व सूचना देना उचित रहता है।',
    },
  },
  {
    id: 'faq-5',
    category: { en: 'Contact', hi: 'संपर्क' },
    question: {
      en: 'How can someone contact the office?',
      hi: 'कार्यालय से संपर्क कैसे किया जा सकता है?',
    },
    answer: {
      en: 'You may contact the chamber directly via Mobile or WhatsApp at +91 9838245226, or via Email at bheemtiwariofficial2310@gmail.com. Direct one-tap call, WhatsApp, and email buttons are available throughout the website.',
      hi: 'आप चेंबर से सीधे मोबाइल अथवा व्हाट्सएप नंबर +91 9838245226 पर, या ईमेल bheemtiwariofficial2310@gmail.com के माध्यम से संपर्क कर सकते हैं। वेबसाइट पर सीधे कॉल, व्हाट्सएप और ईमेल के विकल्प उपलब्ध हैं।',
    },
  },
];

export const UI_COPY = {
  nav: {
    home: { en: 'Home', hi: 'मुख्य पृष्ठ' },
    about: { en: 'About', hi: 'परिचय' },
    practice: { en: 'Practice Areas', hi: 'कार्य क्षेत्र' },
    blog: { en: 'Legal Awareness', hi: 'विधिक जागरूकता' },
    faq: { en: 'FAQ', hi: 'सामान्य प्रश्न' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    appointment: { en: 'Request Consultation', hi: 'परामर्श अनुरोध' },
  },
  hero: {
    badge: {
      en: 'Enrollment No. UP11479/2023 • District & Sessions Court, Ayodhya',
      hi: 'पंजीयन संख्या UP11479/2023 • जिला एवं सत्र न्यायालय, अयोध्या',
    },
    headline: {
      en: 'Committed to Legal Guidance and Justice.',
      hi: 'विधिक मार्गदर्शन और न्याय के प्रति समर्पित।',
    },
    subtext: {
      en: 'Advocate Bheemsen Tiwari (LLB), practicing at the District & Sessions Court, Ayodhya, Uttar Pradesh since 2023. Providing structured, factual legal guidance in Criminal, Civil, Property, Bail, and Family matters.',
      hi: 'अधिवक्ता भीमसेन तिवारी (LLB), वर्ष 2023 से जिला एवं सत्र न्यायालय, अयोध्या, उत्तर प्रदेश में विधि व्यवसाय। आपराधिक, दीवानी, संपत्ति, जमानत एवं पारिवारिक मामलों में स्पष्ट और तथ्यपरक विधिक मार्गदर्शन।',
    },
    ctaPrimary: {
      en: 'Request Consultation',
      hi: 'परामर्श हेतु अनुरोध करें',
    },
    ctaCall: {
      en: 'Call +91 9838245226',
      hi: 'कॉल करें +91 9838245226',
    },
    ctaWhatsapp: {
      en: 'WhatsApp Chamber',
      hi: 'व्हाट्सएप संपर्क',
    },
    photoNote: {
      en: 'Advocate Bheemsen Tiwari • LLB',
      hi: 'अधिवक्ता भीमसेन तिवारी • LLB',
    },
  },
  credentials: {
    enrollmentLabel: { en: 'Bar Enrollment', hi: 'बार पंजीयन' },
    qualificationLabel: { en: 'Qualification', hi: 'शैक्षणिक योग्यता' },
    sinceLabel: { en: 'Practice Since', hi: 'अभ्यास वर्ष' },
    chamberLabel: { en: 'Chamber', hi: 'चेंबर' },
    courtLabel: { en: 'Practicing Court', hi: 'न्यायालय' },
    languagesLabel: { en: 'Languages', hi: 'भाषाएं' },
    timingsLabel: { en: 'Office Timings', hi: 'कार्यालय समय' },
  },
  sections: {
    practiceTag: { en: 'AREAS OF PRACTICE', hi: 'प्रमुख कार्य क्षेत्र' },
    practiceHeading: {
      en: 'Structured Legal Representation at District Court Level',
      hi: 'जिला न्यायालय स्तर पर व्यवस्थित विधिक प्रतिनिधित्व',
    },
    practiceSub: {
      en: 'Informational overview of practice areas handled at the District & Sessions Court, Ayodhya. Acceptance of any matter is subject to factual review and confirmation.',
      hi: 'जिला एवं सत्र न्यायालय, अयोध्या में संभाले जाने वाले कार्य क्षेत्रों का सूचनात्मक विवरण। किसी भी प्रकरण को स्वीकार करना तथ्यों के परीक्षण एवं अधिवक्ता की पुष्टि के अधीन है।',
    },
    viewAllPractice: {
      en: 'Explore All Practice Areas',
      hi: 'सभी कार्य क्षेत्र देखें',
    },
    aboutTag: { en: 'ABOUT THE ADVOCATE', hi: 'अधिवक्ता परिचय' },
    aboutHeading: {
      en: 'Dignified Advocacy Grounded in Preparation & Ethics',
      hi: 'तथ्यात्मक तैयारी एवं विधिक नैतिकता पर आधारित वकालत',
    },
    aboutBody1: {
      en: 'Enrolled in 2023 (Enrollment No. UP11479/2023) after completing LLB, Advocate Bheemsen Tiwari practices before the District & Sessions Court, Ayodhya, Uttar Pradesh, from Chamber Shed Number 6.',
      hi: 'एलएलबी (LLB) पूर्ण करने के पश्चात वर्ष 2023 में पंजीकृत (पंजीयन संख्या UP11479/2023) अधिवक्ता भीमसेन तिवारी जिला एवं सत्र न्यायालय, अयोध्या, उत्तर प्रदेश में शेड संख्या 6 स्थित चेंबर से विधि व्यवसाय करते हैं।',
    },
    aboutBody2: {
      en: 'Committed to clear communication in both Hindi and English, every consultation focuses on careful reading of case records, transparent explanation of court procedure, and adherence to Bar Council of India professional standards.',
      hi: 'हिन्दी एवं अंग्रेजी दोनों भाषाओं में स्पष्ट संवाद के प्रति प्रतिबद्ध, प्रत्येक परामर्श में प्रकरण के अभिलेखों का गहन अध्ययन, न्यायालयीन प्रक्रिया की पारदर्शी व्याख्या तथा भारतीय बार काउंसिल के व्यावसायिक आचरण मानकों का पालन प्राथमिकता रहती है।',
    },
    readFullProfile: {
      en: 'View Full Profile',
      hi: 'संपूर्ण परिचय देखें',
    },
    blogTag: { en: 'LEGAL AWARENESS', hi: 'विधिक जागरूकता' },
    blogHeading: {
      en: 'Informational Articles & Procedural Guides',
      hi: 'सूचनात्मक विधिक लेख एवं प्रक्रियात्मक मार्गदर्शन',
    },
    blogDraftNotice: {
      en: 'Sample informational drafts — subject to final review and approval by the Advocate.',
      hi: 'प्रारंभिक सूचनात्मक लेख — अधिवक्ता के अंतिम अनुमोदन के अधीन।',
    },
    readArticle: { en: 'Read Article', hi: 'लेख पढ़ें' },
    viewAllArticles: { en: 'View All Articles', hi: 'सभी लेख देखें' },
    faqTag: { en: 'FREQUENTLY ASKED QUESTIONS', hi: 'सामान्य प्रश्न' },
    faqHeading: {
      en: 'Consultation & Chamber Information',
      hi: 'परामर्श एवं चेंबर संबंधी जानकारी',
    },
    viewAllFaq: { en: 'View All Questions', hi: 'सभी प्रश्न देखें' },
    ctaBannerTitle: {
      en: 'Need Structured Legal Guidance in Ayodhya?',
      hi: 'अयोध्या में विधिक मार्गदर्शन की आवश्यकता है?',
    },
    ctaBannerSub: {
      en: 'Submit an appointment request or contact the chamber at Shed Number 6, Ayodhya District Court during Monday–Saturday, 10:00 AM–6:00 PM.',
      hi: 'सोमवार से शनिवार, प्रातः 10:00 बजे से सायं 6:00 बजे के बीच परामर्श अनुरोध भेजें या शेड संख्या 6, अयोध्या जिला न्यायालय चेंबर पर संपर्क करें।',
    },
  },
  footer: {
    disclaimerTitle: {
      en: 'Bar Council of India Compliance Notice (Rule 36)',
      hi: 'भारतीय बार काउंसिल अनुपालन सूचना (नियम 36)',
    },
    disclaimerText: {
      en: 'This website is purely informational in nature and is not intended to advertise, solicit work, or guarantee any legal outcome. Accessing this website or submitting a consultation request does not create an advocate-client relationship.',
      hi: 'यह वेबसाइट पूर्णतः सूचनात्मक उद्देश्य से निर्मित है और इसका उद्देश्य किसी प्रकार का विज्ञापन करना, कार्य मांगना या किसी विधिक परिणाम की गारंटी देना नहीं है। इस वेबसाइट के उपयोग या परामर्श अनुरोध भेजने से अधिवक्ता-मुवक्किल संबंध स्थापित नहीं होता है।',
    },
    quickLinks: { en: 'Navigation', hi: 'त्वरित लिंक' },
    complianceLinks: { en: 'Policies & Notices', hi: 'नीतियां एवं सूचनाएं' },
    chamberDetails: { en: 'Chamber & Contact', hi: 'चेंबर एवं संपर्क' },
    privacy: { en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
    legalDisclaimer: { en: 'Legal Disclaimer', hi: 'विधिक अस्वीकरण' },
    professionalConduct: { en: 'Professional Conduct', hi: 'व्यावसायिक आचरण' },
    adminLink: { en: 'Advocate Admin', hi: 'एडमिन पैनल' },
    copyright: {
      en: 'Advocate Bheemsen Tiwari. All rights reserved.',
      hi: 'अधिवक्ता भीमसेन तिवारी। सर्वाधिकार सुरक्षित।',
    },
  },
};
