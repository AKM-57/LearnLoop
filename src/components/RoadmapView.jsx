import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { getRoadmapForTopic } from '../data/roadmaps';

export default function RoadmapView({ 
  topic, 
  stageStatuses, 
  onStartQuiz, 
  onToggleStageStatus, 
  onToggleSubtopicCompleted, 
  completedSubtopics 
}) {
  const roadmap = getRoadmapForTopic(topic.id, topic.title);
  const [expandedStageId, setExpandedStageId] = useState(roadmap.stages[0]?.id || null);

  const toggleExpand = (stageId) => {
    setExpandedStageId(expandedStageId === stageId ? null : stageId);
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-6 py-8 relative animate-fade-in">
      
      {/* Header Info */}
      <div className="mb-8 text-center md:text-left">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-50">
          Learning Roadmap
        </h2>
        <p className="text-zinc-400 text-xs mt-1">
          Select and complete milestones to unlock subsequent stages and test your knowledge.
        </p>
      </div>

      {/* Connected Path Timeline Wrapper */}
      <div className="relative ml-4 md:ml-8 pl-8 md:pl-10 py-1 space-y-6">
        
        {/* Simple vertical gray line */}
        <div className="absolute left-[11px] md:left-[15px] top-4 bottom-4 w-[2px] bg-zinc-800 pointer-events-none z-0" />

        {roadmap.stages.map((stage, idx) => {
          const status = stageStatuses[stage.id] || (idx === 0 ? 'in-progress' : 'locked');
          const isExpanded = expandedStageId === stage.id;
          
          let borderClass = "border-zinc-800 bg-zinc-950 text-zinc-650";
          let nodeIcon = <Icons.Lock className="w-3 h-3 text-zinc-600" />;
          let titleColor = "text-zinc-500";

          if (status === 'completed') {
            borderClass = "border-emerald-500/30 bg-emerald-500/5 text-emerald-400";
            nodeIcon = <Icons.Check className="w-3 h-3 text-emerald-400" />;
            titleColor = "text-zinc-100 font-semibold";
          } else if (status === 'in-progress') {
            borderClass = "border-indigo-500 bg-indigo-500/10 text-indigo-400 ring-2 ring-indigo-500/20";
            nodeIcon = <Icons.Play className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />;
            titleColor = "text-zinc-50 font-bold";
          }

          const stageSubtopics = stage.subtopics || [];
          const completedCount = stageSubtopics.reduce((acc, sub) => {
            const key = `${stage.id}-${sub.title}`;
            return completedSubtopics[key] ? acc + 1 : acc;
          }, 0);
          const isAllSubtopicsChecked = stageSubtopics.length > 0 && completedCount === stageSubtopics.length;

          return (
            <div key={stage.id} className="relative group">
              
              {/* Circular Node Bullet */}
              <div 
                className={`absolute left-[-29px] md:left-[-39px] top-2.5 w-5 md:w-7 h-5 md:h-7 rounded-full flex items-center justify-center border transition-colors z-20 ${borderClass}`}
              >
                {nodeIcon}
              </div>

              {/* Node Card Box */}
              <div 
                className={`rounded-lg border transition-all duration-150 ${
                  isExpanded 
                    ? "border-zinc-700 bg-zinc-900" 
                    : status === 'locked'
                      ? "border-zinc-900 bg-zinc-950/40 opacity-40 cursor-not-allowed"
                      : "border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-750"
                }`}
              >
                {/* Summary Header */}
                <div 
                  onClick={() => status !== 'locked' && toggleExpand(stage.id)}
                  className={`p-4 flex items-center justify-between gap-3 select-none ${
                    status === 'locked' ? 'cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                      <span className="font-mono text-[9px] uppercase tracking-wider bg-zinc-950 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-500">
                        {stage.duration}
                      </span>
                      
                      {status === 'completed' && (
                        <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                          Completed
                        </span>
                      )}
                      {status === 'in-progress' && (
                        <span className="text-[9px] font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                          In Progress
                        </span>
                      )}
                      {status === 'locked' && (
                        <span className="text-[9px] font-medium text-zinc-600 bg-zinc-950 border border-zinc-900 px-2 py-0.5 rounded-full">
                          Locked
                        </span>
                      )}
                    </div>
                    
                    <h3 className={`text-sm md:text-base tracking-tight ${titleColor}`}>
                      {stage.title}
                    </h3>
                    
                    <p className="mt-1 text-xs text-zinc-400 line-clamp-1">
                      {stage.description}
                    </p>
                  </div>
                  
                  {status !== 'locked' && (
                    <div className="text-zinc-500 group-hover:text-zinc-300 transition-colors">
                      {isExpanded ? (
                        <Icons.ChevronUp className="w-4 h-4" />
                      ) : (
                        <Icons.ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  )}
                </div>

                {/* Expanded Details Drawer */}
                {isExpanded && status !== 'locked' && (
                  <div className="px-4 pb-5 pt-1 border-t border-zinc-800/80">
                    <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                      {stage.description}
                    </p>
                    
                    {/* Checklist */}
                    <div className="space-y-3 mb-5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                          Objectives Checklist ({completedCount}/{stageSubtopics.length})
                        </h4>
                        <span className="text-[9px] font-mono text-zinc-500 bg-zinc-950 px-1.5 py-0.5 rounded">
                          +100 XP per check
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {stageSubtopics.map((sub, sIdx) => {
                          const subKey = `${stage.id}-${sub.title}`;
                          const isDone = completedSubtopics[subKey];
                          
                          return (
                            <div 
                              key={sIdx}
                              onClick={() => onToggleSubtopicCompleted(subKey)}
                              className={`flex items-start gap-2.5 p-3 rounded-lg border transition-colors cursor-pointer ${
                                isDone 
                                  ? "border-emerald-500/10 bg-emerald-500/5 text-zinc-100" 
                                  : "border-zinc-800 bg-zinc-950/40 hover:bg-zinc-950/70 text-zinc-400 hover:text-zinc-200"
                              }`}
                            >
                              <div className="mt-0.5 flex-shrink-0">
                                {isDone ? (
                                  <Icons.CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                  <Icons.Square className="w-3.5 h-3.5 text-zinc-600" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className={`text-xs font-semibold ${isDone ? 'line-through text-zinc-500' : ''}`}>
                                  {sub.title}
                                </p>
                                <p className="text-[10px] text-zinc-500 leading-normal mt-0.5">
                                  {sub.desc}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800/80">
                      {status === 'in-progress' && (
                        <button
                          onClick={() => onToggleStageStatus(stage.id, 'completed')}
                          disabled={!isAllSubtopicsChecked}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                            isAllSubtopicsChecked 
                              ? "bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30 text-emerald-400" 
                              : "bg-zinc-950 border-zinc-800 text-zinc-600 opacity-60 cursor-not-allowed"
                          }`}
                        >
                          <Icons.BadgeCheck className="w-3.5 h-3.5" />
                          <span>Mark Completed</span>
                        </button>
                      )}
                      
                      {status === 'completed' && (
                        <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded flex items-center gap-1.5">
                          <Icons.Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Stage Cleared</span>
                        </span>
                      )}

                      <button
                        onClick={() => onStartQuiz(stage.id, stage.title)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded text-xs font-bold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
                      >
                        <Icons.GraduationCap className="w-3.5 h-3.5" />
                        <span>Take Quiz</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
