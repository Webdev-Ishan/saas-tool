# DemoFlow AI - Lead Magnet App

A micro-SaaS lead magnet tool that generates tailored cold email angles and personalization ideas for B2B SaaS companies.

## Features

- Single-page web application with clean, modern design
- Website content analysis powered by Google Gemini AI
- Generates 3-5 personalized cold email angles
- Provides quick wins for improving outbound messaging
- Progress indicators during analysis
- Mobile-responsive design
- Meta Pixel and Google Tag Manager integration

## Setup

1. Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

2. Update the `.env` file with your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

3. (Optional) Update tracking codes in `index.html`:
   - Replace `G-XXXXXXXXXX` with your Google Analytics ID
   - Replace `YOUR_PIXEL_ID_HERE` with your Meta Pixel ID

4. Install dependencies:
   ```bash
   npm install
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Build for production:
   ```bash
   npm run build
   ```

## Deployment

This app is ready to deploy on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add the `VITE_GEMINI_API_KEY` environment variable in Vercel settings
4. Deploy

## How It Works

1. User enters their website URL or company name
2. App scrapes the website content (or uses fallback mock data)
3. Gemini AI analyzes the content to identify:
   - Product description
   - Target audience (ICP)
   - Value proposition
4. Generates 3-5 cold email angles with:
   - Angle name and description
   - Example opening line
   - Suggested subject line
5. Provides quick wins to improve outbound messaging
6. Displays a CTA to book a strategy call

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Gemini API
- Lucide React (icons)

## Branding

- Primary Color: #4F46E5 (Indigo)
- Secondary Color: #0F172A (Dark Slate)
- Font: Inter

## License

MIT
