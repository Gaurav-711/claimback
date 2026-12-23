// Text of the About us and Contact pages. Every string is "English|Hindi|Bengali".
// Keep About us anonymous: no name, city, email or phone number.
export const about = {
  slug: '/about', art: 'umbrella',
  label: 'About us|हमारे बारे में|আমাদের কথা',
  title: 'About ClaimBack|ClaimBack के बारे में|ClaimBack সম্পর্কে',
  h1: 'Help when a claim is <em>rejected</em>|क्लेम <em>खारिज होने पर</em> मदद|দাবি <em>বাতিল হলে</em> সাহায্য',
  desc: 'ClaimBack is a free, independent site that helps families in India answer a rejected or reduced health insurance claim.|ClaimBack एक मुफ़्त, स्वतंत्र साइट है, जो भारत के परिवारों को खारिज या कम चुकाए गए स्वास्थ्य बीमा क्लेम का जवाब देने में मदद करती है।|ClaimBack একটি বিনামূল্যের স্বাধীন সাইট, যা ভারতের পরিবারগুলিকে বাতিল বা কম মেটানো স্বাস্থ্যবিমার দাবির জবাব দিতে সাহায্য করে।',
  intro: 'ClaimBack is built by a volunteer to help families answer unfair health insurance rejections. It is free, and you do not need an account.|ClaimBack को एक स्वयंसेवक ने बनाया है, ताकि परिवार स्वास्थ्य बीमा क्लेम के अनुचित रूप से खारिज होने पर जवाब दे सकें। यह मुफ़्त है और अकाउंट की ज़रूरत नहीं।|স্বাস্থ্যবিমার দাবি অন্যায়ভাবে বাতিল হলে পরিবার যাতে জবাব দিতে পারে, তাই একজন স্বেচ্ছাসেবী ClaimBack তৈরি করেছেন। এটি বিনামূল্যের, অ্যাকাউন্ট লাগে না।',
  sections: [
    { h: 'Why it exists|यह क्यों बना|কেন তৈরি হয়েছে', p: ['A rejection letter often arrives when a family is already tired from a hospital stay. The wording can be hard to follow, and many people do not know they can ask for a review.|खारिज होने का पत्र अक्सर तब आता है जब परिवार अस्पताल से पहले ही थका होता है। उसकी भाषा समझना मुश्किल हो सकता है, और कई लोग नहीं जानते कि वे दोबारा विचार की माँग कर सकते हैं।|বাতিলের চিঠি প্রায়ই আসে যখন হাসপাতালের ধকলে পরিবার এমনিতেই ক্লান্ত। তার ভাষা বোঝা কঠিন হতে পারে, আর অনেকেই জানেন না যে পুনর্বিবেচনা চাওয়া যায়।'] },
    { h: 'What it does|यह क्या करता है|কী করে', ul: [
      'Explains the reason on your letter in plain words|आपके पत्र में लिखी वजह आसान शब्दों में समझाता है|চিঠিতে লেখা কারণ সহজ কথায় বোঝায়',
      'Writes an appeal from your own details, for you to check and send|आपकी दी जानकारी से अपील लिखता है, जिसे आप जाँचकर भेजते हैं|আপনার দেওয়া তথ্য থেকে আবেদন লেখে, যা আপনি দেখে পাঠান',
      'Keeps track of the dates, and writes the Ombudsman complaint if the insurer does not reply|तारीख़ों का हिसाब रखता है, और कंपनी जवाब न दे तो लोकपाल की शिकायत लिखता है|তারিখের হিসাব রাখে, আর সংস্থা উত্তর না দিলে লোকপালের অভিযোগ লেখে'] },
    { h: 'What it is not|यह क्या नहीं है|এটি কী নয়', p: ['ClaimBack is not an insurer, an agent, a law firm or a government service. It gives general guidance, not legal advice, and it cannot promise that a claim will be paid.|ClaimBack बीमा कंपनी, एजेंट, लॉ फ़र्म या सरकारी सेवा नहीं है। यह सामान्य मार्गदर्शन देता है, कानूनी सलाह नहीं, और क्लेम का भुगतान होने का वादा नहीं कर सकता।|ClaimBack বিমা সংস্থা, এজেন্ট, আইন সংস্থা বা সরকারি পরিষেবা নয়। এটি সাধারণ নির্দেশনা দেয়, আইনি পরামর্শ নয়, এবং দাবির টাকা পাওয়ার প্রতিশ্রুতি দিতে পারে না।'] },
    { h: 'Your details|आपकी जानकारी|আপনার তথ্য', p: ['Your saved cases and letters stay in your own browser. If you choose to have your letter read for you, it is sent to Gemini, an AI service made by Google. The Privacy section on the home page explains this in full.|आपके सहेजे मामले और पत्र आपके अपने ब्राउज़र में रहते हैं। अगर आप अपना पत्र पढ़वाना चुनते हैं, तो वह Google की AI सेवा Gemini को भेजा जाता है। होम पेज पर गोपनीयता में इसकी पूरी जानकारी है।|আপনার সেভ করা দাবি ও চিঠি আপনার নিজের ব্রাউজারেই থাকে। চিঠি পড়িয়ে নিতে চাইলে সেটি Google-এর AI পরিষেবা Gemini-তে পাঠানো হয়। হোম পেজের গোপনীয়তা অংশে পুরোটা বলা আছে।'] }
  ]
}

export const contact = {
  slug: '/contact', art: 'walk',
  label: 'Contact|संपर्क करें|যোগাযোগ',
  title: 'Contact ClaimBack|ClaimBack से संपर्क करें|ClaimBack-এ যোগাযোগ',
  h1: 'Tell us what to <em>fix</em>|बताएँ, क्या <em>सुधारें</em>|কী <em>ঠিক করব</em>, জানান',
  desc: 'Send ClaimBack a message about a mistake, a translation or an idea. No name or email needed.|ग़लती, अनुवाद या सुझाव के बारे में ClaimBack को संदेश भेजें। नाम या ईमेल की ज़रूरत नहीं।|ভুল, অনুবাদ বা পরামর্শ নিয়ে ClaimBack-কে বার্তা পাঠান। নাম বা ইমেল লাগে না।',
  intro: 'Found a mistake, a confusing line or something that does not work? Write to us here. We do not ask who you are, so we cannot reply.|कोई ग़लती, उलझाने वाली बात या ख़राबी मिली? यहाँ लिखें। हम आपकी पहचान नहीं पूछते, इसलिए जवाब नहीं दे सकते।|কোনো ভুল, গোলমেলে লাইন বা কাজ না করা কিছু পেয়েছেন? এখানে লিখুন। আমরা আপনার পরিচয় জানতে চাই না, তাই উত্তর দিতে পারি না।',
  topic: 'What is it about?|यह किस बारे में है?|এটি কী নিয়ে?',
  topics: [
    ['mistake', 'Wrong information|ग़लत जानकारी|ভুল তথ্য'],
    ['language', 'Translation|अनुवाद|অনুবাদ'],
    ['broken', 'Something does not work|कुछ काम नहीं कर रहा|কিছু কাজ করছে না'],
    ['idea', 'An idea or anything else|सुझाव या कुछ और|পরামর্শ বা অন্য কিছু']],
  message: 'Your message|आपका संदेश|আপনার বার্তা',
  hint: 'Please leave out names, phone numbers, policy or claim numbers, and medical details.|कृपया नाम, फ़ोन नंबर, पॉलिसी या क्लेम नंबर और इलाज की जानकारी न लिखें।|অনুগ্রহ করে নাম, ফোন নম্বর, পলিসি বা দাবি নম্বর এবং চিকিৎসার তথ্য লিখবেন না।',
  send: 'Send message|संदेश भेजें|বার্তা পাঠান',
  sending: 'Sending|भेजा जा रहा है|পাঠানো হচ্ছে',
  privacy: 'Only your message, its topic, the page language and the date are saved, in private storage. They are deleted automatically after 60 days.|सिर्फ़ आपका संदेश, उसका विषय, पेज की भाषा और तारीख़ निजी स्टोरेज में रखी जाती है। 60 दिन बाद ये अपने आप मिट जाते हैं।|শুধু আপনার বার্তা, তার বিষয়, পেজের ভাষা ও তারিখ ব্যক্তিগত স্টোরেজে রাখা হয়। 60 দিন পরে এগুলি নিজে থেকেই মুছে যায়।',
  thanksH: 'Thank you|धन्यवाद|ধন্যবাদ',
  thanksP: 'Your message has been sent.|आपका संदेश भेज दिया गया है।|আপনার বার্তা পাঠানো হয়েছে।',
  empty: 'Please write a message first.|कृपया पहले संदेश लिखें।|অনুগ্রহ করে আগে বার্তা লিখুন।',
  failed: 'We could not send it. Your message is still here, so please try again later.|हम इसे भेज नहीं पाए। आपका संदेश यहीं है, कृपया बाद में फिर कोशिश करें।|আমরা এটি পাঠাতে পারিনি। আপনার বার্তা এখানেই আছে, পরে আবার চেষ্টা করুন।',
  urgentH: 'Need help with a claim?|क्लेम में मदद चाहिए?|দাবি নিয়ে সাহায্য চাই?',
  urgentP: 'We cannot look into a claim from here. Your insurer, then the Insurance Ombudsman, can.|हम यहाँ से किसी क्लेम की जाँच नहीं कर सकते। पहले आपकी बीमा कंपनी, फिर बीमा लोकपाल कर सकते हैं।|আমরা এখান থেকে কোনো দাবি খতিয়ে দেখতে পারি না। প্রথমে আপনার বিমা সংস্থা, তারপর বিমা লোকপাল পারেন।',
  urgentLink: 'What to do after a rejection|खारिज होने के बाद क्या करें|বাতিল হলে কী করবেন'
}
