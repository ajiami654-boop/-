
import React, { useState, useMemo } from 'react';
import { Plugin, Category, ViewMode } from './types';
import { PLUGINS, CATEGORIES } from './constants';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [installedPlugins, setInstalledPlugins] = useState<Set<string>>(new Set());

  const toggleInstall = (id: string) => {
    setInstalledPlugins(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredPlugins = useMemo(() => {
    return PLUGINS.filter(plugin => {
      const matchesCategory = selectedCategory === 'All' || plugin.category === selectedCategory;
      const matchesSearch = plugin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          plugin.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPlugins = useMemo(() => {
    return filteredPlugins.filter(p => p.isFeatured);
  }, [filteredPlugins]);

  const trendingPlugins = useMemo(() => {
    return filteredPlugins.filter(p => !p.isFeatured);
  }, [filteredPlugins]);

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-solid border-b-border-dark bg-background-dark/95 backdrop-blur-sm px-4 py-3 md:px-10">
        <div className="flex items-center gap-4 text-white">
          <div className="size-8 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined !text-[32px]">extension</span>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">PluginMarket</h2>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-9">
            <a className="text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Explore</a>
            <a className="text-slate-400 text-sm font-medium leading-normal hover:text-white transition-colors" href="#">Installed</a>
            <a className="text-slate-400 text-sm font-medium leading-normal hover:text-white transition-colors" href="#">Updates</a>
          </div>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-blue-600 transition-colors">
            <span className="truncate">Developer Console</span>
          </button>
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full size-10 border border-border-dark cursor-pointer" 
            style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuC-P5sG9jahquK8IRDRWhyjfeeFff_G49LT4kZMW7Uy1KVxOqh0kVyCpYud0qt3p_iV-3Z4a8h2VXIWK0dQCjYwYNwwPmFhPEfgEZ4lgiVQfjla0vR_YQh12vd24SVG-JozXLhTeqn778OmRz7P7OAT4o4Cki117VZ7aV25J0TkTjIPTMypc4f3VSoKpKXv0L0UOXRYuvrWMrCKKh02u5GHmSpyKp-ghPfadCobQKp_w0Q9KnpgmSxpPGRbCGhqEFhepOTuBD3Gk4k")` }}
          />
        </div>

        {/* Mobile Menu Icon */}
        <div className="flex md:hidden items-center gap-4">
          <button className="text-white p-1">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center w-full">
        <div className="layout-content-container flex flex-col max-w-[1200px] w-full flex-1 px-4 md:px-10 pb-10">
          
          {/* Hero Section */}
          <div className="py-8">
            <div 
              className="flex flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-8 md:min-h-[360px] relative overflow-hidden" 
              style={{ 
                backgroundImage: `linear-gradient(rgba(17, 20, 24, 0.8) 0%, rgba(17, 20, 24, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA43eofmgWuXcHhH-PhFO0Q9e5soAKM1AqctWAmuNfY_zQsVHSlBk4zGtRR-lOrv882Psl6t1jswEm0oqJgNADh8T84TBPZ0gfMBplik9jUjiPWuubQ-Ae8tD5V4ziwo1er05PXFv_8pMEYEGb9UDWHeiDAmJyGaKhWOh--1tCQp7e8aFswF-Z3EtdweLez4k4UTOWUb25tENYPHF7qmpCt-Gg2upLVvRJd33D52EKWmmOqGd3if9uHhcgJR_zfTUwieYmYC3Z30C0")` 
              }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
              <div className="flex flex-col gap-3 text-center relative z-10 max-w-2xl">
                <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl">
                  Discover tools to power your workflow
                </h1>
                <h2 className="text-slate-300 text-sm font-normal leading-normal md:text-lg">
                  Find plugins to extend your capabilities, automate tasks, and boost productivity.
                </h2>
              </div>
              
              <div className="flex flex-col h-12 w-full max-w-[560px] relative z-10 md:h-14 mt-4 group">
                <div className="flex w-full flex-1 items-stretch rounded-lg h-full shadow-lg shadow-black/20">
                  <div className="text-slate-400 flex border border-border-dark bg-surface-dark items-center justify-center pl-4 rounded-l-lg border-r-0 group-focus-within:border-primary group-focus-within:text-primary transition-colors">
                    <span className="material-symbols-outlined">search</span>
                  </div>
                  <input 
                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-border-dark bg-surface-dark focus:border-primary h-full placeholder:text-slate-500 px-3 rounded-l-none border-l-0 pr-20 text-sm md:text-base font-normal leading-normal transition-colors" 
                    placeholder="Search for plugins, tools, or integrations..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="absolute right-1 top-1 bottom-1">
                    <button className="flex h-full cursor-pointer items-center justify-center rounded-md px-4 bg-primary text-white text-sm font-bold leading-normal hover:bg-blue-600 transition-colors">
                      Search
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-3 py-4 overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden mask-linear-fade">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 transition-all ${
                  selectedCategory === cat 
                    ? 'bg-primary text-white font-bold scale-105 shadow-md shadow-primary/20' 
                    : 'bg-surface-dark border border-border-dark text-slate-300 font-medium hover:bg-border-dark hover:text-white'
                }`}
              >
                <p className="text-sm leading-normal">{cat}</p>
              </button>
            ))}
          </div>

          {/* Featured / Editor's Choice */}
          {featuredPlugins.length > 0 && (
            <div className="pt-6 pb-2">
              <div className="flex items-center justify-between px-1 pb-4">
                <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] flex items-center gap-2">
                  <span className="material-symbols-outlined text-yellow-500 fill">stars</span>
                  Editor's Choice
                </h2>
                <a className="text-primary text-sm font-semibold hover:underline" href="#">View all</a>
              </div>
              <div className="flex overflow-x-auto gap-4 pb-4 [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x">
                {featuredPlugins.map((p) => (
                  <div key={p.id} className="flex-none w-[300px] md:w-[380px] snap-center rounded-xl bg-surface-dark border border-border-dark overflow-hidden group hover:border-primary/50 transition-all duration-300">
                    <div 
                      className="w-full aspect-[2/1] bg-center bg-cover relative" 
                      style={{ backgroundImage: `url("${p.imageUrl}")` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent opacity-90"></div>
                      <div className="absolute bottom-4 left-4 right-4 flex items-end gap-3">
                        <div className="size-12 rounded-lg bg-black/30 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-lg group-hover:scale-110 transition-transform">
                          <span className="material-symbols-outlined text-white">{p.icon}</span>
                        </div>
                        <div>
                          <p className="text-white font-bold text-lg drop-shadow-md">{p.name}</p>
                          <div className="flex items-center gap-1 text-yellow-400 text-xs">
                            <span className="material-symbols-outlined text-[14px] fill">star</span>
                            <span className="font-medium">{p.rating}</span>
                            <span className="text-slate-400 ml-1">({p.reviews} reviews)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 flex flex-col gap-3">
                      <p className="text-slate-300 text-sm line-clamp-2 h-10">{p.description}</p>
                      <button 
                        onClick={() => toggleInstall(p.id)}
                        className={`w-full h-9 rounded-lg font-semibold text-sm transition-all mt-auto ${
                          installedPlugins.has(p.id)
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                        }`}
                      >
                        {installedPlugins.has(p.id) ? 'Installed' : 'Install Plugin'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trending Plugins */}
          <div className="flex flex-col pt-6">
            <div className="flex items-center justify-between px-1 pb-4">
              <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Trending Plugins</h2>
              <div className="flex items-center gap-2 bg-surface-dark p-1 rounded-lg border border-border-dark">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-1 rounded transition-all ${viewMode === 'grid' ? 'text-white bg-border-dark shadow-sm' : 'text-slate-400 hover:text-white'}`}
                >
                  <span className="material-symbols-outlined text-[20px]">grid_view</span>
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-1 rounded transition-all ${viewMode === 'list' ? 'text-white bg-border-dark shadow-sm' : 'text-slate-400 hover:text-white'}`}
                >
                  <span className="material-symbols-outlined text-[20px]">view_list</span>
                </button>
              </div>
            </div>

            <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
              {trendingPlugins.length > 0 ? trendingPlugins.map((p) => (
                <div 
                  key={p.id} 
                  className={`group flex rounded-xl bg-surface-dark border border-border-dark hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 ${
                    viewMode === 'grid' ? 'flex-col p-4 gap-4' : 'flex-row p-3 gap-6 items-center'
                  }`}
                >
                  <div className={`flex shrink-0 ${viewMode === 'grid' ? 'items-start justify-between' : 'items-center gap-4'}`}>
                    <div className={`size-12 rounded-xl flex items-center justify-center border group-hover:scale-110 transition-transform ${p.iconBgColor}`}>
                      <span className="material-symbols-outlined">{p.icon}</span>
                    </div>
                    {viewMode === 'grid' && (
                      <div className="flex items-center gap-1 text-xs font-medium text-slate-400 bg-background-dark px-2 py-1 rounded-full">
                        <span className="material-symbols-outlined text-[14px]">download</span>
                        {p.downloads}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-white text-base font-bold leading-tight mb-1 group-hover:text-primary transition-colors">
                      {p.name}
                    </h3>
                    <p className={`text-slate-400 text-sm leading-normal ${viewMode === 'grid' ? 'line-clamp-2 h-10' : 'line-clamp-1'}`}>
                      {p.description}
                    </p>
                  </div>

                  <div className={`flex items-center gap-2 ${viewMode === 'grid' ? 'mt-auto pt-2 border-t border-border-dark/50' : 'w-48 justify-end'}`}>
                    <div className="flex items-center gap-1 text-yellow-400 text-xs shrink-0">
                      <span className="material-symbols-outlined text-[14px] fill">star</span>
                      <span className="font-medium text-slate-200">{p.rating}</span>
                      {viewMode === 'list' && <span className="text-slate-500 ml-1">({p.downloads})</span>}
                    </div>
                    <div className="flex-1"></div>
                    <button 
                      onClick={() => toggleInstall(p.id)}
                      className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all shadow-sm ${
                        installedPlugins.has(p.id)
                          ? 'bg-green-500/10 text-green-400'
                          : 'bg-white text-black hover:bg-slate-200 active:scale-95'
                      }`}
                    >
                      {installedPlugins.has(p.id) ? 'Added' : 'Get'}
                    </button>
                  </div>
                </div>
              )) : (
                <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-500 gap-4">
                  <span className="material-symbols-outlined text-6xl">search_off</span>
                  <p className="text-lg">No plugins found matching your criteria</p>
                  <button onClick={() => {setSearchQuery(''); setSelectedCategory('All');}} className="text-primary hover:underline">Clear all filters</button>
                </div>
              )}
            </div>
          </div>

          {/* Load More */}
          <div className="flex justify-center py-8">
            <button className="flex items-center gap-2 rounded-lg border border-border-dark px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-surface-dark hover:border-primary active:scale-95">
              <span>Load more plugins</span>
              <span className="material-symbols-outlined text-[18px]">expand_more</span>
            </button>
          </div>

          {/* Footer */}
          <footer className="mt-10 border-t border-border-dark pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-sm">© 2023 PluginMarket Inc.</span>
              </div>
              <div className="flex gap-6">
                <a className="text-slate-400 hover:text-white text-sm transition-colors" href="#">Terms</a>
                <a className="text-slate-400 hover:text-white text-sm transition-colors" href="#">Privacy</a>
                <a className="text-slate-400 hover:text-white text-sm transition-colors" href="#">Support</a>
                <a className="text-slate-400 hover:text-white text-sm transition-colors font-semibold text-primary" href="#">Submit Plugin</a>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
