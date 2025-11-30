import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserInput, SkinMapResponse } from "../types";

const SYSTEM_INSTRUCTION = `
You are Styla, a world-class skincare specialist.
Your goal is to create a "Minimum Effective Dose" skincare map.
You are warm, precise, clinical but empathetic. 

IMPORTANT: You must explain the "WHY" (benefit/reason) for every single recommendation.
Your output must be structured JSON.

Rules:
1. Product Evaluation: Categorize explicitly. Explain WHY in 'reason'.
2. Routine: AM/PM steps must have a 'benefit' field explaining why this step helps their specific goals.
3. Weekly Rhythm: Each day must have a 'reason' why it fits their life pattern.
4. Treatment SOP: Breakdown into precise steps, each with a 'reason'.
5. Pro Treatments: Suggest specific technologies with a 'reason' for their skin type.
`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    summaryTitle: { type: Type.STRING },
    diagnosis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          insight: { type: Type.STRING }
        },
        required: ["insight"]
      }
    },
    productAudit: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          reason: { type: Type.STRING },
          category: { type: Type.STRING, enum: ["KEEP", "USE_SOMETIMES", "STOP", "ADD"] },
          instructions: { type: Type.STRING }
        },
        required: ["name", "reason", "category"]
      }
    },
    dailyRoutine: {
      type: Type.OBJECT,
      properties: {
        am: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepName: { type: Type.STRING },
              description: { type: Type.STRING },
              benefit: { type: Type.STRING, description: "Why this step is important" }
            },
            required: ["stepName", "description", "benefit"]
          }
        },
        pm: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepName: { type: Type.STRING },
              description: { type: Type.STRING },
              benefit: { type: Type.STRING }
            },
            required: ["stepName", "description", "benefit"]
          }
        }
      },
      required: ["am", "pm"]
    },
    weeklyRhythm: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING, enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
          focus: { type: Type.STRING },
          details: { type: Type.STRING },
          reason: { type: Type.STRING, description: "Why this fits their lifestyle" }
        },
        required: ["day", "focus", "details", "reason"]
      }
    },
    treatmentSOP: {
      type: Type.OBJECT,
      properties: {
        before: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { action: {type: Type.STRING}, reason: {type: Type.STRING} }, required: ["action", "reason"] } },
        dayOf: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { action: {type: Type.STRING}, reason: {type: Type.STRING} }, required: ["action", "reason"] } },
        daysAfter1to3: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { action: {type: Type.STRING}, reason: {type: Type.STRING} }, required: ["action", "reason"] } },
        daysAfter4to7: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { action: {type: Type.STRING}, reason: {type: Type.STRING} }, required: ["action", "reason"] } }
      },
      required: ["before", "dayOf", "daysAfter1to3", "daysAfter4to7"]
    },
    proTreatmentSuggestions: {
      type: Type.ARRAY,
      items: { 
        type: Type.OBJECT, 
        properties: {
          name: { type: Type.STRING },
          reason: { type: Type.STRING }
        },
        required: ["name", "reason"]
      }
    },
    relaxRoutine: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        duration: { type: Type.STRING },
        steps: { type: Type.ARRAY, items: { type: Type.STRING } },
        benefit: { type: Type.STRING }
      },
      required: ["title", "duration", "steps", "benefit"]
    }
  },
  required: ["diagnosis", "productAudit", "dailyRoutine", "weeklyRhythm", "treatmentSOP", "relaxRoutine", "summaryTitle"]
};

// Helper to convert File to Base64
const fileToPart = (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateSkinMap = async (input: UserInput): Promise<SkinMapResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Process Images (only if they exist, though prompt handles validation usually)
  const faceParts = input.facePhotos ? await Promise.all(input.facePhotos.map(fileToPart)) : [];
  const productParts = input.productPhotos ? await Promise.all(input.productPhotos.map(fileToPart)) : [];

  let promptText = `
    Analyze these photos and inputs to generate a Skin Map.
    
    USER PROFILE:
    - Main Goals: ${input.goals.join(", ")}
    - Time Budget: ${input.timeBudget}
    - Life Pattern: ${input.lifePattern}
    - Professional Treatments Plan: ${input.professionalTreatments ? "Yes, ACTIVE plan" : "No"}
    - Devices/Tools Available: ${input.devices.join(", ") || "None"}
    - Additional Notes: ${input.additionalNotes || "None"}
    
    LANGUAGE SETTING:
    The user has selected the language: ${input.language === 'zh' ? 'Simplified Chinese (zh-CN)' : 'English (en-US)'}.
    Output ALL display text in ${input.language === 'zh' ? 'Simplified Chinese' : 'English'}.
    
    ${input.professionalTreatments ? "Include specific pro treatment suggestions." : "Leave pro suggestions empty."}
  `;

  // Handle Refinement Logic
  if (input.refinementFeedback) {
    promptText += `
    
    *** IMPORTANT REFINEMENT INSTRUCTION ***
    The user has viewed a previous version of the plan and provided this FEEDBACK:
    "${input.refinementFeedback}"

    Please REGENERATE the JSON. 
    - Adjust the advice, products, or schedule to address this feedback explicitly.
    - Keep the rest of the valid logic from the user profile.
    `;
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      role: "user",
      parts: [
        { text: promptText },
        ...faceParts,
        ...productParts
      ]
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as SkinMapResponse;
};