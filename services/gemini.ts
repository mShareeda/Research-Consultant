import { AcademicLevel, Theory, Report } from "../types";

// SMART SIMULATION ENGINE
// This replaces the external API with a local rule-based system
// to demonstrate functionality without API keys.

const SIMULATION_DELAY = 2000; // 2 seconds to simulate "thinking"

// Knowledge Base of Theories with Trigger Keywords
const THEORIES_DB = [
  {
    id: "tech",
    keywords: ["تكنولوجيا", "ذكاء", "تقنية", "إلكتروني", "رقمي", "حاسوب", "AI", "Technology", "Digital", "System", "نظام", "تطبيق"],
    theories: [
      {
        name: "نموذج قبول التكنولوجيا (TAM)",
        match_reason: "تعتبر هذه النظرية الأنسب لدراسة العوامل المؤثرة على قبول المستخدمين للتقنيات الحديثة، حيث تركز على الفائدة المدركة وسهولة الاستخدام كـمحددات رئيسية."
      },
      {
        name: "النظرية الموحدة لقبول واستخدام التكنولوجيا (UTAUT)",
        match_reason: "توفر إطاراً شاملاً يجمع بين عدة نماذج نظرية لفهم نوايا الاستخدام، وتناسب الدراسات التي تتناول تقنيات معقدة في بيئات مؤسسية."
      },
      {
        name: "نظرية انتشار المبتكرات (DOI)",
        match_reason: "تفسر كيف ولماذا وبأي معدل تنتشر الأفكار والتقنيات الجديدة عبر الثقافات، وهي ملائمة جداً لدراسة تبني الابتكارات الرقمية."
      }
    ]
  },
  {
    id: "mgmt",
    keywords: ["إدارة", "قيادة", "موظف", "أداء", "مؤسس", "استراتيج", "Management", "Leadership", "Employee", "Performance"],
    theories: [
      {
        name: "نظرية التبادل الاجتماعي (Social Exchange Theory)",
        match_reason: "تفسر العلاقات الاجتماعية والتفاعلية في بيئة العمل بناءً على ميزان التكلفة والعائد، مما يبرر العلاقة بين الممارسات الإدارية وسلوك الموظفين."
      },
      {
        name: "نظرية الموارد (RBV)",
        match_reason: "تركز على الموارد الداخلية للمنظمة كمصدر للميزة التنافسية، وتناسب الدراسات التي تربط بين القدرات التنظيمية والأداء المؤسسي."
      },
      {
        name: "نظرية تحديد الهدف (Goal Setting Theory)",
        match_reason: "تشرح العلاقة بين الأهداف الواضحة والأداء الوظيفي، وهي مثالية للدراسات المتعلقة بالإنتاجية وتحفيز الموظفين."
      }
    ]
  },
  {
    id: "psych",
    keywords: ["سلوك", "نفسي", "اجتماع", "قلق", "رضا", "Behavior", "Psychology", "Satisfaction"],
    theories: [
      {
        name: "نظرية السلوك المخطط (TPB)",
        match_reason: "تعد إطاراً عاماً قوياً للتنبؤ بالسلوك البشري بناءً على النوايا، المواقف، والضغوط الاجتماعية، وتصلح لمختلف السياقات السلوكية."
      },
      {
        name: "نظرية التنافر المعرفي (Cognitive Dissonance)",
        match_reason: "تفسر حالة التوتر العقلي الناتجة عن تبني معتقدات متضاربة، وتناسب الدراسات التي تبحث في تغيير الاتجاهات."
      },
      {
        name: "نظرية هرم الاحتياجات (Maslow)",
        match_reason: "تفسر الدوافع البشرية بناءً على تدرج الحاجات، وهي أساسية لفهم الرضا الوظيفي والدوافع الشخصية."
      }
    ]
  }
];

// Fallback Theories if no keywords match
const DEFAULT_THEORIES = [
  {
    name: "نظرية النظم (Systems Theory)",
    match_reason: "تنظر للمؤسسة أو الظاهرة ككل متكامل، وتناسب الدراسات التحليلية التي تبحث في التفاعلات المعقدة بين المتغيرات المختلفة."
  },
  {
    name: "النظرية الموقفية (Contingency Theory)",
    match_reason: "تؤكد على أنه لا توجد طريقة واحدة مثلى للإدارة أو التنظيم، بل يعتمد الأمر على الظروف الموقفية المحيطة."
  },
  {
    name: "النطرية البنائية الوظيفية",
    match_reason: "تركز على البنى الاجتماعية وكيفية أداء وظائفها للحفاظ على استقرار المجتمع، وتناسب الدراسات الاجتماعية التربوية."
  }
];

export const getTheorySuggestions = async (
  title: string,
  level: AcademicLevel
): Promise<Theory[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerTitle = title.toLowerCase();
      
      // Find matching category based on keywords
      const matchedCategory = THEORIES_DB.find(cat => 
        cat.keywords.some(k => lowerTitle.includes(k.toLowerCase()))
      );

      const theories = matchedCategory ? matchedCategory.theories : DEFAULT_THEORIES;
      resolve(theories);
    }, SIMULATION_DELAY);
  });
};

export const getFinalReport = async (
  title: string,
  level: AcademicLevel,
  theory: Theory
): Promise<Report> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 1. Try to parse variables from the title using common Arabic linguistic markers
      // This is a heuristic rule-based extraction
      let iv = "المتغير المستقل";
      let dv = "المتغير التابع";

      const titleClean = title.replace(/[.,؟]/g, "");
      
      if (titleClean.includes("أثر")) {
        // Pattern: أثر [IV] على [DV]
        const parts = titleClean.split("أثر");
        if (parts[1] && parts[1].includes("على")) {
          const subParts = parts[1].split("على");
          iv = subParts[0].trim();
          dv = subParts[1].trim();
        }
      } else if (titleClean.includes("علاقة")) {
        // Pattern: علاقة [IV] بـ [DV] or بين [IV] و [DV]
        if (titleClean.includes("بين")) {
             const parts = titleClean.split("بين");
             const subParts = parts[1].split("و");
             iv = subParts[0].trim();
             dv = subParts[1] ? subParts[1].trim() : "المتغير التابع";
        }
      } else if (titleClean.includes("دور")) {
         // Pattern: دور [IV] في [DV]
         const parts = titleClean.split("دور");
         if (parts[1] && parts[1].includes("في")) {
             const subParts = parts[1].split("في");
             iv = subParts[0].trim();
             dv = subParts[1].trim();
         }
      } else {
         // Fallback split
         const words = titleClean.split(" ");
         const mid = Math.floor(words.length / 2);
         iv = words.slice(0, mid).join(" ");
         dv = words.slice(mid).join(" ");
      }

      // Ensure variables aren't too long or empty
      if (iv.length < 3) iv = "المتغير المستقل (من العنوان)";
      if (dv.length < 3) dv = "المتغير التابع (من العنوان)";

      // 2. Construct Hypotheses
      const hypotheses = [
          `توجد علاقة ذات دلالة إحصائية عند مستوى دلالة (α ≤ 0.05) بين ${iv} و ${dv}.`,
          `يؤثر ${iv} تأثيراً إيجابياً مباشراً على ${dv} في ظل السياق المقترح للدراسة.`,
          `توجد فروق ذات دلالة إحصائية في آراء المبحوثين حول ${iv} تعزى للمتغيرات الديموغرافية.`,
          `يسهم ${iv} في تحسين مستوى ${dv} وفقاً لمنظور ${theory.name}.`
      ];

      // 3. Construct Justification (2 Paragraphs)
      const paragraph1 = `تعد ${theory.name} واحدة من الركائز الأساسية في الأدبيات العلمية الرصينة. قام بتطوير هذه النظرية وتأصيلها نخبة من العلماء البارزين في العقود الماضية، حيث انطلقت من فرضيات أساسية تسعى لتفسير الظواهر المعقدة من خلال تفكيكها إلى عناصر قابلة للقياس. تقوم الفلسفة الجوهرية للنظرية على فهم التفاعلات الديناميكية بين المدخلات والمخرجات ضمن سياق بيئي محدد، وقد أثبتت الدراسات التجريبية والتحليلية قوتها التفسيرية في العديد من السياقات المشابهة لهذا البحث، مما يجعلها قاعدة صلبة للانطلاق منها.`;
      
      const paragraph2 = `عند إسقاط هذه النظرية على عنوان دراستكم "${title}"، نجد توافقاً جوهرياً ومواءمة منطقية عالية. حيث يمكن اعتبار "${iv}" بمثابة المحرك الأساسي أو العامل المؤثر الذي تعالجه النظرية في مسلماتها، بينما يمثل "${dv}" النتيجة المستهدفة أو الاستجابة المتوقعة. توفر النظرية العدسة التحليلية المناسبة لتفسير الآلية التي ينتقل فيها التأثير بين هذين المتغيرين، مما يمنح الدراسة عمقاً تفسيرياً يتجاوز مجرد الرصد الإحصائي للعلاقة الظاهرية، ويسهم في سد الفجوة المعرفية المحددة.`;

      resolve({
        theory_integration: `${paragraph1}\n\n${paragraph2}`,
        independent_variable: iv,
        dependent_variable: dv,
        hypotheses: hypotheses
      });

    }, SIMULATION_DELAY + 1000);
  });
};