// Integration: blueprint:javascript_gemini
import { GoogleGenAI, Modality } from "@google/genai";
import * as fs from "fs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface GeneratedCreative {
  imageData: string; // base64 encoded image
  mimeType: string;
}

export async function generateAdCreatives(
  modelImagePath: string,
  productImagePath: string,
  modelMimeType: string,
  productMimeType: string,
  prompt: string,
  count: number = 3
): Promise<GeneratedCreative[]> {
  try {
    const modelImageBytes = fs.readFileSync(modelImagePath);
    const productImageBytes = fs.readFileSync(productImagePath);

    const systemPrompt = `You are an expert ad creative designer. Your task is to create professional Instagram-ready ad creatives (1080x1080px) that combine the model and product images provided.

The ad should:
- Feature the model showcasing the product
- Have professional composition and lighting
- Be optimized for Instagram (square format, 1080x1080px)
- Follow the creative direction provided by the user
- Look like a professional advertisement

Generate ${count} different variations of the ad creative.`;

    const userPrompt = `Creative Direction: ${prompt}

Please generate ${count} professional ad creative variations that combine these images according to the creative direction.`;

    // Generate creatives using Gemini's image generation model
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-preview-image-generation",
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                data: modelImageBytes.toString("base64"),
                mimeType: modelMimeType,
              },
            },
            {
              inlineData: {
                data: productImageBytes.toString("base64"),
                mimeType: productMimeType,
              },
            },
            { text: `${systemPrompt}\n\n${userPrompt}` },
          ],
        },
      ],
      config: {
        responseModalities: [Modality.TEXT, Modality.IMAGE],
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No response from Gemini");
    }

    const creatives: GeneratedCreative[] = [];

    for (const candidate of candidates) {
      const content = candidate.content;
      if (!content || !content.parts) continue;

      for (const part of content.parts) {
        if (part.inlineData && part.inlineData.data) {
          creatives.push({
            imageData: part.inlineData.data,
            mimeType: part.inlineData.mimeType || "image/jpeg",
          });
        }
      }
    }

    // If we didn't get enough creatives, generate more
    if (creatives.length < count) {
      console.log(`Only generated ${creatives.length} creatives, expected ${count}`);
    }

    return creatives.slice(0, count);
  } catch (error) {
    console.error("Error generating ad creatives:", error);
    throw new Error(`Failed to generate ad creatives: ${error}`);
  }
}
