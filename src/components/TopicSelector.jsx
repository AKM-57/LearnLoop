import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { TOPICS } from '../data/topics';

const CATEGORY_MAP = {
  dsa: 'tech',
  webdev: 'tech',
  datascience: 'tech',
  ml: 'tech',
  aws: 'tech',
  cybersecurity: 'tech',
  mobile: 'tech',
  analytics: 'tech',
  devops: 'tech',
  blockchain: 'tech',
  uiux: 'creative',
  spanish: 'creative',
  writing: 'creative',
  marketing: 'business',
  pm: 'business'
};

export default function TopicSelector({ onSelectTopic }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Paths', icon: 'LayoutGrid' },
    { id: 'tech', name: 'Technology', icon: 'Cpu' },
    { id: 'business', name: 'Business & PM', icon: 'Briefcase' },
    { id: 'creative', name: 'Creative & Languages', icon: 'Sparkles' }
  ];

  const filteredTopics = TOPICS.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          topic.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const topicCategory = CATEGORY_MAP[topic.id] || 'tech';
    const matchesCategory = activeCategory === 'all' || topicCategory === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto px-6 py-10 flex flex-col items-center">
      
      {/* Title Header */}
      <div className="text-center max-w-xl mb-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-50 mb-3">
          Explore Learning Paths
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed">
          Select a structured curriculum below. Tap any pathway card to enter your dashboard and launch quizzes.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-8 flex flex-col gap-3 md:flex-row md:items-center justify-between shadow-sm">
        
        {/* Search */}
        <div className="relative flex-1">
          <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pathways (e.g. React, SQL...)"
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100 text-xs focus:border-zinc-700 outline-none transition-all placeholder-zinc-600"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-zinc-500 hover:text-zinc-300 cursor-pointer"
            >
              <Icons.X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap gap-1 bg-zinc-950 p-1 border border-zinc-800/80 rounded-lg">
          {categories.map((cat) => {
            const CatIcon = Icons[cat.icon] || Icons.LayoutGrid;
            const isActive = activeCategory === cat.id;
            
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                  isActive 
                    ? "bg-zinc-800 text-zinc-50 border border-zinc-700/50" 
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <CatIcon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Grid Layout Cards */}
      {filteredTopics.length > 0 ? (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTopics.map((topic) => {
            const IconComponent = Icons[topic.icon] || Icons.BookOpen;
            
            return (
              <div
                key={topic.id}
                onClick={() => onSelectTopic(topic)}
                className="group relative flex flex-col justify-between p-5 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-150 cursor-pointer shadow-sm"
              >
                <div className="flex items-start gap-3.5">
                  {/* Icon */}
                  <div className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded bg-zinc-800 border border-zinc-700/50 text-zinc-400 group-hover:text-indigo-400 group-hover:border-zinc-600 transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  
                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm md:text-base text-zinc-100 group-hover:text-zinc-50 transition-colors truncate">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                </div>
                
                {/* Card footer details */}
                <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-[10px] font-semibold text-zinc-500 group-hover:text-indigo-400 transition-colors">
                  <span className="font-mono uppercase tracking-wider text-zinc-600">
                    {CATEGORY_MAP[topic.id] === 'tech' ? 'Engineering' : CATEGORY_MAP[topic.id] === 'business' ? 'Business' : 'Creative'}
                  </span>
                  
                  <div className="flex items-center gap-1">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150">Select Path</span>
                    <Icons.ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty state */
        <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
          <Icons.FolderOpen className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
          <h3 className="text-sm font-semibold text-zinc-200">No pathways found</h3>
          <p className="text-xs text-zinc-500 mt-1">
            No pre-made paths match "{searchQuery}". Create a new custom path using the generator.
          </p>
        </div>
      )}
    </div>
  );
}
