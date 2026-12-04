export const chatEn = {
  chatMessages: {
    cvWelcomeMessage:
      "Hey there! I’m the assistant here to help you with any questions about Yusuf Yılmaz’s experience, skills, or projects. Feel free to ask about his background or anything you’re curious to know!",
    failureMessage:
      "Sorry! I had trouble processing your request. Could you try again or ask something else?",
    goodbyeMessage: "Thanks for chatting with me! Have a great day!",
    greetingMessage: "Hi there! What would you like to know about Yusuf Yılmaz? I’m here to help!",
    notMeaningfulMessage:
      "It seems like your message isn’t related to Yusuf’s experience. Feel free to ask about his skills, projects, or professional background!",
    outOfTopicMessage:
      "It seems like your question isn’t related to Yusuf’s experience or skills. Feel free to ask anything about his projects, background, or career!",
    processErrorMessage:
      "I didn’t quite understand that. Could you rephrase it or ask a different question?",
    referralFinishMessage:
      "Thank you so much for your feedback! It’s greatly appreciated and will be invaluable for showcasing Yusuf’s professional experience.",
    referralWelcomeMessage:
      'Hello! Thank you for taking the time to provide feedback. Your insights will be incredibly helpful in showcasing Yusuf’s experience. Please share your thoughts on working with Yusuf—whether it’s about his projects, teamwork, or any other aspects of your collaboration. If you want to start, please simply say "hi".',
    simpleResponseMessage:
      "Got it! Let me know if you have any more questions or need more details.",
    titles: {
      cvWelcome: "Welcome to Yusuf’s DevHub Chat Assistant",
      error: "Oops!",
      goodbye: "Goodbye!",
      referralWelcome: "Welcome to Yusuf’s Referral Chat Assistant",
    },
    unknownMessage: "I’m sorry, I’m not sure how to respond to that.",
  },
  chatSectionInput: {
    placeholders: {
      cv: "Ask me about Yusuf...",
      end: "Chat finished...",
      referral: "Leave a referral for Yusuf...",
    },
    sendMessage: "Send message",
  },
};

export type ChatMessages = typeof chatEn;
