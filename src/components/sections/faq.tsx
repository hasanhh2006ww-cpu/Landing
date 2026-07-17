"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimatedSection } from "@/components/shared/animated-section";

const faqs = [
  {
    question: "كم تستغرق جلسة تنظيف الأسنان؟",
    answer:
      "تستغرق جلسة التنظيف العادي حوالي 30-45 دقيقة. يتضمن التنظيف إزالة الجير والبلاك ثم تلميع الأسنان. قد نوصي بجلسات متابعة حسب حالة أسنانك.",
  },
  {
    question: "هل زراعة الأسنان مؤلمة؟",
    answer:
      "لا، نستخدم تخدير موضعي أثناء عملية الزراعة لتضمن عدم الشعور بأي ألم. بعد العملية، قد تشعر ب дискومfort خفيف يمكن التحكم فيه بمسكنات بسيطة. معظم المرضى يعودون لأنشطتهم الطبيعية خلال 2-3 أيام.",
  },
  {
    question: "كم تستمر نتيجة تبييض الأسنان؟",
    answer:
      "تستمر نتيجة التبييض من 6 إلى 12 شهراً حسب عاداتك الغذائية واهتمامك بنظافة الأسنان. نوصي بتجنب الأطعمة الملونة لمدة 48 ساعة بعد التبييف للحصول على أفضل النتائج.",
  },
  {
    question: "ما هي تكلفة تقويم الأسنان؟",
    answer:
      "تختلف التكلفة حسب نوع التقويم (معدني، شفاف، أو lingual) ومدة العلاج المطلوبة. نقدم استشارة مجانية لتحديد الخطة العلاجية المناسبة والتكلفة الدقيقة.",
  },
  {
    question: "هل تقبلون التأمين الطبي؟",
    answer:
      "نعم، نتعامل مع معظم شركات التأمين الطبي في المملكة العربية السعودية. يرجى إحضار بطاقة التأمين الخاص بك عند الزيارة للاستفسار عن التغطية المتاحة.",
  },
  {
    question: "كم من الوقت يستغرق علاج العصب؟",
    answer:
      "عادة ما يتم علاج العصب في جلسة واحدة تستغرق من 60 إلى 90 دقيقة. في الحالات المعقدة قد نحتاج لجلسات إضافية. سنقوم بتقييم حالتك وتقديم خطة علاج مناسبة.",
  },
  {
    question: "هل أحتاج لموعد مراجعة بعد العلاج؟",
    answer:
      "نعم، نوصي بمواعيد متابعة دورية لضمان نجاح العلاج وصحة أسنانك طويلة المدى. سنقوم بتحديد جدول المتابعة المناسب لحالتك.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            الأسئلة الشائعة
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            هل لديك <span className="text-primary">سؤال</span>؟
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            إليك إجابات أكثر الأسئلة شيوعاً من مرضانا
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="max-w-3xl mx-auto">
            <Accordion className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="bg-secondary/30 rounded-xl px-6 border border-border"
                >
                  <AccordionTrigger className="text-right font-medium text-foreground hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
