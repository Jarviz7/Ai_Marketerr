# AI Ad Creative Generator

An AI-powered application that generates professional Instagram-ready ad creatives using Google's Gemini API.

## Overview

This application allows users to upload a model image and a product image, provide creative direction through a text prompt, and generate 1-3 ad creatives in seconds. The creatives are optimized for Instagram (1080x1080px square format).

## Tech Stack

- **Frontend**: React, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **AI**: Google Gemini API (gemini-2.0-flash-preview-image-generation)
- **File Upload**: Multer
- **Validation**: Zod

## Features

- Dual image upload (model + product) with drag-and-drop support
- Support for PNG and JPEG images (max 5MB each)
- Text prompt input for creative direction (max 500 characters)
- Real-time ad creative generation using Gemini AI
- Generate 1-3 variations per request
- Download generated creatives as JPG files
- Responsive design with dark mode support

## API Endpoints

### POST /api/generate

Generate ad creatives from uploaded images and prompt.

**Request**: multipart/form-data
- `modelImage`: File (PNG/JPEG, max 5MB)
- `productImage`: File (PNG/JPEG, max 5MB)
- `prompt`: string (1-500 characters)
- `count`: number (1-3, default: 3)

**Response**: JSON
```json
{
  "creatives": [
    {
      "id": "uuid",
      "imageUrl": "data:image/jpeg;base64,..."
    }
  ]
}
```

## Environment Variables

- `GEMINI_API_KEY`: Google Gemini API key (required)
- `SESSION_SECRET`: Session secret for Express

## Project Structure

- `/client` - React frontend
- `/server` - Express backend
  - `gemini.ts` - Gemini API integration
  - `routes.ts` - API routes
- `/shared` - Shared types and schemas
- `/uploads` - Temporary file storage (auto-cleaned)

## Recent Changes

- Implemented Gemini API integration for ad creative generation
- Added file upload handling with multer
- Created responsive UI with upload zones, prompt input, and gallery
- Added proper error handling and validation
- Implemented automatic cleanup of temporary uploaded files
