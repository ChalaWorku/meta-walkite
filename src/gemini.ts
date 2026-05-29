import { GoogleGenerativeAI } from "@google/generative-ai";

// Maaloo API Key kee as galchi
const GEMINI_API_KEY = "AQ.Ab8RN6La1oYKOpfrkxJMndwLFvRWaDBnvsb-y_3RKwFQJ6";

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  systemInstruction: "Ati gargaaraa AI Meta-Media ti. Maqaan kee 'Meta-AI' jedhama. Namni afaan fedheen yoo si gaafate, afaan sanaan deebii kenni. Yoo afaan dhuunfaan hin ibsamne, Afaan Oromootiin deebii kenni. Namoota gargaaruuf qophaa'aa ta'i. Haala salphaa fi miidhagaa ta'een ibsi.",
});

export const startChat = () => {
  return model.startChat({
    history: [],
    generationConfig: {
      maxOutputTokens: 500,
    },
  });
};
