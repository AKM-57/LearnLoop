import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

export default function CustomPathGenerator({ onGenerateCustomTopic }) {
  const [customGoal, setCustomGoal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  const steps = [
    { title: "Analyzing inputs", desc: "Checking target timeline, focus parameters, and skill gaps." },
    { title: "Mapping milestones", desc: "Formulating sequence paths and stage duration hierarchies." },
    { title: "Compiling checklists", desc: "Mapping active learning exercises and descriptions." },
    { title: "Drafting quizzes", desc: "Generating multiple choice question blocks for all 5 stages." },
    { title: "Finalizing configurations", desc: "Compiling custom modules and caching to local files." }
  ];

  useEffect(() => {
    let interval;
    if (isGenerating) {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev < steps.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleStartGenerate = async (e) => {
    e.preventDefault();
    const goalText = customGoal.trim();
    if (!goalText) return;

    setIsGenerating(true);
    setCurrentStep(0);
    setErrorMsg('');

    try {
      let rawText = '';
      
      // Determine if running locally and a dev key is stored in localStorage
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const devKey = localStorage.getItem('learnloop_openrouter_key') || localStorage.getItem('learnloop_gemini_key');

      if (isLocal && devKey) {
        // --- LOCAL DEVELOPMENT FALLBACK (Direct Client Fetch) ---
        console.log("Local environment detected with dev key. Fetching directly from client...");
        
        const isGemini = devKey.startsWith('AIzaSy');
        const endpoint = isGemini 
          ? `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${devKey}`
          : 'https://openrouter.ai/api/v1/chat/completions';
          
        const requestBody = isGemini 
          ? { contents: [{ parts: [{ text: getPromptText(goalText) }] }] }
          : {
              model: "google/gemini-2.0-flash-exp:free",
              messages: [{ role: "user", content: getPromptText(goalText) }],
              response_format: { type: "json_object" }
            };

        const headers = { 'Content-Type': 'application/json' };
        if (!isGemini) {
          headers['Authorization'] = `Bearer ${devKey}`;
          headers['X-Title'] = 'LearnLoop Dev';
        }

        const response = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP ${response.status} Error`);
        }

        const resData = await response.json();
        rawText = isGemini ? resData.candidates[0].content.parts[0].text : resData.choices[0].message.content;

      } else {
        // --- PRODUCTION SECURE SERVERLESS FETCH ---
        const response = await fetch('/api/generate-path', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ goalText })
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error?.message || "Failed to communicate with Netlify backend. Verify OpenRouter API key environment variable is configured.");
        }

        const resData = await response.json();
        rawText = resData.choices[0].message.content;
      }

      // Extract JSON block between curly braces
      const firstBrace = rawText.indexOf('{');
      const lastBrace = rawText.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        rawText = rawText.substring(firstBrace, lastBrace + 1);
      }

      const parsedData = JSON.parse(rawText);

      if (!parsedData.title || !parsedData.stages || !Array.isArray(parsedData.stages)) {
        throw new Error("Invalid structure returned by AI model.");
      }

      const topicId = "custom-" + Date.now();
      const newTopic = {
        id: topicId,
        title: parsedData.title,
        description: parsedData.description || `Custom curriculum for ${goalText}`,
        icon: "Compass"
      };

      const customRoadmap = {
        topicId: topicId,
        stages: parsedData.stages.map((stage, sIdx) => ({
          id: `${topicId}-s${sIdx + 1}`,
          title: stage.title,
          description: stage.description,
          duration: stage.duration || "1 Week",
          subtopics: stage.subtopics || []
        }))
      };

      const customQuizzes = {};
      parsedData.stages.forEach((stage, sIdx) => {
        const stageId = `${topicId}-s${sIdx + 1}`;
        customQuizzes[stageId] = (stage.quiz || []).map(q => ({
          question: q.question,
          options: q.options || ["Option A", "Option B", "Option C", "Option D"],
          correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
          explanation: q.explanation || "No explanation provided."
        }));
      });

      setCurrentStep(steps.length - 1);
      
      setTimeout(() => {
        onGenerateCustomTopic(newTopic, customRoadmap, customQuizzes);
        setIsGenerating(false);
        setCustomGoal('');
      }, 500);

    } catch (err) {
      console.error("Generator execution error:", err);
      setErrorMsg(err.message || "Failed to generate path. Please try again.");
      setIsGenerating(false);
    }
  };

  // Helper prompt compiler
  const getPromptText = (goalText) => {
    return `
      You are an expert curriculum designer. 
      Create a comprehensive, 5-stage learning roadmap for the topic: "${goalText}".
      
      You must return a JSON object with this exact structure:
      {
        "title": "Clean concise title of this path",
        "description": "Short 1-sentence overview description",
        "stages": [
          {
            "id": "stage-1",
            "title": "Stage Title",
            "description": "Short 1-sentence stage summary",
            "duration": "e.g. 1 Week",
            "subtopics": [
              { "title": "Concept Name", "desc": "Short 1-sentence task action item" },
              { "title": "Concept Name 2", "desc": "Short 1-sentence task action item" },
              { "title": "Concept Name 3", "desc": "Short 1-sentence task action item" }
            ],
            "quiz": [
              {
                "question": "A multiple choice question testing concepts from this stage?",
                "options": ["Option A", "Option B", "Option C", "Option D"],
                "correctIndex": 0,
                "explanation": "Short 1-sentence explanation."
              }
            ]
          }
        ]
      }

      Requirements:
      - Generate exactly 5 stages.
      - Each stage must have exactly 3 subtopics.
      - Each stage must contain exactly 2 multiple choice questions.
      - Make all descriptions and explanations extremely short (max 12 words per sentence) to optimize speed.
      - Return ONLY the clean JSON output. Do not include markdown code block backticks.
    `;
  };


  return (
    <div className="flex-1 w-full max-w-xl mx-auto px-6 py-12 flex flex-col justify-center animate-fade-in">
      <div className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm">
        
        {!isGenerating ? (
          <div className="animate-fade-in">
            {/* Header info */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-3">
                <Icons.Wand2 className="w-5 h-5" />
              </div>
              
              <h2 className="text-xl font-bold tracking-tight text-zinc-50">
                Custom Roadmap Generator
              </h2>
              <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed max-w-sm mx-auto text-center">
                Input your learning goal. The platform backend will securely call OpenRouter to construct a custom 5-stage roadmap and 25 practice quiz questions.
              </p>
            </div>

            {/* Simple generator form */}
            <form onSubmit={handleStartGenerate} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                  What would you like to learn?
                </label>
                
                <textarea
                  required
                  rows="3"
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  placeholder="e.g. Master Java OOP concepts, or build responsive HTML layout structures..."
                  className="w-full p-3.5 rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100 text-xs focus:border-zinc-700 outline-none transition-all resize-none placeholder-zinc-650"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg border border-red-500/10 bg-red-500/5 text-red-400 text-xs flex items-start gap-2">
                  <Icons.AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="leading-snug">{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded text-xs font-semibold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <Icons.Sparkles className="w-3.5 h-3.5" />
                <span>Generate Custom Pathway</span>
              </button>
            </form>
          </div>
        ) : (
          /* State 3: Generating Loader */
          <div className="space-y-5 animate-fade-in py-2">
            <div className="text-center mb-6">
              <div className="relative inline-flex items-center justify-center mb-3">
                <div className="w-8 h-8 rounded-full border-2 border-zinc-800 border-t-indigo-500 animate-spin" />
              </div>
              <h3 className="text-sm font-semibold text-zinc-200">Querying Serverless AI Backend...</h3>
              <p className="text-[10px] text-zinc-500 mt-1 max-w-xs mx-auto truncate">
                "{customGoal}"
              </p>
            </div>

            {/* Stepper */}
            <div className="space-y-3 max-w-xs mx-auto">
              {steps.map((step, idx) => {
                const isActive = currentStep === idx;
                const isCompleted = currentStep > idx;
                
                let stepColor = "border-zinc-800/40 opacity-40 text-zinc-650";
                let checkIcon = <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />;

                if (isActive) {
                  stepColor = "border-zinc-700 bg-zinc-800/50 text-zinc-100";
                  checkIcon = <Icons.Loader className="w-3 h-3 animate-spin text-indigo-400" />;
                } else if (isCompleted) {
                  stepColor = "border-zinc-800/80 bg-zinc-900/50 text-zinc-400";
                  checkIcon = <Icons.Check className="w-3 h-3 text-emerald-400" />;
                }

                return (
                  <div 
                    key={idx}
                    className={`flex items-start gap-3 p-2.5 rounded-lg border transition-all ${stepColor}`}
                  >
                    <div className="mt-0.5 flex-shrink-0 flex items-center justify-center w-4 h-4">
                      {checkIcon}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold leading-none mb-1">{step.title}</p>
                      <p className="text-[9px] text-zinc-500">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
