
import React from 'react';
import { HealthIssue, Ingredient } from '../types';
import { HEALTH_DATA } from '../data';

interface IssueDetailProps {
  issue: HealthIssue;
  onClose: () => void;
  onIngredientClick: (ingredient: Ingredient) => void;
}

const IssueDetail: React.FC<IssueDetailProps> = ({ issue, onClose, onIngredientClick }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-40 flex justify-end">
      <div className="bg-white w-full max-w-2xl h-full overflow-y-auto shadow-2xl animate-slide-left p-6 md:p-12 relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100 hover:bg-slate-200 transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-4">
          <span className="bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            {issue.category}
          </span>
          <span className="ml-2 bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">
            {issue.ageGroup}
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold font-serif-zh text-slate-900 mb-6">{issue.title}</h2>
        
        <div className="bg-amber-50 rounded-2xl p-6 mb-8 border border-amber-100">
          <h3 className="text-lg font-bold text-amber-900 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            通俗理解
          </h3>
          <p className="text-slate-700 leading-relaxed text-lg">
            {issue.description}
          </p>
        </div>

        <div className="mb-10">
          <h3 className="text-xl font-bold text-slate-800 mb-4 border-l-4 border-teal-600 pl-3">典型表现</h3>
          <div className="grid grid-cols-2 gap-3">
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
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                    sol.type === '食补' ? 'bg-orange-100 text-orange-700' :
                    sol.type === '锻炼' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {sol.type}
                  </span>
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
                              <button 
                                key={iIdx}
                                onClick={() => detail && onIngredientClick(detail)}
                                className="bg-white hover:bg-teal-100 border border-teal-200 text-teal-900 px-3 py-1 rounded-full text-sm transition-all flex items-center gap-1 group"
                              >
                                <span className="font-bold">{detail?.name || ing.ingredientId}</span>
                                <span className="text-teal-600/70 text-xs">{ing.amount}</span>
                                <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                                </svg>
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

        <div className="mt-12 text-center text-slate-400 text-xs italic">
          注：本平台提供建议仅供参考，不作为医疗诊断依据。严重不适请咨询专业医师。
        </div>
      </div>
    </div>
  );
};

export default IssueDetail;
