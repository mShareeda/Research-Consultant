import React from "react";

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 mb-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 relative">
          
          {/* Branding - Right side (Start in RTL) */}
          <div className="flex flex-col items-start z-10">
             <span className="font-black text-slate-900 text-xl leading-tight">مركز بو جود</span>
             <span className="text-xs text-slate-500 font-bold">للاستشارات البحثية</span>
          </div>

          {/* Centered Title */}
          <div className="text-center w-full md:absolute md:left-0 md:right-0 md:mx-auto pointer-events-none">
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight pointer-events-auto">
              نظام المواءمة النظرية الذكي
            </h1>
          </div>
          
        </div>
      </div>
    </header>
  );
};

export default Header;