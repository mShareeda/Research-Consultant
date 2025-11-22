import React, { useEffect, useRef } from "react";

interface MermaidProps {
  chart: string;
}

declare global {
  interface Window {
    mermaid: any;
  }
}

const Mermaid: React.FC<MermaidProps> = ({ chart }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.mermaid) {
      window.mermaid.initialize({
        startOnLoad: true,
        theme: "base",
        securityLevel: "loose",
        fontFamily: "Cairo",
        flowchart: {
          curve: "basis",
          padding: 20,
        }
      });
      
      if (ref.current) {
         // Create a unique ID for the rendering process
         const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
         ref.current.innerHTML = `<div class="mermaid" id="${id}">${chart}</div>`;
         
         // Trigger mermaid processing manually
         try {
           window.mermaid.init(undefined, `#${id}`);
         } catch (e) {
           console.error("Mermaid rendering error", e);
         }
      }
    }
  }, [chart]);

  return <div ref={ref} className="w-full flex justify-center py-4 overflow-visible" />;
};

export default Mermaid;