import React from "react";
import { Theory } from "../types";
import { CheckCircle2, ArrowRight, Lightbulb } from "lucide-react";

interface StepTheoriesProps {
  theories: Theory[];
  onSelect: (theory: Theory) => void;
  onBack: () => void;
}

const StepTheories: React.FC<StepTheoriesProps> = ({ theories, onSelect, onBack }) => {
  return (
    <div className="w-full space-y-8 animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex items-end justify-between border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">النظريات المقترحة</h2>
          <p className="text-slate-600 text-base">بناءً على تحليل عنوان دراستك، نوصي باعتماد أحد الأطر النظرية التالية:</p>
        </div>
        <button 
            onClick={onBack}
            className="hidden md:flex text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg items-center gap-2 text-sm font-bold transition-all"
        >
            <ArrowRight className="w-4 h-4" />
            تعديل العنوان
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {theories.map((theory, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover border border-slate-100 transition-all duration-300 flex flex-col group relative overflow-hidden"
          >
            {/* Decor element */}
            <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-indigo-400 to-indigo-600 opacity-80" />
            
            <div className="flex items-start gap-3 mb-4">
                <div className="bg-indigo-50 text-indigo-600 p-2 rounded-xl flex-shrink-0">
                    <Lightbulb className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 leading-tight pt-1">{theory.name}</h3>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl mb-6 flex-grow border border-slate-100">
               <p className="text-sm text-slate-700 leading-7 font-medium text-justify">
                 {theory.match_reason}
               </p>
            </div>
            
            <button
              onClick={() => onSelect(theory)}
              className="mt-auto w-full bg-white border-2 border-indigo-100 text-indigo-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group-hover:shadow-md"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>اعتماد النظرية</span>
            </button>
          </div>
        ))}
      </div>
      
      <div className="md:hidden flex justify-center pt-4">
          <button 
              onClick={onBack}
              className="text-slate-500 hover:text-indigo-600 text-sm font-bold flex items-center gap-2"
          >
              <ArrowRight className="w-4 h-4" />
              العودة للخطوة السابقة
          </button>
      </div>
    </div>
  );
};

export default StepTheories;