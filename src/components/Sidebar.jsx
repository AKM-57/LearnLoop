import React from 'react';
import * as Icons from 'lucide-react';

export default function Sidebar({ 
  currentScreen, 
  setScreen, 
  selectedTopic, 
  userXp, 
  sidebarOpen, 
  setSidebarOpen,
  currentUser,
  onLogout
}) {
  const menuItems = [
    { id: 'topic-select', name: 'Explore Paths', icon: 'Compass', active: currentScreen === 'topic-select' },
    { 
      id: 'dashboard', 
      name: 'My Dashboard', 
      icon: 'LayoutDashboard', 
      active: currentScreen === 'dashboard' || currentScreen === 'quiz', 
      disabled: !selectedTopic 
    },
    { 
      id: 'roadmap', 
      name: 'Active Roadmap', 
      icon: 'GitFork', 
      active: currentScreen === 'roadmap', 
      disabled: !selectedTopic 
    },
    { id: 'generator', name: 'AI Path Generator', icon: 'Wand2', active: currentScreen === 'generator' }
  ];

  const currentLevel = Math.floor(userXp / 1000) + 1;
  const xpInCurrentLevel = userXp % 1000;
  const levelProgress = (xpInCurrentLevel / 1000) * 100;

  const handleNavClick = (menuId, disabled) => {
    if (disabled) return;
    setScreen(menuId);
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden transition-opacity"
        />
      )}

      <aside 
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 border-r border-zinc-800 bg-zinc-950 flex flex-col justify-between py-6 px-4 transition-transform duration-200 md:transform-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Top Branding Section */}
        <div>
          <div className="flex items-center justify-between px-2 mb-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-7 h-7 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                <Icons.Sparkles className="w-4 h-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-zinc-100">LearnLoop</span>
            </div>
            
            <button 
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-zinc-500 hover:text-zinc-300 p-1 rounded border border-zinc-800 bg-zinc-900 cursor-pointer"
            >
              <Icons.X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const IconComp = Icons[item.icon] || Icons.BookOpen;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id, item.disabled)}
                  disabled={item.disabled}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors group cursor-pointer ${
                    item.active 
                      ? "bg-zinc-800 text-zinc-50 border border-zinc-700/50" 
                      : item.disabled
                        ? "text-zinc-600 cursor-not-allowed opacity-50"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp className={`w-4 h-4 flex-shrink-0 ${
                      item.active 
                        ? "text-indigo-400" 
                        : "text-zinc-500 group-hover:text-zinc-300"
                    }`} />
                    <span>{item.name}</span>
                  </div>

                  {item.disabled && (
                    <Icons.Lock className="w-3 h-3 text-zinc-600" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile / XP Widget */}
        <div className="space-y-4">
          {/* XP & Level Panel */}
          <div className="p-3.5 rounded-lg border border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold text-zinc-400">Level {currentLevel}</span>
              <span className="text-[10px] font-mono text-zinc-500">{userXp} XP</span>
            </div>
            
            <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
          </div>

          {/* Active Goal shortcut */}
          {selectedTopic && (
            <div className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/50 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-wide">Active Goal</p>
                <p className="text-xs text-zinc-200 font-medium truncate mt-0.5">{selectedTopic.title}</p>
              </div>
              <button 
                onClick={() => setScreen('roadmap')}
                className="flex-shrink-0 p-1 rounded bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-zinc-300 cursor-pointer transition-colors"
                title="Resume learning"
              >
                <Icons.Play className="w-3 h-3 fill-zinc-300 text-zinc-300" />
              </button>
            </div>
          )}

          {/* User Profile & Log Out */}
          <div className="pt-3 border-t border-zinc-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
                <Icons.User className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-zinc-200 truncate">@{currentUser}</p>
              </div>
            </div>
            
            <button
              onClick={onLogout}
              className="p-1.5 rounded border border-zinc-800 bg-zinc-900/40 hover:bg-red-950/20 hover:border-red-900/30 text-zinc-500 hover:text-red-400 cursor-pointer transition-colors"
              title="Log out"
            >
              <Icons.LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
