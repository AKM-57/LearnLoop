import React from 'react';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default function Header({ currentTopic, currentScreen, onBack }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 text-primary purple-glow-sm">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="flex items-center gap-2 text-sm md:text-base font-semibold">
          <span className="font-serif text-lg tracking-wide text-foreground">LearnLoop</span>
          {currentTopic && (
            <>
              <span className="text-muted-foreground font-light">/</span>
              <span className="text-primary truncate max-w-[180px] md:max-w-none font-medium">{currentTopic.title}</span>
            </>
          )}
        </div>
      </div>
      
      {currentScreen !== 'topic-select' && onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium border border-border bg-card/50 hover:bg-secondary/60 text-muted-foreground hover:text-foreground transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{currentScreen === 'quiz' ? 'Back to Roadmap' : 'Change Topic'}</span>
        </button>
      )}
    </header>
  );
}
