import React from 'react';
import * as Icons from 'lucide-react';
import { getRoadmapForTopic } from '../data/roadmaps';

export default function DashboardOverview({ 
  topic, 
  stageStatuses, 
  completedSubtopics, 
  userXp, 
  setScreen 
}) {
  const roadmap = getRoadmapForTopic(topic.id, topic.title);
  const totalStages = roadmap.stages.length;
  
  const completedStagesCount = roadmap.stages.reduce((acc, stage) => {
    return stageStatuses[stage.id] === 'completed' ? acc + 1 : acc;
  }, 0);
  
  const completionPercentage = totalStages > 0 
    ? Math.round((completedStagesCount / totalStages) * 100) 
    : 0;

  const nextStage = roadmap.stages.find(s => stageStatuses[s.id] === 'in-progress') || roadmap.stages[0];
  const totalSubtopicsChecked = Object.values(completedSubtopics).filter(Boolean).length;
  
  const achievements = [
    {
      id: 'pioneer',
      name: 'Path Initialized',
      desc: 'Selected your learning path.',
      icon: 'Flag',
      unlocked: !!topic
    },
    {
      id: 'checklist-clear',
      name: 'Task Carver',
      desc: 'Completed 3 task checklist items.',
      icon: 'ListChecks',
      unlocked: totalSubtopicsChecked >= 3
    },
    {
      id: 'quiz-grad',
      name: 'Quiz Graduate',
      desc: 'Cleared a practice quiz stage.',
      icon: 'Award',
      unlocked: completedStagesCount >= 1
    },
    {
      id: 'grandmaster',
      name: 'Grand Scholar',
      desc: 'Accumulated 1,500 total XP.',
      icon: 'Sparkles',
      unlocked: userXp >= 1500
    }
  ];

  const radius = 50;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (completionPercentage / 100) * circumference;

  const chartData = [
    { day: 'Mon', mins: 45, height: 'h-10' },
    { day: 'Tue', mins: 60, height: 'h-14' },
    { day: 'Wed', mins: 30, height: 'h-7' },
    { day: 'Thu', mins: 90, height: 'h-20' },
    { day: 'Fri', mins: 45, height: 'h-10' },
    { day: 'Sat', mins: 15, height: 'h-4' },
    { day: 'Sun', mins: 120, height: 'h-28' }
  ];

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-6 py-8 space-y-6 animate-fade-in">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-50">
            Dashboard
          </h2>
          <p className="text-zinc-400 text-xs mt-1">
            Overview for: <span className="text-indigo-400 font-semibold">{topic.title}</span>
          </p>
        </div>
        
        <button
          onClick={() => setScreen('roadmap')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
        >
          <Icons.GitFork className="w-3.5 h-3.5" />
          <span>View Timeline Roadmap</span>
        </button>
      </div>

      {/* Progress & Daily Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Progress Ring Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col items-center justify-center text-center">
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-4">Roadmap Progress</h3>
          
          <div className="relative flex items-center justify-center mb-4">
            <svg
              height={radius * 2}
              width={radius * 2}
              className="transform -rotate-90"
            >
              <circle
                stroke="var(--color-border)"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <circle
                stroke="#6366f1"
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={circumference + ' ' + circumference}
                style={{ strokeDashoffset }}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                strokeLinecap="round"
                className="transition-all duration-500 ease-out"
              />
            </svg>
            
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xl font-bold font-mono text-zinc-50">{completionPercentage}%</span>
              <span className="text-[9px] uppercase text-zinc-500 tracking-wide font-medium">Done</span>
            </div>
          </div>

          <p className="text-xs text-zinc-400">
            Completed <span className="text-zinc-200 font-semibold font-mono">{completedStagesCount}</span> of <span className="text-zinc-200 font-semibold font-mono">{totalStages}</span> stages.
          </p>
        </div>

        {/* Analytics Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Study Time Analytics</h3>
              <p className="text-xs text-zinc-500 mt-0.5">Average weekly activity log: <span className="text-zinc-300 font-semibold">58m / day</span></p>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
              <Icons.TrendingUp className="w-3 h-3" /> +12% Activity
            </div>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end justify-between gap-2 h-28 pt-2 border-b border-zinc-800 pb-1">
            {chartData.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center group relative cursor-pointer">
                <div className="absolute -top-8 opacity-0 group-hover:opacity-100 bg-zinc-950 border border-zinc-850 px-2 py-0.5 rounded text-[9px] font-mono text-zinc-200 font-bold transition-all shadow-md z-30 pointer-events-none">
                  {item.mins}m
                </div>
                
                <div className={`w-full max-w-[16px] rounded-t bg-zinc-800 group-hover:bg-indigo-500 transition-all duration-150 ${item.height}`} />
                <span className="text-[9px] text-zinc-500 mt-2 font-medium">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Next Up Stage & Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Next Up Stage Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Next Stage Goal</span>
            </div>
            
            <h4 className="text-base font-bold text-zinc-100 mb-1.5">{nextStage.title}</h4>
            <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">{nextStage.description}</p>
            
            <div className="mt-4 flex items-center gap-2">
              <span className="font-mono text-[10px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                {nextStage.duration}
              </span>
              <span className="text-[10px] text-zinc-500">
                Checkpoints: {nextStage.subtopics?.length || 0} tasks
              </span>
            </div>
          </div>

          <button
            onClick={() => setScreen('roadmap')}
            className="mt-6 w-full py-2 rounded-lg text-xs font-semibold bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-zinc-300 cursor-pointer transition-colors flex items-center justify-center gap-2"
          >
            <span>Resume Roadmap</span>
            <Icons.ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Achievements Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-3">Achievements</h3>
            
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((ach) => {
                const IconComponent = Icons[ach.icon] || Icons.Award;
                
                return (
                  <div 
                    key={ach.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border transition-all ${
                      ach.unlocked 
                        ? "border-zinc-700 bg-zinc-800/30 text-zinc-100" 
                        : "border-zinc-800/30 bg-zinc-950/20 opacity-30 text-zinc-600"
                    }`}
                  >
                    <div className={`p-1.5 rounded flex-shrink-0 ${
                      ach.unlocked 
                        ? "bg-zinc-800 text-indigo-400"
                        : "bg-zinc-900 text-zinc-600"
                    }`}>
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>
                    
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold truncate leading-none mb-1">{ach.name}</p>
                      <p className="text-[9px] text-zinc-500 leading-snug line-clamp-2">{ach.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
