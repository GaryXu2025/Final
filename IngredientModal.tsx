
import React from 'react';
import { Ingredient } from '../types';

interface IngredientModalProps {
  ingredient: Ingredient | null;
  onClose: () => void;
}

const IngredientModal: React.FC<IngredientModalProps> = ({ ingredient, onClose }) => {
  if (!ingredient) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all">
        <div className="bg-teal-900 p-6 text-white flex justify-between items-center">
          <h3 className="text-xl font-bold font-serif-zh">{ingredient.name}</h3>
          <button onClick={onClose} className="hover:text-teal-200 transition-colors">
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
            <a 
              href={ingredient.shopUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-xl text-center transition-all flex items-center justify-center gap-2"
            >
              <span>在京东搜索购买</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <button 
              onClick={onClose}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-6 rounded-xl text-center transition-all"
            >
              关闭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientModal;
