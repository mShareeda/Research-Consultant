
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AcademicLevel, Theory, Report } from "../types";

// Initialize the client with the environment variable
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = "gemini-2.5-flash";

export const getTheorySuggestions = async (
  title: string,
  level: AcademicLevel
): Promise<Theory[]> => {
  const prompt = `
    Act as a strict Research Methodologist.
    Input Title: "${title}"
    Academic Level: "${level}"
    Task: Identify exactly 3 distinct scientific theories STRONGLY aligned with the variables in the title.
    Constraint: Explain strictly HOW the theory explains the relationship between variables. Avoid generic suggestions.
    
    OUTPUT LANGUAGE CONSTRAINT: 
    1. All content MUST be in Arabic. 
    2. Do NOT use any English characters or alphabets. 
    3. Do NOT include the English name of the theory in parentheses. 
    4. Translate any technical terms fully into Arabic.
  `;

  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "The specific name of the scientific theory in Arabic only." },
        match_reason: { type: Type.STRING, description: "A concise explanation of why this theory fits the study variables in Arabic." },
      },
      required: ["name", "match_reason"],
    },
  };

  try {
    const result = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.3, // Lower temperature for more rigorous academic outputs
      },
    });

    const text = result.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as Theory[];
  } catch (error) {
    console.error("Error fetching theories:", error);
    throw error;
  }
};

export const getFinalReport = async (
  title: string,
  level: AcademicLevel,
  theory: Theory
): Promise<Report> => {
  const prompt = `
    Context: Academic study titled "${title}".
    Selected Theory: "${theory.name}".
    Level: "${level}".
    
    CRITICAL INSTRUCTIONS:
    1. Generate hypotheses derived STRICTLY from the constructs/axioms of ${theory.name}.
    2. Do NOT use generic hypotheses. Use specific terminology from the theory.
    3. Identify the Independent Variable and Dependent Variable based on the title and theory mapping.
    4. Write the "Theory Integration" (Justification) in strict Arabic formatted as TWO DISTINCT PARAGRAPHS separated by a DOUBLE NEWLINE (\\n\\n):
       - Paragraph 1: Provide a detailed overview of the theory, EXPLICITLY mentioning its original founder/author (transliterated to Arabic, do not use English letters) and date, and explaining its core principles in depth.
       - Paragraph 2: Focus entirely on adapting and aligning this theory to the specific research title provided, explaining how the study variables fit within the theory's framework.
    
    OUTPUT LANGUAGE CONSTRAINT: 
    1. All content MUST be in Arabic.
    2. Do NOT use any English characters or alphabets.
    3. Do NOT use English abbreviations like (IV), (DV), (H1).
    4. Transliterate all names and technical terms into Arabic.
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      theory_integration: { type: Type.STRING, description: "A two-paragraph text in Arabic separated by double newline. Para 1: Theory origin/founder. Para 2: Application to title." },
      independent_variable: { type: Type.STRING, description: "The main independent variable identified from the title in Arabic." },
      dependent_variable: { type: Type.STRING, description: "The main dependent variable identified from the title in Arabic." },
      hypotheses: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of academic hypotheses in Arabic."
      },
    },
    required: ["theory_integration", "independent_variable", "dependent_variable", "hypotheses"],
  };

  try {
    const result = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.4,
      },
    });

    const text = result.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as Report;
  } catch (error) {
    console.error("Error generating report:", error);
    throw error;
  }
};
