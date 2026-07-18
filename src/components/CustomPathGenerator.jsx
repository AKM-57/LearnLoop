import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

export default function CustomPathGenerator({ onGenerateCustomTopic }) {
  const [provider, setProvider] = useState(() => localStorage.getItem('learnloop_ai_provider') || 'gemini');
  const [geminiKey, setGeminiKey] = useState(() => localStorage.getItem('learnloop_gemini_key') || '');
  const [groqKey, setGroqKey] = useState(() => localStorage.getItem('learnloop_groq_key') || '');
  const [openrouterKey, setOpenrouterKey] = useState(() => localStorage.getItem('learnloop_openrouter_key') || '');

  const [tempKey, setTempKey] = useState('');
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

  // Resolve active key for the currently selected provider
  const getActiveKey = () => {
    if (provider === 'gemini') return geminiKey;
    if (provider === 'groq') return groqKey;
    if (provider === 'openrouter') return openrouterKey;
    return '';
  };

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

  const handleSaveKey = (e) => {
    e.preventDefault();
    const cleanKey = tempKey.trim();
    if (!cleanKey) return;

    if (provider === 'gemini') {
      localStorage.setItem('learnloop_gemini_key', cleanKey);
      setGeminiKey(cleanKey);
    } else if (provider === 'groq') {
      localStorage.setItem('learnloop_groq_key', cleanKey);
      setGroqKey(cleanKey);
    } else if (provider === 'openrouter') {
      localStorage.setItem('learnloop_openrouter_key', cleanKey);
      setOpenrouterKey(cleanKey);
    }

    localStorage.setItem('learnloop_ai_provider', provider);
    setTempKey('');
    setErrorMsg('');
  };

  const handleClearKey = () => {
    if (provider === 'gemini') {
      localStorage.removeItem('learnloop_gemini_key');
      setGeminiKey('');
    } else if (provider === 'groq') {
      localStorage.removeItem('learnloop_groq_key');
      setGroqKey('');
    } else if (provider === 'openrouter') {
      localStorage.removeItem('learnloop_openrouter_key');
      setOpenrouterKey('');
    }
    setErrorMsg('');
  };

  const handleProviderChange = (newProvider) => {
    setProvider(newProvider);
    localStorage.setItem('learnloop_ai_provider', newProvider);
    setTempKey('');
    setErrorMsg('');
  };

  const handleStartGenerate = async (e) => {
    e.preventDefault();
    const goalText = customGoal.trim();
    const activeKey = getActiveKey();
    if (!goalText || !activeKey) return;

    setIsGenerating(true);
    setCurrentStep(0);
    setErrorMsg('');

    // System prompt requesting structured output
    const systemPrompt = `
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
      - Each stage must contain exactly 5 multiple choice questions.
      - Return ONLY the clean JSON output. Do not include markdown code block backticks.
    `;

    try {
      let rawText = '';

      if (provider === 'gemini') {
        let selectedModel = "gemini-1.5-flash";
        let availableModels = [];

        try {
          const listResponse = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models?key=${activeKey}`
          );
          if (listResponse.ok) {
            const listData = await listResponse.json();
            if (listData.models && Array.isArray(listData.models)) {
              availableModels = listData.models.map(m => m.name.replace("models/", ""));
              const preferred = ["gemini-1.5-flash", "gemini-1.5-flash-latest", "gemini-2.0-flash-exp", "gemini-1.5-pro", "gemini-pro"];
              const matched = preferred.find(p => availableModels.includes(p));
              if (matched) selectedModel = matched;
              else if (availableModels.length > 0) selectedModel = availableModels[0];
            }
          }
        } catch (e) {
          console.warn("Failed model catalog query", e);
        }

        let response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${activeKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: systemPrompt }] }] })
          }
        );

        if (!response.ok) {
          response = await fetch(
            `https://generativelanguage.googleapis.com/v1/models/${selectedModel}:generateContent?key=${activeKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ contents: [{ parts: [{ text: systemPrompt }] }] })
            }
          );
        }

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP ${response.status} Error`);
        }

        const resData = await response.json();
        rawText = resData.candidates[0].content.parts[0].text;

      } else if (provider === 'groq') {
        const response = await fetch(
          'https://api.groq.com/openai/v1/chat/completions',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${activeKey}`
            },
            body: JSON.stringify({
              model: "llama3-8b-8192",
              messages: [{ role: "user", content: systemPrompt }],
              response_format: { type: "json_object" }
            })
          }
        );

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP ${response.status} Error`);
        }

        const resData = await response.json();
        rawText = resData.choices[0].message.content;

      } else if (provider === 'openrouter') {
        const response = await fetch(
          'https://openrouter.ai/api/v1/chat/completions',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${activeKey}`,
              'HTTP-Referer': 'http://localhost:5173',
              'X-Title': 'LearnLoop'
            },
            body: JSON.stringify({
              model: "openrouter/free", // Automatically routes to any active free model on OpenRouter
              messages: [{ role: "user", content: systemPrompt }],
              response_format: { type: "json_object" }
            })

          }
        );

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP ${response.status} Error`);
        }

        const resData = await response.json();
        rawText = resData.choices[0].message.content;
      }

      // Extract only the JSON block between the first '{' and the last '}'
      const firstBrace = rawText.indexOf('{');
      const lastBrace = rawText.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        rawText = rawText.substring(firstBrace, lastBrace + 1);
      }

      const parsedData = JSON.parse(rawText);

      if (!parsedData.title || !parsedData.stages || !Array.isArray(parsedData.stages)) {
        throw new Error("Invalid format returned by the AI provider.");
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
      setErrorMsg(err.message || "Failed to generate path. Make sure your API key is valid.");
      setIsGenerating(false);
    }
  };

  const activeKeyVal = getActiveKey();
  const providerLabel = provider === 'gemini' ? 'Google Gemini' : provider === 'groq' ? 'Groq (Llama 3)' : 'OpenRouter';

  return (
    <div className="flex-1 w-full max-w-xl mx-auto px-6 py-12 flex flex-col justify-center animate-fade-in">
      <div className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm">
        
        {!isGenerating ? (
          <div className="animate-fade-in">
            {/* Logo and title */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-3">
                <Icons.Wand2 className="w-5 h-5" />
              </div>
              
              <h2 className="text-xl font-bold tracking-tight text-zinc-50">
                Custom Roadmap Generator
              </h2>
              <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed max-w-sm mx-auto text-center">
                Configure your API key and input your goal. The selected AI model will generate a custom 5-stage roadmap and 25 practice quiz questions.
              </p>
            </div>

            {/* Provider Tabs (Always visible so they can toggle anytime) */}
            <div className="flex border border-zinc-800 bg-zinc-950 p-1 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => handleProviderChange('gemini')}
                className={`flex-1 py-1.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  provider === 'gemini' ? 'bg-zinc-850 text-zinc-50 border border-zinc-700/30' : 'text-zinc-500'
                }`}
              >
                Google Gemini
              </button>
              <button
                type="button"
                onClick={() => handleProviderChange('groq')}
                className={`flex-1 py-1.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  provider === 'groq' ? 'bg-zinc-850 text-zinc-50 border border-zinc-700/30' : 'text-zinc-500'
                }`}
              >
                Groq (Llama 3)
              </button>
              <button
                type="button"
                onClick={() => handleProviderChange('openrouter')}
                className={`flex-1 py-1.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  provider === 'openrouter' ? 'bg-zinc-850 text-zinc-50 border border-zinc-700/30' : 'text-zinc-500'
                }`}
              >
                OpenRouter
              </button>
            </div>

            {/* Key entry layout if key not set */}
            {!activeKeyVal ? (
              <form onSubmit={handleSaveKey} className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    {providerLabel} API Key Required
                  </label>
                  <input
                    required
                    type="password"
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    placeholder={provider === 'gemini' ? 'AIzaSy...' : provider === 'groq' ? 'gsk_...' : 'sk-or-...'}
                    className="w-full px-3.5 py-2 rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100 text-xs focus:border-zinc-700 outline-none transition-all placeholder-zinc-750"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 rounded text-xs font-semibold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Save API Key
                </button>

                <div className="pt-2 text-[10px] text-zinc-500 leading-normal flex items-start gap-1.5">
                  <Icons.Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span>
                    {provider === 'gemini' && (
                      <span>Get your key for free at the <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Google AI Studio portal</a>.</span>
                    )}
                    {provider === 'groq' && (
                      <span>Get your free key with high limits at the <a href="https://console.groq.com/" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Groq Console portal</a>.</span>
                    )}
                    {provider === 'openrouter' && (
                      <span>Get your free key at the <a href="https://openrouter.ai/" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">OpenRouter portal</a>.</span>
                    )}
                  </span>
                </div>
              </form>
            ) : (
              /* Goal entry layout if key is set */
              <form onSubmit={handleStartGenerate} className="space-y-4 animate-fade-in">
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
                  <span>Generate Live AI Pathway</span>
                </button>

                <div className="mt-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[10px] text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Icons.Check className="w-3 h-3 text-emerald-400" />
                    <span>Active Key: {providerLabel}</span>
                  </span>
                  <button 
                    onClick={handleClearKey}
                    className="text-red-400 hover:underline cursor-pointer"
                  >
                    Clear API Key
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* State 3: Generating Loader */
          <div className="space-y-5 animate-fade-in py-2">
            <div className="text-center mb-6">
              <div className="relative inline-flex items-center justify-center mb-3">
                <div className="w-8 h-8 rounded-full border-2 border-zinc-800 border-t-indigo-500 animate-spin" />
              </div>
              <h3 className="text-sm font-semibold text-zinc-200">Querying {providerLabel}...</h3>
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
