import React from "react";

const Header: React.FC = () => {
  return (
    <header className="w-full py-5 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-40 transition-all duration-300 supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 relative">
          
          {/* Branding - Right side (Start in RTL) */}
          <div className="flex items-center gap-3 z-10 select-none">
             <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center transform rotate-3">
                <span className="text-white font-black text-lg leading-none -rotate-3">بـ</span>
             </div>
             <div className="flex flex-col items-start">
                <span className="font-black text-slate-800 text-lg leading-none tracking-wide">مركز بو جود</span>
                <span className="text-[10px] text-indigo-600 font-bold tracking-wider mt-1">للاستشارات البحثية</span>
             </div>
          </div>

          {/* Centered Title */}
          <div className="text-center w-full md:absolute md:left-0 md:right-0 md:mx-auto pointer-events-none">
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight pointer-events-auto drop-shadow-sm">
              نظام المواءمة النظرية الذكي
            </h1>
          </div>
          
        </div>
      </div>
    </header>
  );
};

export default Header;