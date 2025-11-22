
import React from "react";
import { Report, Theory, AcademicLevel } from "../types";
import { RefreshCw, FileText, Layers, Download } from "lucide-react";

interface StepReportProps {
  report: Report;
  theory: Theory;
  title: string;
  level: AcademicLevel;
  onReset: () => void;
}

declare global {
  interface Window {
    html2pdf: any;
  }
}

const StepReport: React.FC<StepReportProps> = ({ report, theory, title, level, onReset }) => {
  
  const handleExportPDF = () => {
    const element = document.getElementById('report-content');
    if (!element || !window.html2pdf) return;

    const opt = {
      margin: [10, 10, 10, 10],
      filename: `report-${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    window.html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="w-full max-w-5xl mx-auto animate-in fade-in duration-700 pb-10">
      
      {/* Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-3">
            <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                <FileText className="w-6 h-6"/>
            </div>
            التقرير النهائي للمواءمة
        </h2>
        <div className="flex gap-3 w-full md:w-auto">
           <button
            onClick={handleExportPDF}
            className="flex-1 md:flex-none justify-center px-5 py-3 bg-slate-900 text-white hover:bg-slate-800 rounded-xl flex items-center gap-2 transition-all text-sm font-bold shadow-lg shadow-slate-200"
          >
            <Download className="w-4 h-4" />
            تصدير PDF
          </button>
          <button
            onClick={onReset}
            className="flex-1 md:flex-none justify-center px-5 py-3 text-slate-600 hover:bg-slate-50 hover:text-indigo-600 border border-transparent hover:border-slate-200 rounded-xl flex items-center gap-2 transition-all text-sm font-bold"
          >
            <RefreshCw className="w-4 h-4" />
            بحث جديد
          </button>
        </div>
      </div>

      {/* Printable Area */}
      <div id="report-content" className="bg-white p-8 md:p-12 rounded-3xl shadow-card border border-slate-100 relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-500"></div>

        {/* Report Header */}
        <div className="mb-10 border-b border-slate-100 pb-8">
            <div className="flex justify-between items-start mb-4">
               <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {level}
               </span>
               <span className="text-slate-400 text-sm font-bold">
                 {new Date().toLocaleDateString('ar-BH', { year: 'numeric', month: 'long', day: 'numeric' })}
               </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight mb-4">
                {title}
            </h1>
            <div className="flex items-center gap-2 text-slate-600 font-bold">
                <Layers className="w-5 h-5 text-indigo-500" />
                <span>النظرية المعتمدة: <span className="text-indigo-700">{theory.name}</span></span>
            </div>
        </div>

        {/* Justification */}
        <div className="mb-12 break-inside-avoid">
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-r-4 border-indigo-500 pr-3">
                مبررات المواءمة النظرية
            </h3>
            <div className="text-slate-700 leading-8 text-lg text-justify">
                {report.theory_integration.split('\n\n').map((paragraph, index) => (
                    <p key={index} className={index > 0 ? "mt-8" : ""}>
                        {paragraph}
                    </p>
                ))}
            </div>
        </div>

        {/* Variables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 break-inside-avoid">
            <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
                <h4 className="text-green-800 font-bold mb-2 text-sm">المتغير المستقل</h4>
                <p className="text-green-900 font-bold text-lg">{report.independent_variable}</p>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
                <h4 className="text-red-800 font-bold mb-2 text-sm">المتغير التابع</h4>
                <p className="text-red-900 font-bold text-lg">{report.dependent_variable}</p>
            </div>
        </div>

        {/* Hypotheses */}
        <div className="break-inside-avoid">
             <h3 className="text-lg font-bold text-slate-900 mb-4 border-r-4 border-indigo-500 pr-3">
                فرضيات الدراسة المقترحة
            </h3>
            <ul className="space-y-4">
                {report.hypotheses.map((hypothesis, idx) => (
                    <li key={idx} className="flex gap-4 bg-slate-50 p-5 rounded-xl border border-slate-100">
                        <span className="flex-shrink-0 w-8 h-8 bg-white text-indigo-600 font-black rounded-full flex items-center justify-center border border-indigo-100 shadow-sm text-sm">
                            {idx + 1}
                        </span>
                        <p className="text-slate-700 font-medium leading-7 pt-0.5">
                            {hypothesis}
                        </p>
                    </li>
                ))}
            </ul>
        </div>

        {/* Footer for Report */}
        <div className="mt-12 pt-6 border-t border-slate-100 text-center">
             <p className="text-slate-400 text-sm font-medium">
                تم إنشاء هذا التقرير تلقائياً بواسطة نظام المواءمة النظرية الذكي عن طريق الذكاء الإصطناعي
             </p>
        </div>

      </div>
    </div>
  );
};

export default StepReport;
