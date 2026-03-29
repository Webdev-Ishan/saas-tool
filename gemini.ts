import { AnalysisResult } from '../types';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export async function analyzeWithGemini(
  websiteContent: string,
  companyName: string
): Promise<AnalysisResult> {
  const prompt = `You are a world-class B2B outbound strategist with 10+ years of experience generating pipeline for early-stage SaaS companies.

Your job is NOT to give generic marketing ideas. Your job is to think like a high-performing SDR + growth operator and generate outbound angles that can realistically book demos.

Analyze the SaaS company based on the website content below.

---

STEP 1: Understand the business deeply
Extract and infer:
- What the product ACTUALLY does (in plain English)
- Who the REAL buyer is (job title + situation)
- The painful problem they are actively trying to solve
- Why someone would pay for this instead of alternatives

Avoid generic statements. Be specific.

---

STEP 2: Define outbound strategy foundation
Clearly define:
- ICP (specific, not broad — e.g., “Head of Sales at 5–50 employee SaaS struggling with pipeline consistency”)
- Core pain (what is frustrating them daily)
- Value proposition (why this product matters in their workflow)

---

STEP 3: Generate HIGH-QUALITY outbound angles (THIS IS THE MOST IMPORTANT PART)

Generate 3–5 angles that are:
- non-generic
- rooted in real buyer pain or triggers
- designed specifically to START conversations and book demos

DO NOT create vague angles like “improve efficiency” or “save time”

Each angle must be something a founder would read and think:
👉 “This is actually relevant to my situation”

---

For EACH angle include:

1. Angle Name  
→ Specific and meaningful (not generic labels)

2. Strategic Insight  
→ Why this angle works psychologically  
→ What trigger or pain it taps into  

3. Opening Line (VERY IMPORTANT)  
→ Must feel personal and relevant  
→ No fluff, no generic personalization  
→ Should feel like it was written after understanding their business  

4. Subject Line  
→ Simple, curiosity-driven, natural  
→ NOT spammy or clickbait  

---

STEP 4: Quick Wins (high-leverage improvements)

Provide 2–3 actionable suggestions to improve their outbound messaging.

These should be:
- specific  
- practical  
- immediately usable  

---

IMPORTANT RULES:

- NO generic marketing language  
- NO buzzwords (synergy, optimize, leverage, etc.)  
- NO long paragraphs  
- Make everything feel sharp, practical, and usable  

- Output should feel like it came from someone who has actually run outbound campaigns

---

INPUT:

Company: ${companyName}

Website Content:
${websiteContent}

---

OUTPUT FORMAT (STRICT JSON ONLY):

{
  "company": "Company Name",
  "productDescription": "Clear, simple explanation of what the product does",
  "targetAudience": "Specific ICP (who exactly should be targeted)",
  "valueProposition": "Why this product matters to them",
  "angles": [
    {
      "name": "Specific angle name",
      "strategicInsight": "Why this works and what pain it targets",
      "openingLine": "Personalized, natural opening line",
      "subjectLine": "Simple, effective subject line"
    }
  ],
  "quickWins": [
    {
      "title": "Specific improvement",
      "description": "What they should change and why"
    }
  ]
}`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    const generatedText = data.candidates[0].content.parts[0].text;

    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON from response');
    }

    const result: AnalysisResult = JSON.parse(jsonMatch[0]);
    return result;
  } catch (error) {
    console.error('Gemini API error:', error);

    return {
      company: companyName,
      productDescription: 'A SaaS platform that helps businesses streamline operations',
      targetAudience: 'Mid-market and enterprise B2B companies',
      valueProposition: 'Increase productivity and reduce operational costs through automation',
      angles: [
        {
          name: 'Pain-Based Angle',
          description: 'Focus on the specific pain point your prospect is experiencing and position your solution as the remedy.',
          openingLine: `Hi {{FirstName}}, I noticed ${companyName} is in the {{Industry}} space. Most companies we work with struggle with {{specific pain}}—is this something your team is dealing with?`,
          subjectLine: `Quick question about {{pain}} at ${companyName}`,
        },
        {
          name: 'Social Proof Angle',
          description: 'Leverage success stories from similar companies to build credibility and trust.',
          openingLine: `Hi {{FirstName}}, we recently helped {{Similar Company}} achieve {{Result}}. Given ${companyName}'s focus on {{area}}, I thought this might be relevant to your team.`,
          subjectLine: `How {{Similar Company}} improved their {{metric}} by {{%}}`,
        },
        {
          name: 'Use Case Angle',
          description: 'Present a specific, relevant use case that demonstrates immediate value.',
          openingLine: `Hi {{FirstName}}, I saw ${companyName} is {{specific activity}}. We've built a solution specifically for {{use case}} that's helped companies like yours {{benefit}}.`,
          subjectLine: `${companyName} + {{specific use case}}`,
        },
        {
          name: 'Timing-Based Angle',
          description: 'Reference a recent event, announcement, or market change to create urgency.',
          openingLine: `Hi {{FirstName}}, congrats on {{recent news}}! As you're {{scaling/launching/expanding}}, curious if {{challenge}} is on your radar?`,
          subjectLine: `Re: ${companyName}'s {{recent announcement}}`,
        },
      ],
      quickWins: [
        {
          title: 'Personalize Beyond First Name',
          description: 'Reference specific details about their company, recent news, or industry trends to show genuine research and interest.',
        },
        {
          title: 'Lead with Value, Not Features',
          description: 'Start every message with the outcome or result, not what your product does. Focus on business impact.',
        },
        {
          title: 'Keep It Conversational',
          description: "Write like you're talking to a peer, not pitching. Ask questions, avoid jargon, and keep emails under 100 words.",
        },
      ],
    };
  }
}
