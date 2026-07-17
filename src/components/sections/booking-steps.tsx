"use client";

import { Calendar, Building2, Smile } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";

const steps = [
  {
    icon: Calendar,
    number: "01",
    title: "احجز موعدًا",
    description:
      "اختر الوقت المناسب لك واحجز موعدك عبر الإنترنت أو عبر الاتصال المباشر بالعيادة.",
  },
  {
    icon: Building2,
    number: "02",
    title: "قم بزيارة العيادة",
    description:
      "قم بزيارة العيادة في الموعد المحدد واستقبل بفريق طبي متعاون ومحترف.",
  },
  {
    icon: Smile,
    number: "03",
    title: "احصل على ابتسامة جميلة",
    description:
      "نقدم لك أفضل خطة علاج مناسبة لاحتياجاتك للحصول على ابتسامة صحية وجميلة.",
  },
];

export function BookingSteps() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            خطوات الحجز
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            خطوات بسيطة <span className="text-primary">لابتسامتك</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            ثلاث خطوات فقط للحصول على ابتسامتك المثالية
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <AnimatedSection key={step.title} delay={i * 0.15}>
              <div className="text-center relative">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-md border border-border flex items-center justify-center mx-auto mb-6 relative z-10">
                  <step.icon className="w-9 h-9 text-primary" />
                </div>
                <span className="text-5xl font-bold text-primary/10 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-0 w-full">
                    <div className="w-full h-[2px] bg-primary/10 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 border-r-2 border-b-2 border-primary/30 rotate-45" />
                    </div>
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
