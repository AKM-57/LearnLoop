export const handler = async (event, context) => {
  // Only allow POST request
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: { message: "Method Not Allowed" } })
    };
  }

  try {
    const { goalText } = JSON.parse(event.body);

    if (!goalText) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: { message: "Missing goalText parameter in request body." } })
      };
    }

    // Read OpenRouter API key from Netlify secure environment variables
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ 
          error: { message: "OpenRouter API Key is not configured in Netlify environment variables." } 
        })
      };
    }

    // Optimized prompt requesting 2 quiz questions per stage to prevent 30s timeouts
    const systemPrompt = `
      You are an expert curriculum designer and teacher. 
      Create a comprehensive, 5-stage learning roadmap for the topic: "${goalText}".
      
      You must return a JSON object with this exact structure:
      {
        "title": "Clean concise title of this path",
        "description": "Short 1-sentence overview description",
        "stages": [
          {
            "id": "stage-1",
            "title": "Stage Title",
            "description": "Short summary of what this stage achieves",
            "duration": "e.g. 1 Week",
            "subtopics": [
              { "title": "Concept Name", "desc": "Brief action item explaining this task" },
              { "title": "Concept Name 2", "desc": "Brief action item explaining this task" },
              { "title": "Concept Name 3", "desc": "Brief action item explaining this task" }
            ],
            "quiz": [
              {
                "question": "A multiple choice question testing concepts from this stage?",
                "options": ["Option A text", "Option B text", "Option C text", "Option D text"],
                "correctIndex": 0,
                "explanation": "Detailed explanation of why this option is correct."
              }
            ]
          }
        ]
      }

      Requirements:
      - Generate exactly 5 stages.
      - Each stage must have exactly 3 subtopics.
      - Each stage must contain exactly 2 high-quality, educational multiple choice questions.
      - Return ONLY the clean JSON output. Do not include markdown code block backticks.
    `;

    // Fetch to OpenRouter (using native fetch in Node 18+)
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://netlify.com',
        'X-Title': 'LearnLoop'
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages: [{ role: "user", content: systemPrompt }],
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return {
        statusCode: response.status,
        body: errText
      };
    }

    const resData = await response.json();
    
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify(resData)
    };

  } catch (error) {
    console.error("Netlify Function Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: { message: error.message } })
    };
  }
};
