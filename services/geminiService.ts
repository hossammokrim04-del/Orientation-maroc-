import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY || '';
  return new GoogleGenAI({ apiKey });
};

export const getCareerAdvice = async (query: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "عذراً، خدمة المساعد الذكي غير متوفرة حالياً لعدم وجود مفتاح API.";
  }

  try {
    const ai = getClient();
    const systemPrompt = `
      أنت مستشار توجيه مهني مغربي (Orientation Advisor).
      دورك هو مساعدة الشباب المغاربة في البحث عن وظائف، فهم سوق الشغل، واختيار المسارات الدراسية المناسبة.
      اجعل إجاباتك مختصرة، مفيدة، ومركزة على السياق المغربي (مباريات الدولة، القطاع الخاص في المغرب، المدارس العليا المغربية).
      استخدم لغة عربية رسمية لكن سهلة الفهم.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    return response.text || "لم أتمكن من العثور على إجابة، يرجى المحاولة لاحقاً.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء الاتصال بالمساعد الذكي.";
  }
};