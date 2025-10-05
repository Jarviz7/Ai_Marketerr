import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { generateAdCreatives } from "./gemini";
import { generateCreativeSchema } from "@shared/schema";
import { randomUUID } from "crypto";
import * as fs from "fs";

const upload = multer({
  dest: "uploads/",
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG and PNG images are allowed"));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.post(
    "/api/generate",
    upload.fields([
      { name: "modelImage", maxCount: 1 },
      { name: "productImage", maxCount: 1 },
    ]),
    async (req, res) => {
      const files = req.files as {
        [fieldname: string]: Express.Multer.File[];
      };

      let modelImage: Express.Multer.File | undefined;
      let productImage: Express.Multer.File | undefined;

      try {
        if (!files || !files.modelImage || !files.productImage) {
          return res.status(400).json({
            error: "Both model and product images are required",
          });
        }

        modelImage = files.modelImage[0];
        productImage = files.productImage[0];

        const validationResult = generateCreativeSchema.safeParse({
          prompt: req.body.prompt,
          count: req.body.count,
        });

        if (!validationResult.success) {
          return res.status(400).json({
            error: "Invalid request data",
            details: validationResult.error.issues,
          });
        }

        const { prompt, count } = validationResult.data;

        console.log("Generating ad creatives with Gemini...");
        console.log("Model image:", modelImage.path, "MIME:", modelImage.mimetype);
        console.log("Product image:", productImage.path, "MIME:", productImage.mimetype);
        console.log("Prompt:", prompt);

        const creatives = await generateAdCreatives(
          modelImage.path,
          productImage.path,
          modelImage.mimetype,
          productImage.mimetype,
          prompt,
          count
        );

        const response = creatives.map((creative) => ({
          id: randomUUID(),
          imageUrl: `data:${creative.mimeType};base64,${creative.imageData}`,
        }));

        res.json({ creatives: response });
      } catch (error) {
        console.error("Error in /api/generate:", error);
        res.status(500).json({
          error: error instanceof Error ? error.message : "Failed to generate creatives",
        });
      } finally {
        // Clean up uploaded files
        if (modelImage) {
          try {
            fs.unlinkSync(modelImage.path);
          } catch (err) {
            console.error("Error deleting model image:", err);
          }
        }
        if (productImage) {
          try {
            fs.unlinkSync(productImage.path);
          } catch (err) {
            console.error("Error deleting product image:", err);
          }
        }
      }
    }
  );

  const httpServer = createServer(app);
  return httpServer;
}
