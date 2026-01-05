
import React, { useState, useMemo } from 'react';
import { HEALTH_DATA } from './data';
import { Category, HealthIssue, Ingredient, AgeGroup } from './types';

// --- 子组件 1: 药材详情弹窗 ---
const IngredientModal: React.FC<{ ingredient: Ingredient | null; onClose: () => void }> = ({ ingredient, onClose }) => {
  if (!ingredient) return null;
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-teal-900 p-6 text-white flex justify-between items-center">
          <h3 className="text-xl font-bold font-serif-zh">{ingredient.name}</h3>
          <button onClick={onClose} className="hover:text-teal-200 transition-colors p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-8">
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-teal-700 uppercase tracking-wider mb-2">药性归经</h4>
            <p className="text-slate-700 leading-relaxed">{ingredient.property}</p>
          </div>
          <div className="mb-8">
            <h4 className="text-sm font-semibold text-teal-700 uppercase tracking-wider mb-2">功能主治</h4>
            <p className="text-slate-700 leading-relaxed">{ingredient.function}</p>
          </div>
          <div className="flex flex-col gap-3">
            <a href={ingredient.shopUrl} target="_blank" rel="noopener noreferrer" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-xl text-center transition-all flex items-center justify-center gap-2">
              <span>在京东搜索购买</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
            <button onClick={onClose} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-6 rounded-xl text-center">关闭</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 子组件 2: 问题详情侧边栏 ---
const IssueDetail: React.FC<{ issue: HealthIssue; onClose: () => void; onIngredientClick: (ing: Ingredient) => void }> = ({ issue, onClose, onIngredientClick }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex justify-end">
      <div className="bg-white w-full max-w-2xl h-full overflow-y-auto shadow-2xl animate-slide-left p-6 md:p-12 relative">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100 hover:bg-slate-200 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className="mb-4">
          <span className="bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">{issue.category}</span>
          <span className="ml-2 bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">{issue.ageGroup}</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold font-serif-zh text-slate-900 mb-6">{issue.title}</h2>
        <div className="bg-amber-50 rounded-2xl p-6 mb-8 border border-amber-100">
          <h3 className="text-lg font-bold text-amber-900 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
            通俗理解
          </h3>
          <p className="text-slate-700 leading-relaxed text-lg">{issue.description}</p>
        </div>
        <div className="mb-10">
          <h3 className="text-xl font-bold text-slate-800 mb-4 border-l-4 border-teal-600 pl-3">典型表现</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {issue.symptoms.map((s, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-600 bg-slate-50 px-4 py-2 rounded-lg">
                <span className="text-teal-500">●</span> {s}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-6 border-l-4 border-teal-600 pl-3">养生方案</h3>
          <div className="space-y-8">
            {issue.solutions.map((sol, idx) => (
              <div key={idx} className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-6 py-4 flex items-center justify-between border-b border-slate-100">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${sol.type === '食补' ? 'bg-orange-100 text-orange-700' : sol.type === '锻炼' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>{sol.type}</span>
                  <h4 className="text-lg font-bold text-slate-800 flex-1 ml-3">{sol.title}</h4>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">{sol.content}</p>
                  {sol.recipe && (
                    <div className="bg-teal-50/50 rounded-xl p-5 mt-4">
                      <div className="mb-4">
                        <span className="text-sm font-bold text-teal-800 mb-2 block">【材料配方】</span>
                        <div className="flex flex-wrap gap-2">
                          {sol.recipe.ingredients.map((ing, iIdx) => {
                            const detail = HEALTH_DATA.ingredients[ing.ingredientId];
                            return (
                              <button key={iIdx} onClick={() => detail && onIngredientClick(detail)} className="bg-white hover:bg-teal-100 border border-teal-200 text-teal-900 px-3 py-1 rounded-full text-sm transition-all flex items-center gap-1 group">
                                <span className="font-bold">{detail?.name || ing.ingredientId}</span>
                                <span className="text-teal-600/70 text-xs">{ing.amount}</span>
                                <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-bold text-teal-800 mb-2 block">【制作方法】</span>
                        <p className="text-teal-900 text-sm leading-relaxed">{sol.recipe.method}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 text-center text-slate-400 text-xs italic pb-10">注：本平台提供建议仅供参考，不作为医疗诊断依据。严重不适请咨询专业医师。</div>
      </div>
    </div>
  );
};

// --- 主程序: App ---
const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | '全部'>('全部');
  const [selectedAge, setSelectedAge] = useState<AgeGroup | '全部'>('全部');
  const [selectedIssue, setSelectedIssue] = useState<HealthIssue | null>(null);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);

  const filteredIssues = useMemo(() => {
    return HEALTH_DATA.issues.filter(issue => {
      const catMatch = selectedCategory === '全部' || issue.category === selectedCategory;
      const ageMatch = selectedAge === '全部' || issue.ageGroup === selectedAge;
      return catMatch && ageMatch;
    });
  }, [selectedCategory, selectedAge]);

  return (
    <div className="min-h-screen pb-20 select-none">
      <header className="bg-teal-900 text-white pt-12 pb-10 px-6 shadow-xl relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-3xl font-bold font-serif-zh mb-2 tracking-tight">
            御龙堂 <span className="font-normal text-teal-400/80 text-xl">男性养生</span>
          </h1>
          <p className="text-teal-100/60 text-sm leading-relaxed">专注成年男性全生命周期健康。</p>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z" /></svg>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg p-5 mb-6 border border-slate-100">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">年龄阶段</label>
              <div className="flex overflow-x-auto gap-2 pb-2 no-scrollbar">
                {['全部', ...Object.values(AgeGroup)].map(age => (
                  <button key={age} onClick={() => setSelectedAge(age as any)} className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${selectedAge === age ? 'bg-teal-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 active:bg-slate-200'}`}>{age.split(' ')[0]}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">健康分类</label>
              <div className="flex overflow-x-auto gap-2 pb-2 no-scrollbar">
                {['全部', ...HEALTH_DATA.categories].map(cat => (
                  <button key={cat} onClick={() => setSelectedCategory(cat as any)} className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-teal-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 active:bg-slate-200'}`}>{cat}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {filteredIssues.length > 0 ? (
            filteredIssues.map(issue => (
              <div key={issue.id} onClick={() => setSelectedIssue(issue)} className="bg-white rounded-xl p-5 shadow-sm active:scale-95 border border-slate-100 transition-all duration-200 cursor-pointer group flex flex-col ring-1 ring-slate-200/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-teal-50 text-teal-700 text-[10px] font-bold px-2 py-0.5 rounded-full">{issue.category}</span>
                  <span className="text-slate-400 text-[10px] font-medium">{issue.ageGroup.split(' ')[0]}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">{issue.title}</h3>
                <p className="text-slate-500 text-xs line-clamp-2">{issue.description}</p>
                <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-teal-600 font-bold text-[10px] uppercase tracking-wider">
                  <span>查看详情方案</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            ))
          ) : (
            <div className="py-10 text-center bg-white rounded-xl border border-dashed border-slate-200"><p className="text-slate-400 text-sm">暂无匹配项目</p></div>
          )}
        </div>
      </main>

      {selectedIssue && (
        <IssueDetail issue={selectedIssue} onClose={() => setSelectedIssue(null)} onIngredientClick={(ing) => setSelectedIngredient(ing)} />
      )}
      {selectedIngredient && (
        <IngredientModal ingredient={selectedIngredient} onClose={() => setSelectedIngredient(null)} />
      )}
    </div>
  );
};

export default App;
