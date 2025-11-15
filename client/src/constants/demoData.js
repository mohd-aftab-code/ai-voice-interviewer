// Demo questions and feedback data

export const DEMO_QUESTIONS = {
  en: {
    default: [
      (role) => `Hey! Great to meet you. So, tell me a bit about yourself and what got you interested in this ${role} role?`,
      (role) => `Okay, that's interesting! What would you say are your main strengths for this ${role} position?`,
      (role) => `Nice! Can you walk me through a challenging project you've worked on recently?`,
      (role) => `Cool! How do you usually stay updated with the latest tech in your field?`,
      (role) => `Right, and where do you see yourself in the next 5 years?`
    ],
    developer: [
      (role) => `Alright, so what programming languages are you most comfortable with for ${role}?`,
      (role) => `Okay, can you explain the difference between let, const, and var in JavaScript?`,
      (role) => `Hmm, interesting. How do you usually handle debugging when something's not working?`,
      (role) => `Got it. What's your experience with version control, like Git?`,
      (role) => `Nice! What's your approach to writing clean, maintainable code?`
    ],
    react: [
      (role) => `Great! So, can you explain how React's component lifecycle and hooks work?`,
      (role) => `Okay, that's good. What's the difference between state and props in React?`,
      (role) => `Right. How would you go about optimizing a React app's performance?`,
      (role) => `Interesting! Can you explain React's virtual DOM concept?`,
      (role) => `Cool! How do you manage state in larger React applications?`
    ]
  },
  hi: {
    default: [
      (role) => `नमस्ते! आपसे मिलकर खुशी हुई। तो, अपने बारे में थोड़ा बताइए और आपको इस ${role} रोल में क्यों दिलचस्पी है?`,
      (role) => `ठीक है, यह दिलचस्प है। आप कहेंगे कि इस ${role} पद के लिए आपकी मुख्य ताकतें क्या हैं?`,
      (role) => `बढ़िया। क्या आप मुझे एक चुनौतीपूर्ण प्रोजेक्ट के बारे में बता सकते हैं जिस पर आपने हाल ही में काम किया है?`,
      (role) => `अच्छा। आप अपने क्षेत्र में नवीनतम तकनीक के साथ कैसे अपडेट रहते हैं?`,
      (role) => `सही। अगले 5 सालों में आप खुद को कहां देखते हैं?`
    ],
    developer: [
      (role) => `ठीक है, तो ${role} के लिए आप किन प्रोग्रामिंग भाषाओं में सबसे सहज हैं?`,
      (role) => `ठीक है, क्या आप JavaScript में let, const, और var के बीच अंतर समझा सकते हैं?`,
      (role) => `हम्म, दिलचस्प। जब कुछ काम नहीं कर रहा हो तो आप आमतौर पर debugging कैसे करते हैं?`,
      (role) => `समझ गया। Version control के साथ आपका अनुभव क्या है, जैसे Git?`,
      (role) => `बढ़िया! Clean, maintainable code लिखने के लिए आपका approach क्या है?`
    ],
    react: [
      (role) => `बढ़िया! तो, क्या आप समझा सकते हैं कि React का component lifecycle और hooks कैसे काम करते हैं?`,
      (role) => `ठीक है, यह अच्छा है। React में state और props में क्या अंतर है?`,
      (role) => `सही। आप React app की performance को कैसे optimize करेंगे?`,
      (role) => `दिलचस्प! क्या आप React के virtual DOM concept को समझा सकते हैं?`,
      (role) => `अच्छा! आप बड़े React applications में state को कैसे manage करते हैं?`
    ]
  }
};

export const DEMO_FEEDBACKS = {
  en: [
    `That's good! I liked how you explained that. You covered the main points well. Maybe add a specific example next time. You scored 7 out of 10.`,
    `Excellent! That was really well thought out. Your answer was clear and comprehensive. Great job! You scored 9 out of 10.`,
    `Okay, that's a fair answer. I think you're on the right track, but try to be more specific with examples from your experience. You scored 6 out of 10.`,
    `Nice! I can see you understand the concept. Your answer shows good thinking. Maybe elaborate a bit more on the technical side. You scored 8 out of 10.`,
    `Well done! That was clear and to the point. I liked your approach. Keep it up! You scored 7.5 out of 10.`
  ],
  hi: [
    `यह अच्छा है! मुझे पसंद आया कि आपने इसे कैसे समझाया। आपने मुख्य बिंदुओं को अच्छी तरह से कवर किया। अगली बार एक विशिष्ट उदाहरण जोड़ने की कोशिश करें। आपको 10 में से 7 अंक मिले।`,
    `उत्कृष्ट! यह वाकई अच्छी तरह से सोचा गया था। आपका जवाब स्पष्ट और व्यापक था। बढ़िया काम! आपको 10 में से 9 अंक मिले।`,
    `ठीक है, यह एक उचित जवाब है। मुझे लगता है कि आप सही रास्ते पर हैं, लेकिन अपने अनुभव से उदाहरणों के साथ अधिक विशिष्ट होने की कोशिश करें। आपको 10 में से 6 अंक मिले।`,
    `बढ़िया! मैं देख सकता हूं कि आप अवधारणा को समझते हैं। आपका जवाब अच्छी सोच दिखाता है। शायद तकनीकी पक्ष पर थोड़ा और विस्तार करें। आपको 10 में से 8 अंक मिले।`,
    `अच्छा किया! यह स्पष्ट और सीधा था। मुझे आपका approach पसंद आया। इसे जारी रखें! आपको 10 में से 7.5 अंक मिले।`
  ]
};

export const getDemoQuestion = (role, count, language = "en") => {
  const questions = DEMO_QUESTIONS[language] || DEMO_QUESTIONS.en;
  let questionSet = questions.default;
  
  if (role.toLowerCase().includes('react') || role.toLowerCase().includes('frontend')) {
    questionSet = questions.react;
  } else if (role.toLowerCase().includes('developer') || role.toLowerCase().includes('programmer')) {
    questionSet = questions.developer;
  }
  
  return questionSet[count % questionSet.length](role);
};

export const getDemoFeedback = (language = "en") => {
  const feedbacks = DEMO_FEEDBACKS[language] || DEMO_FEEDBACKS.en;
  return feedbacks[Math.floor(Math.random() * feedbacks.length)];
};

