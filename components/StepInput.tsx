import React, { useState } from "react";
import { AcademicLevel } from "../types";
import { ArrowLeft, Sparkles } from "lucide-react";

interface StepInputProps {
  onSubmit: (title: string, level: AcademicLevel) => void;
}

const StepInput: React.FC<StepInputProps> = ({ onSubmit }) => {
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState<AcademicLevel>(AcademicLevel.Master);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length > 5) {
      onSubmit(title, level);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl shadow-card border border-slate-100 p-8 md:p-10 animate-in slide-in-from-bottom-4 duration-500">
        <div className="mb-8 text-center md:text-right">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-3">بيانات الدراسة الأساسية</h2>
          <p className="text-slate-600 text-base leading-relaxed">
            أدخل عنوان بحثك لنقوم بتحليله واقتراح النظريات العلمية الأنسب التي تدعم متغيرات دراستك بناءً على مستواك الأكاديمي.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Academic Level Section */}
          <div>
            <label className="block text-base font-bold text-slate-800 mb-3">
              المستوى الأكاديمي
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {Object.values(AcademicLevel).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`relative px-4 py-4 rounded-2xl text-lg font-bold transition-all duration-200 flex items-center justify-center gap-1 ${
                    level === lvl
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 ring-2 ring-indigo-600 ring-offset-2"
                      : "bg-slate-50 text-slate-700 border border-slate-200 hover:bg-white hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Research Title Section */}
          <div>
            <label className="block text-base font-bold text-slate-800 mb-3">
              عنوان البحث المقترح
            </label>
            <div className="relative group">
                <textarea
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all min-h-[140px] text-right text-lg font-medium leading-relaxed resize-none"
                    placeholder="مثال: أثر استخدام تطبيقات الذكاء الاصطناعي التوليدي على الكفاءة البحثية لدى طلبة الدراسات العليا في مملكة البحرين..."
                    required
                />
                <div className="absolute bottom-4 left-4 text-xs font-bold text-slate-400 bg-slate-100/80 px-2 py-1 rounded-md">
                    {title.length} حرف
                </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={title.trim().length < 10}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold py-5 rounded-2xl shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-3 group text-xl"
          >
            <span>بدء التحليل الذكي</span>
            {title.trim().length >= 10 ? (
               <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
            ) : (
               <ArrowLeft className="w-6 h-6" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default StepInput;