// Text of the guide pages. Every string is "English|Hindi|Bengali".
// Facts checked 20 Dec 2026 against the pages in each guide's `sources`. Re-check them before changing a number or a date.
export const checked = '20 Dec 2026|20 दिसंबर 2026|20 ডিসেম্বর 2026'

const circular = ['IRDAI Master Circular on health insurance, 29 May 2024|IRDAI का स्वास्थ्य बीमा मास्टर सर्कुलर, 29 मई 2024|IRDAI-এর স্বাস্থ্যবিমা মাস্টার সার্কুলার, 29 মে 2024', 'https://taxguru.in/corporate-law/master-circular-irdai-insurance-productsregulations-2024health-insurance.html']
const health = ['IRDAI policyholder website: health insurance|IRDAI पॉलिसीधारक वेबसाइट: स्वास्थ्य बीमा|IRDAI পলিসিধারী ওয়েবসাইট: স্বাস্থ্যবিমা', 'https://policyholder.gov.in/web/guest/health-dept']
const ombudsman = ['Council for Insurance Ombudsmen: questions and answers|बीमा लोकपाल परिषद: सवाल और जवाब|বিমা লোকপাল পরিষদ: প্রশ্নোত্তর', 'https://cioins.co.in/Faqs']
const porting = ['IRDAI policyholder website: portability|IRDAI पॉलिसीधारक वेबसाइट: पोर्टेबिलिटी|IRDAI পলিসিধারী ওয়েবসাইট: পোর্টেবিলিটি', 'https://policyholder.gov.in/portability-of-health-insurance']

export const guides = [
  {
    slug: 'health-claim-rejected', art: 'guide0',
    title: 'Health insurance claim rejected? Common reasons and what to do|स्वास्थ्य बीमा क्लेम खारिज? आम वजहें और क्या करें|স্বাস্থ্যবিমার দাবি বাতিল? সাধারণ কারণ ও কী করবেন',
    short: 'Why claims are rejected|क्लेम क्यों खारिज होते हैं|দাবি কেন বাতিল হয়',
    desc: 'The common reasons Indian health insurers reject or cut a claim, what each one means in plain words, what to check, and how to appeal for free.|भारत में स्वास्थ्य बीमा क्लेम खारिज होने या कम भुगतान की आम वजहें, उनका आसान मतलब, क्या जाँचें और मुफ़्त अपील कैसे करें।|ভারতে স্বাস্থ্যবিমার দাবি বাতিল বা কম টাকা পাওয়ার সাধারণ কারণ, সহজ অর্থ, কী দেখবেন এবং বিনামূল্যে কীভাবে আবেদন করবেন।',
    intro: 'A rejection is not always the final answer. Find the reason on your letter below, check the points under it, then ask the insurer to review its decision.|खारिज होना हमेशा आख़िरी जवाब नहीं होता। अपने पत्र की वजह नीचे खोजें, उसके नीचे दी बातें जाँचें, फिर कंपनी से दोबारा विचार करने को कहें।|বাতিল মানেই সব সময় শেষ কথা নয়। চিঠির কারণটি নিচে খুঁজুন, তার নিচের বিষয়গুলি দেখুন, তারপর সংস্থাকে সিদ্ধান্ত পুনর্বিবেচনা করতে বলুন।',
    sections: [
      { h: 'Missing documents|अधूरे कागज़|অসম্পূর্ণ নথি',
        p: ['The insurer says it did not get a bill, report or form it needed.|कंपनी कहती है कि उसे कोई ज़रूरी बिल, रिपोर्ट या फ़ॉर्म नहीं मिला।|সংস্থা বলছে দরকারি কোনো বিল, রিপোর্ট বা ফর্ম পায়নি।'],
        ul: ['Ask for the exact list of missing documents in writing.|कौन से कागज़ कम हैं, इसकी पूरी सूची लिखित में माँगें।|ঠিক কোন নথি বাকি, লিখিতভাবে তালিকা চান।',
          'Look for proof of what you already sent: emails, courier receipts or a stamped copy.|जो भेज चुके हैं उसका प्रमाण ढूँढें: ईमेल, कूरियर रसीद या मुहर लगी कॉपी।|আগে যা পাঠিয়েছেন তার প্রমাণ খুঁজুন: ইমেল, কুরিয়ারের রসিদ বা সিল দেওয়া কপি।',
          'IRDAI’s 2024 circular says insurers and TPAs should collect claim documents from the hospital. Mention this if they keep asking you for hospital papers.|IRDAI के 2024 के सर्कुलर के अनुसार बीमा कंपनी और TPA को क्लेम के कागज़ अस्पताल से लेने चाहिए। अस्पताल के कागज़ बार-बार माँगे जाएँ तो यह बात लिखें।|IRDAI-এর 2024 সালের সার্কুলার অনুযায়ী সংস্থা ও TPA-র দাবির নথি হাসপাতাল থেকে নেওয়ার কথা। বারবার হাসপাতালের কাগজ চাইলে এটি উল্লেখ করুন।'] },
      { h: 'Waiting period|प्रतीक्षा अवधि|অপেক্ষার সময়',
        p: ['Some illnesses are covered only after the policy has run for a set time. For an illness you already had when you bought the policy, the wait can be at most 36 months.|कुछ बीमारियों का कवर पॉलिसी के तय समय तक चलने के बाद ही शुरू होता है। पॉलिसी लेते समय जो बीमारी पहले से थी, उसके लिए यह इंतज़ार ज़्यादा से ज़्यादा 36 महीने हो सकता है।|কিছু রোগের কভার শুরু হয় পলিসি নির্দিষ্ট সময় চলার পরে। পলিসি নেওয়ার সময় যে রোগ আগে থেকেই ছিল, তার জন্য এই অপেক্ষা সর্বোচ্চ 36 মাস হতে পারে।'],
        ul: ['Compare the admission date with the first date you were covered without a break.|भर्ती की तारीख़ को उस पहली तारीख़ से मिलाएँ जब से आपका कवर बिना रुके चल रहा है।|ভর্তির তারিখের সঙ্গে মেলান কবে থেকে আপনার কভার একটানা চলছে।',
          'If you ported from another insurer, the time already served there should count.|अगर आपने दूसरी कंपनी से पोर्ट किया है, तो वहाँ पूरी की गई अवधि गिनी जानी चाहिए।|অন্য সংস্থা থেকে পোর্ট করে থাকলে সেখানে কাটানো সময় গণনায় ধরা উচিত।',
          'Ask which clause was used and how the dates were counted.|पूछें कि कौन सी शर्त लगाई गई और तारीख़ें कैसे गिनी गईं।|কোন ধারা প্রয়োগ হয়েছে ও তারিখ কীভাবে গোনা হয়েছে জানতে চান।'] },
      { h: 'Room rent limit|कमरे के किराये की सीमा|ঘরভাড়ার সীমা',
        p: ['Your policy may limit the daily room rent. If you took a costlier room, the insurer may also cut other charges linked to the room. This is called a proportionate deduction.|पॉलिसी में कमरे के रोज़ के किराये की सीमा हो सकती है। महँगा कमरा लेने पर कंपनी कमरे से जुड़े दूसरे ख़र्च भी घटा सकती है। इसे आनुपातिक कटौती कहते हैं।|পলিসিতে ঘরের দৈনিক ভাড়ার সীমা থাকতে পারে। দামি ঘর নিলে সংস্থা ঘরের সঙ্গে জড়িত অন্য খরচও কমাতে পারে। একে আনুপাতিক কাটা বলে।'],
        ul: ['Find the room limit in your policy schedule. Some policies have none.|पॉलिसी शेड्यूल में कमरे की सीमा देखें। कुछ पॉलिसियों में सीमा नहीं होती।|পলিসির শিডিউলে ঘরের সীমা দেখুন। কিছু পলিসিতে সীমা থাকে না।',
          'Ask for the calculation of every cut. Check that charges that do not depend on the room, such as medicines, were not reduced without a clause that allows it.|हर कटौती का हिसाब माँगें। देखें कि दवा जैसे ख़र्च, जो कमरे पर निर्भर नहीं, बिना किसी शर्त के तो नहीं घटाए गए।|প্রতিটি কাটার হিসাব চান। ওষুধের মতো খরচ, যা ঘরের ওপর নির্ভর করে না, পলিসির কোনো ধারা ছাড়াই কমানো হয়েছে কি না দেখুন।'] },
      { h: 'Partial payment|आंशिक भुगतान|আংশিক পেমেন্ট',
        p: ['The insurer paid, but left out some items as “non-payable”.|कंपनी ने भुगतान किया, पर कुछ ख़र्च “नॉन-पेएबल” बताकर छोड़ दिए।|সংস্থা টাকা দিয়েছে, কিন্তু কিছু খরচ “নন-পেয়েবল” বলে বাদ দিয়েছে।'],
        ul: ['Ask for an itemised settlement statement with a reason for each deduction.|हर कटौती की वजह के साथ मदवार भुगतान विवरण माँगें।|প্রতিটি কাটার কারণসহ বিস্তারিত নিষ্পত্তির হিসাব চান।',
          'Match each line with your hospital bill and the list of excluded items in your policy.|हर मद को अस्पताल के बिल और पॉलिसी की बाहर रखी चीज़ों की सूची से मिलाएँ।|প্রতিটি খাত হাসপাতালের বিল ও পলিসির বাদ দেওয়া জিনিসের তালিকার সঙ্গে মেলান।'] },
      { h: 'Information not disclosed|जानकारी न देने का आरोप|তথ্য না জানানোর অভিযোগ',
        p: ['The insurer says you did not mention an illness when you bought the policy. After 60 months of continuous cover, a claim cannot be refused for this reason unless the insurer proves fraud.|कंपनी कहती है कि पॉलिसी लेते समय आपने कोई बीमारी नहीं बताई। लगातार 60 महीने के कवर के बाद इस वजह से क्लेम नहीं रोका जा सकता, जब तक कंपनी धोखाधड़ी साबित न करे।|সংস্থা বলছে পলিসি নেওয়ার সময় কোনো রোগের কথা জানাননি। টানা 60 মাস কভারের পর এই কারণে দাবি বাতিল করা যায় না, যদি না সংস্থা জালিয়াতি প্রমাণ করে।'],
        ul: ['Find your proposal form and check what you declared.|अपना प्रपोज़ल फ़ॉर्म निकालें और देखें कि आपने क्या बताया था।|প্রোপোজাল ফর্ম বের করে দেখুন কী জানিয়েছিলেন।',
          'Count all the years of continuous cover, including time with an earlier insurer if you ported.|लगातार कवर के सभी साल गिनें, पोर्ट किया हो तो पिछली कंपनी का समय भी।|টানা কভারের সব বছর গুনুন, পোর্ট করে থাকলে আগের সংস্থার সময়ও।'] }
    ],
    steps: { h: 'How to appeal|अपील कैसे करें|কীভাবে আবেদন করবেন', ol: [
      'Read the letter for the reason and the policy clause. Under IRDAI’s rules, a claim cannot be rejected without approval from the insurer’s Claims Review Committee, and the letter should point to the policy terms used.|पत्र में वजह और पॉलिसी की शर्त देखें। IRDAI के नियम के अनुसार कंपनी की क्लेम रिव्यू कमेटी की मंज़ूरी के बिना क्लेम खारिज नहीं हो सकता, और पत्र में लागू शर्त बताई जानी चाहिए।|চিঠিতে কারণ ও পলিসির ধারা দেখুন। IRDAI-এর নিয়মে সংস্থার ক্লেম রিভিউ কমিটির অনুমোদন ছাড়া দাবি বাতিল করা যায় না, আর চিঠিতে প্রযুক্ত শর্ত উল্লেখ থাকা উচিত।',
      'Write to the insurer’s Grievance Redressal Officer and keep proof that you sent it. The insurer should resolve the complaint within 14 days.|कंपनी के शिकायत निवारण अधिकारी को लिखें और भेजने का प्रमाण रखें। कंपनी को 14 दिन में शिकायत निपटानी चाहिए।|সংস্থার অভিযোগ নিষ্পত্তি আধিকারিককে লিখুন এবং পাঠানোর প্রমাণ রাখুন। সংস্থার 14 দিনের মধ্যে অভিযোগ মেটানোর কথা।',
      'If a month passes without a reply, or you disagree with the reply, complain to the Insurance Ombudsman within one year. It is free, you do not need a lawyer, and it covers amounts up to ₹50 lakh.|एक महीने में जवाब न मिले या जवाब से असहमत हों, तो एक साल के अंदर बीमा लोकपाल को शिकायत करें। यह मुफ़्त है, वकील की ज़रूरत नहीं, और ₹50 लाख तक की राशि पर लागू है।|এক মাসে উত্তর না পেলে বা উত্তরে একমত না হলে এক বছরের মধ্যে বিমা লোকপালের কাছে অভিযোগ করুন। এটি বিনামূল্যে, উকিল লাগে না, এবং ₹50 লাখ পর্যন্ত অঙ্কে প্রযোজ্য।'] },
    sources: [circular, health, ombudsman]
  },
  {
    slug: 'cashless-vs-reimbursement', art: 'guide3',
    title: 'Cashless vs reimbursement health claims: what is the difference?|कैशलेस और रीइंबर्समेंट क्लेम में क्या फ़र्क है?|ক্যাশলেস ও রিইম্বার্সমেন্ট দাবির পার্থক্য কী?',
    short: 'Cashless vs reimbursement|कैशलेस या रीइंबर्समेंट|ক্যাশলেস না রিইম্বার্সমেন্ট',
    desc: 'How cashless and reimbursement health insurance claims work in India, the time limits insurers must follow, and what to do when cashless is denied.|भारत में कैशलेस और रीइंबर्समेंट क्लेम कैसे काम करते हैं, कंपनियों की समय-सीमा, और कैशलेस मना होने पर क्या करें।|ভারতে ক্যাশলেস ও রিইম্বার্সমেন্ট দাবি কীভাবে কাজ করে, সংস্থার সময়সীমা, এবং ক্যাশলেস না মিললে কী করবেন।',
    intro: 'With cashless, the insurer pays the hospital. With reimbursement, you pay first and claim the money back. Both use the same policy and the same cover.|कैशलेस में कंपनी सीधे अस्पताल को भुगतान करती है। रीइंबर्समेंट में आप पहले चुकाते हैं और बाद में पैसा वापस माँगते हैं। दोनों में पॉलिसी और कवर एक ही रहता है।|ক্যাশলেসে সংস্থা সরাসরি হাসপাতালকে টাকা দেয়। রিইম্বার্সমেন্টে আপনি আগে টাকা দেন, পরে ফেরত চান। দুটিতেই পলিসি ও কভার একই।',
    table: { head: ['|  |  ', 'Cashless|कैशलेस|ক্যাশলেস', 'Reimbursement|रीइंबर्समेंट|রিইম্বার্সমেন্ট'], rows: [
      ['Who pays the hospital|अस्पताल को कौन चुकाता है|হাসপাতালকে কে টাকা দেয়', 'The insurer. You pay for items that are not covered.|बीमा कंपनी। जो कवर में नहीं, वह आप चुकाते हैं।|বিমা সংস্থা। যা কভারে নেই তা আপনি দেন।', 'You pay first, then claim.|पहले आप चुकाते हैं, फिर क्लेम करते हैं।|আগে আপনি দেন, পরে দাবি করেন।'],
      ['Where|कहाँ|কোথায়', 'Usually at hospitals in the insurer’s network. Ask about others.|आम तौर पर कंपनी के नेटवर्क अस्पतालों में। बाकी के लिए पूछें।|সাধারণত সংস্থার নেটওয়ার্ক হাসপাতালে। অন্যগুলির জন্য জিজ্ঞেস করুন।', 'Any hospital that meets your policy’s definition.|कोई भी अस्पताल जो पॉलिसी की परिभाषा में आता हो।|পলিসির সংজ্ঞায় পড়ে এমন যেকোনো হাসপাতালে।'],
      ['Insurer’s time limit|कंपनी की समय-सीमा|সংস্থার সময়সীমা', '1 hour to decide on the first request, and 3 hours for the final approval at discharge.|पहले अनुरोध पर 1 घंटा, और छुट्टी के समय अंतिम मंज़ूरी के लिए 3 घंटे।|প্রথম অনুরোধে 1 ঘণ্টা, এবং ছুটির সময় চূড়ান্ত অনুমোদনে 3 ঘণ্টা।', '15 days to settle the claim.|क्लेम निपटाने के लिए 15 दिन।|দাবি মেটাতে 15 দিন।'],
      ['Papers|कागज़|নথি', 'The hospital sends most of them.|ज़्यादातर अस्पताल भेजता है।|বেশিরভাগ হাসপাতাল পাঠায়।', 'You collect bills, receipts, reports and the discharge summary.|बिल, रसीद, रिपोर्ट और डिस्चार्ज समरी आप जुटाते हैं।|বিল, রসিদ, রিপোর্ট ও ডিসচার্জ সামারি আপনাকে জোগাড় করতে হয়।']] },
    sections: [
      { h: 'If cashless is denied|कैशलेस मना हो जाए तो|ক্যাশলেস না মিললে',
        p: ['A refusal of cashless does not always mean the claim itself is refused. The insurer may only need more information.|कैशलेस न मिलने का मतलब हमेशा यह नहीं कि क्लेम ही खारिज हो गया। हो सकता है कंपनी को बस और जानकारी चाहिए।|ক্যাশলেস না মিললেই দাবি বাতিল, সব সময় এমন নয়। সংস্থার হয়তো আরও তথ্য দরকার।'],
        ul: ['Ask the hospital’s insurance desk for the refusal in writing, with the reason.|अस्पताल के बीमा डेस्क से मना करने की वजह लिखित में लें।|হাসপাতালের বিমা ডেস্ক থেকে কারণসহ লিখিত উত্তর নিন।',
          'Ask the doctor to answer any medical question and send the request again.|डॉक्टर से मेडिकल सवालों का जवाब दिलवाकर अनुरोध दोबारा भिजवाएँ।|ডাক্তারকে দিয়ে চিকিৎসার প্রশ্নের উত্তর লিখিয়ে আবার অনুরোধ পাঠান।',
          'If you have to pay, keep every original bill and receipt and send a reimbursement claim. Check your policy for the last date to send it.|अगर ख़ुद चुकाना पड़े तो हर मूल बिल और रसीद रखें और रीइंबर्समेंट क्लेम भेजें। भेजने की आख़िरी तारीख़ पॉलिसी में देखें।|নিজে টাকা দিতে হলে প্রতিটি আসল বিল ও রসিদ রাখুন এবং রিইম্বার্সমেন্ট দাবি পাঠান। পাঠানোর শেষ তারিখ পলিসিতে দেখুন।'] },
      { h: 'If discharge is delayed|छुट्टी में देर हो तो|ছুটি পেতে দেরি হলে',
        p: ['The insurer should give its final approval within 3 hours of the hospital’s request. IRDAI’s circular says you should not be made to wait for it, and that the insurer bears extra hospital charges caused by its delay.|अस्पताल के अनुरोध के 3 घंटे के अंदर कंपनी को अंतिम मंज़ूरी देनी चाहिए। IRDAI के सर्कुलर के अनुसार इसके लिए आपको इंतज़ार नहीं कराया जाना चाहिए, और कंपनी की देरी से बढ़ा अस्पताल ख़र्च कंपनी उठाती है।|হাসপাতালের অনুরোধের 3 ঘণ্টার মধ্যে সংস্থার চূড়ান্ত অনুমোদন দেওয়ার কথা। IRDAI-এর সার্কুলার অনুযায়ী এর জন্য আপনাকে অপেক্ষা করানো উচিত নয়, এবং সংস্থার দেরিতে বাড়তি হাসপাতাল খরচ সংস্থাই দেয়।'],
        ul: ['Note the time the hospital sent the final bill to the insurer.|अस्पताल ने अंतिम बिल कंपनी को किस समय भेजा, लिख लें।|হাসপাতাল কখন সংস্থাকে চূড়ান্ত বিল পাঠিয়েছে লিখে রাখুন।',
          'Keep the bill for any extra hours or day, and ask the insurer to pay it.|अतिरिक्त घंटों या दिन का बिल रखें और कंपनी से उसका भुगतान माँगें।|অতিরিক্ত ঘণ্টা বা দিনের বিল রাখুন এবং সংস্থার কাছে সেই টাকা চান।'] },
      { h: 'Papers to keep for a reimbursement claim|रीइंबर्समेंट क्लेम के लिए कागज़|রিইম্বার্সমেন্ট দাবির নথি', p: [],
        ul: ['Final hospital bill with each item listed, and payment receipts|हर मद वाला अंतिम अस्पताल बिल और भुगतान की रसीदें|প্রতিটি খাতসহ হাসপাতালের চূড়ান্ত বিল ও টাকা দেওয়ার রসিদ',
          'Discharge summary|डिस्चार्ज समरी|ডিসচার্জ সামারি',
          'Pharmacy bills with the prescriptions|दवा के बिल और पर्चे|ওষুধের বিল ও প্রেসক্রিপশন',
          'Test reports with their bills|जाँच रिपोर्ट और उनके बिल|পরীক্ষার রিপোর্ট ও বিল',
          'A copy of everything you send|जो भी भेजें, उसकी कॉपी|যা পাঠাবেন তার সবকিছুর কপি'] }
    ],
    sources: [circular, health]
  },
  {
    slug: 'port-health-insurance', art: 'guide1',
    title: 'How to port your health insurance without losing your waiting period|प्रतीक्षा अवधि खोए बिना स्वास्थ्य बीमा कैसे पोर्ट करें|অপেক্ষার সময় না হারিয়ে স্বাস্থ্যবিমা কীভাবে পোর্ট করবেন',
    short: 'Porting your policy|पॉलिसी पोर्ट करना|পলিসি পোর্ট করা',
    desc: 'When to apply to port a health insurance policy in India, which benefits move with you, how long insurers get, and how porting affects later claims.|भारत में स्वास्थ्य बीमा पोर्ट करने के लिए कब आवेदन करें, कौन से लाभ साथ जाते हैं, कंपनियों को कितना समय मिलता है और आगे के क्लेम पर क्या असर होता है।|ভারতে স্বাস্থ্যবিমা পোর্ট করতে কখন আবেদন করবেন, কোন সুবিধা সঙ্গে যায়, সংস্থা কত সময় পায় এবং পরের দাবিতে কী প্রভাব পড়ে।',
    intro: 'Porting means moving to another insurer at renewal and keeping the waiting time you have already served. Start early: you must apply before the renewal date.|पोर्टिंग का मतलब है नवीनीकरण पर दूसरी कंपनी में जाना और अब तक पूरी की गई प्रतीक्षा अवधि बनाए रखना। जल्दी शुरू करें: आवेदन नवीनीकरण की तारीख़ से पहले करना होता है।|পোর্টিং মানে নবীকরণের সময় অন্য সংস্থায় যাওয়া এবং এ পর্যন্ত কাটানো অপেক্ষার সময় ধরে রাখা। আগে শুরু করুন: নবীকরণের তারিখের আগেই আবেদন করতে হয়।',
    sections: [
      { h: 'When to apply|कब आवेदन करें|কখন আবেদন করবেন',
        p: ['Apply between 60 and 45 days before your renewal date. IRDAI’s health page allows up to 30 days before, but its portability page still says 45, so 45 is the safe limit.|नवीनीकरण की तारीख़ से 60 से 45 दिन पहले आवेदन करें। IRDAI का स्वास्थ्य बीमा पेज 30 दिन पहले तक की छूट देता है, पर उसका पोर्टेबिलिटी पेज अब भी 45 दिन कहता है, इसलिए 45 दिन सुरक्षित सीमा है।|নবীকরণের তারিখের 60 থেকে 45 দিন আগে আবেদন করুন। IRDAI-এর স্বাস্থ্যবিমা পেজ 30 দিন আগে পর্যন্ত সুযোগ দেয়, কিন্তু তাদের পোর্টেবিলিটি পেজে এখনও 45 দিন লেখা, তাই 45 দিনই নিরাপদ সীমা।',
          'Do not let the old policy lapse while you wait. A break in cover can cost you the time you have served.|इंतज़ार के दौरान पुरानी पॉलिसी बंद न होने दें। कवर टूटने पर पूरी की गई अवधि खो सकती है।|অপেক্ষার সময় পুরোনো পলিসি বন্ধ হতে দেবেন না। কভারে ছেদ পড়লে কাটানো সময় হারাতে পারেন।'], ul: [] },
      { h: 'What moves with you|क्या साथ जाता है|কী সঙ্গে যায়', p: [],
        ul: ['Time already served towards waiting periods, including for earlier illnesses|प्रतीक्षा अवधि में पूरा किया गया समय, पहले से मौजूद बीमारियों का भी|অপেক্ষার সময়ে কাটানো মেয়াদ, আগে থেকে থাকা রোগের জন্যও',
          'Time counted towards the 60-month period after which non-disclosure cannot be raised, except for fraud|60 महीने की वह अवधि, जिसके बाद धोखाधड़ी छोड़कर जानकारी न देने का मुद्दा नहीं उठाया जा सकता|60 মাসের সেই মেয়াদ, যার পরে জালিয়াতি ছাড়া তথ্য না জানানোর প্রশ্ন তোলা যায় না',
          'Your no-claim bonus, if you have one|आपका नो-क्लेम बोनस, अगर है|আপনার নো-ক্লেম বোনাস, থাকলে'],
        after: 'These usually apply up to your old sum insured. If you raise the cover, the extra amount can have its own waiting periods.|ये आम तौर पर पुरानी बीमा राशि तक लागू होते हैं। कवर बढ़ाने पर बढ़ी हुई राशि की अपनी प्रतीक्षा अवधि हो सकती है।|এগুলি সাধারণত পুরোনো বিমা অঙ্ক পর্যন্ত প্রযোজ্য। কভার বাড়ালে বাড়তি অঙ্কের আলাদা অপেক্ষার সময় থাকতে পারে।' },
      { h: 'Before you say yes|हाँ कहने से पहले|রাজি হওয়ার আগে', p: [],
        ul: ['The new insurer sets its own premium and terms. Porting is not automatic approval.|नई कंपनी अपना प्रीमियम और शर्तें तय करती है। पोर्टिंग का मतलब अपने आप मंज़ूरी नहीं है।|নতুন সংস্থা নিজের প্রিমিয়াম ও শর্ত ঠিক করে। পোর্টিং মানেই আপনাআপনি অনুমোদন নয়।',
          'Tell the new insurer about every illness and past claim, even small ones. A missing detail can be used against a later claim.|नई कंपनी को हर बीमारी और पुराने क्लेम के बारे में बताएँ, छोटे भी। छूटी जानकारी बाद के क्लेम में आपके ख़िलाफ़ जा सकती है।|নতুন সংস্থাকে প্রতিটি রোগ ও আগের দাবির কথা জানান, ছোট হলেও। বাদ পড়া তথ্য পরের দাবিতে আপনার বিপক্ষে যেতে পারে।',
          'Compare room rent limits, co-payment and illness-wise limits, not only the price.|सिर्फ़ क़ीमत नहीं, कमरे की सीमा, को-पेमेंट और बीमारी के हिसाब से सीमाएँ भी मिलाएँ।|শুধু দাম নয়, ঘরভাড়ার সীমা, কো-পেমেন্ট ও রোগভিত্তিক সীমাও তুলনা করুন।'] },
      { h: 'If a claim is rejected after porting|पोर्ट करने के बाद क्लेम खारिज हो तो|পোর্ট করার পর দাবি বাতিল হলে',
        p: ['A common mistake is counting the waiting period from the new policy’s start date. Send your old policy schedules and porting papers, and ask the insurer to count your earlier cover.|एक आम ग़लती है प्रतीक्षा अवधि को नई पॉलिसी की तारीख़ से गिनना। पुरानी पॉलिसी के शेड्यूल और पोर्टिंग के कागज़ भेजें और पिछला कवर गिनने को कहें।|একটি সাধারণ ভুল হল নতুন পলিসির তারিখ থেকে অপেক্ষার সময় গোনা। পুরোনো পলিসির শিডিউল ও পোর্টিংয়ের কাগজ পাঠিয়ে আগের কভার গণনা করতে বলুন।'], ul: [] }
    ],
    steps: { h: 'How to port, step by step|पोर्ट कैसे करें, क़दम दर क़दम|ধাপে ধাপে পোর্ট করা', ol: [
      'Choose a new policy and fill in its proposal and portability forms.|नई पॉलिसी चुनें और उसका प्रपोज़ल और पोर्टेबिलिटी फ़ॉर्म भरें।|নতুন পলিসি বেছে তার প্রোপোজাল ও পোর্টেবিলিটি ফর্ম পূরণ করুন।',
      'Your old insurer must share your policy and claim history within 72 hours of being asked.|माँगे जाने पर पुरानी कंपनी को 72 घंटे में आपकी पॉलिसी और क्लेम की जानकारी देनी होती है।|চাওয়ার 72 ঘণ্টার মধ্যে পুরোনো সংস্থাকে আপনার পলিসি ও দাবির তথ্য দিতে হয়।',
      'The new insurer must decide within 5 days of getting it. Ask for the decision in writing.|जानकारी मिलने के 5 दिन में नई कंपनी को फ़ैसला करना होता है। फ़ैसला लिखित में लें।|তথ্য পাওয়ার 5 দিনের মধ্যে নতুন সংস্থাকে সিদ্ধান্ত নিতে হয়। সিদ্ধান্ত লিখিতভাবে নিন।',
      'When the new policy arrives, check that it shows your earlier cover dates. Keep your old policy papers for good.|नई पॉलिसी आने पर देखें कि उसमें पिछले कवर की तारीख़ें दर्ज हैं। पुरानी पॉलिसी के कागज़ हमेशा संभालकर रखें।|নতুন পলিসি এলে দেখুন তাতে আগের কভারের তারিখ আছে কি না। পুরোনো পলিসির কাগজ বরাবর রেখে দিন।'] },
    sources: [porting, health, circular]
  }
]

export const ui = {
  label: 'Insurance guides|बीमा गाइड|বিমা গাইড',
  indexTitle: 'Health insurance claim guides in plain language|आसान भाषा में स्वास्थ्य बीमा गाइड|সহজ ভাষায় স্বাস্থ্যবিমার গাইড',
  indexH1: 'Insurance, in <em>plain words.</em>|बीमा, <em>आसान भाषा में।</em>|বিমা, <em>সহজ কথায়।</em>',
  indexIntro: 'Short guides to help you understand a decision, choose how to claim and keep your cover when you switch.|छोटी गाइड, जो फ़ैसला समझने, क्लेम का तरीका चुनने और कंपनी बदलते समय कवर बनाए रखने में मदद करती हैं।|ছোট গাইড, যা সিদ্ধান্ত বুঝতে, দাবির উপায় বাছতে ও সংস্থা বদলের সময় কভার ধরে রাখতে সাহায্য করে।',
  start: 'Start my appeal|अपील शुरू करें|আবেদন শুরু করুন',
  ctaH: 'Claim rejected or cut?|क्लेम खारिज हुआ या पैसे कटे?|দাবি বাতিল বা টাকা কাটা হয়েছে?',
  ctaP: 'ClaimBack helps you write a free appeal letter from your own details. No account needed.|ClaimBack आपकी जानकारी से मुफ़्त अपील पत्र लिखने में मदद करता है। खाते की ज़रूरत नहीं।|ClaimBack আপনার তথ্য দিয়ে বিনামূল্যে আবেদনপত্র লিখতে সাহায্য করে। অ্যাকাউন্ট লাগে না।',
  more: 'More guides|और गाइड|আরও গাইড',
  sources: 'Sources, checked|स्रोत, जाँचे गए|উৎস, যাচাই করা হয়েছে',
  disc: 'This is general guidance, not legal advice. Your policy wording decides your cover.|यह सामान्य जानकारी है, कानूनी सलाह नहीं। आपका कवर आपकी पॉलिसी की शर्तें तय करती हैं।|এটি সাধারণ তথ্য, আইনি পরামর্শ নয়। আপনার কভার ঠিক হয় পলিসির শর্ত অনুযায়ী।',
  language: 'Language|भाषा|ভাষা', home: 'Home|होम|হোম'
}
