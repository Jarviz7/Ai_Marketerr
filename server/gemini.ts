// Integration: blueprint:javascript_gemini
import { GoogleGenAI, Modality } from "@google/genai";
import * as fs from "fs";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn(
    "GEMINI_API_KEY is not set. Gemini requests will likely fail. The server will return mock images for development.",
  );
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

// 1x1 transparent PNG base64 (data only)
const MOCK_PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==";

function generateMockCreatives(count: number) {
  const creatives: GeneratedCreative[] = [];
  for (let i = 0; i < count; i++) {
    creatives.push({ imageData: MOCK_PNG_BASE64, mimeType: "image/png" });
  }
  return creatives;
}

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

    // If there is no API key, return mocked creatives so the front-end can be tested locally.
    if (!apiKey) {
      console.log("No GEMINI_API_KEY present — returning mock creatives for development");
      return generateMockCreatives(count);
    }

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
    let response: any;
    try {
      response = await ai.models.generateContent({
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
    } catch (err) {
      console.error("Gemini API call failed:", err);
      throw new Error(`Failed to generate ad creatives: ${
        err instanceof Error ? err.message : JSON.stringify(err)
      }`);
    }

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No response from Gemini");
    }

    const creatives: GeneratedCreative[] = [];
    const textParts: string[] = [];

    for (const candidate of candidates) {
      const content = candidate.content;
      if (!content || !content.parts) continue;

      for (const part of content.parts) {
        // collect any textual messages returned by the model
        if (part.text) {
          textParts.push(part.text);
        }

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
      if (textParts.length > 0) {
        console.error("Gemini returned text parts explaining the result:", textParts.join(" | "));
        throw new Error(`Failed to generate ad creatives: ${textParts.join(" | ")}`);
      }

      // Log a compact summary of the response for debugging (avoid dumping any secrets)
      try {
        console.error("Gemini response summary:", JSON.stringify(
          {
            candidateCount: Array.isArray(response?.candidates) ? response.candidates.length : 0,
            raw: response?.candidates?.map((c: any) => ({ id: c.id, parts: c.content?.parts?.map((p: any) => ({ type: p.type })) })) || []
          },
          null,
          2,
        ));
      } catch (e) {
        // ignore any serialization errors
      }

      throw new Error("Failed to generate ad creatives: no image data returned from Gemini");
    }

    return creatives.slice(0, count);
  } catch (error) {
    console.error("Error generating ad creatives:", error);
    throw new Error(`Failed to generate ad creatives: ${error}`);
  }
}
