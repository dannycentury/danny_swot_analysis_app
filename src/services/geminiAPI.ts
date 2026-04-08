import { SWOTData } from '../types/swot'

export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string
      }>
    }
  }>
}

const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent'

function buildConsultantPrompt(data: SWOTData): string {
  return `You are a strategic business consultant providing insights on a SWOT analysis. 

PROBLEM STATEMENT:
${data.objective}

STRENGTHS (Internal Advantages):
${data.strengths.filter(s => s.trim()).join('\n') || 'None specified'}

WEAKNESSES (Internal Limitations):
${data.weaknesses.filter(w => w.trim()).join('\n') || 'None specified'}

OPPORTUNITIES (External Possibilities):
${data.opportunities.filter(o => o.trim()).join('\n') || 'None specified'}

THREATS (External Challenges):
${data.threats.filter(t => t.trim()).join('\n') || 'None specified'}

Please provide:

1. **Executive Summary**: A 2-3 sentence overview of the key strategic position
2. **Key Insights**: 3-4 bullet points highlighting the most important strategic findings
3. **Strategic Recommendations**: 5-7 actionable recommendations based on the SWOT analysis
4. **Priority Actions**: The top 3 immediate next steps with timeline
5. **Risk Mitigation**: How to address the most critical threats
6. **Opportunity Maximization**: How to best leverage the key opportunities

Format your response with clear headings and use markdown formatting (bold for important terms, bullet points for lists).`
}

export async function callGeminiAPI(data: SWOTData): Promise<string> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY

  if (!apiKey) {
    throw new Error('Gemini API key not configured. Set VITE_GEMINI_API_KEY environment variable.')
  }

  const prompt = buildConsultantPrompt(data)

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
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
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      const errorMessage =
        errorData.error?.message || `API Error: ${response.statusText}`
      throw new Error(errorMessage)
    }

    const data: GeminiResponse = await response.json()

    if (!data.candidates || data.candidates.length === 0) {
      throw new Error('No response from Gemini API')
    }

    const reportText = data.candidates[0].content.parts[0].text
    return reportText
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to generate report. Please try again.')
  }
}
