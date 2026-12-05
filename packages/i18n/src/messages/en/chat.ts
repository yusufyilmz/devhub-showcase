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
  chatWindow: {
    enterToSend: "to send",
    newChat: "New chat",
    studio: {
      badge: "Studio",
      description: "A creative partner for your corner of the web.",
      eyebrow: "Studio Assistant",
      label: "Studio assistant",
      note: "You review every change before it is saved.",
      placeholder: "What would you like to create?",
      placeholderStarted: "Continue the conversation…",
      starters: [
        {
          detail: "Find the right words.",
          prompt: "Help me refine my professional summary.",
          title: "Refine my summary",
        },
        {
          detail: "Make the work shine.",
          prompt: "Help me make my project descriptions clearer.",
          title: "Polish project copy",
        },
        {
          detail: "Bring it all together.",
          prompt: "Help me organize my portfolio.",
          title: "Organize my portfolio",
        },
      ],
      startersLabel: "Or try a starter",
      title: "Where would you",
      titleAccent: "like to start?",
      working: "Preparing your proposal…",
      workspaceLink: "Portfolio editor",
    },
    visitor: {
      badge: "Assistant",
      description: "Ask about published experience, projects and skills.",
      eyebrow: "Portfolio Assistant",
      label: "Portfolio assistant",
      note: "Answers come only from the published portfolio.",
      placeholder: "Ask about this portfolio…",
      placeholderStarted: "Ask a follow-up…",
      starters: [
        {
          detail: "See the featured work.",
          prompt: "What projects are featured?",
          title: "Featured projects",
        },
        {
          detail: "Roles and highlights.",
          prompt: "What experience is listed?",
          title: "Experience",
        },
        {
          detail: "Tools and strengths.",
          prompt: "Which skills are highlighted?",
          title: "Skills",
        },
      ],
      startersLabel: "Or try a question",
      title: "What would you like to know",
      titleAccent: "about {name}?",
      working: "Preparing your answer…",
      workspaceLink: "Back to portfolio",
    },
  },
};

export type ChatMessages = typeof chatEn;
