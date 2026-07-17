"use client";

import { Shield, Users, Sparkles, BadgeDollarSign } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";

const reasons = [
  {
    icon: Shield,
    title: "أحدث الأجهزة الطبية",
    description:
      "نستخدم أحدث وأفضل الأجهزة الطبية العالمية لضمان دقة العلاج وراحة المريض.",
    gradient: "from-blue-500/10 to-cyan-500/10",
  },
  {
    icon: Users,
    title: "فريق متخصص",
    description:
      "فريق طبي مؤهل وذو خبرة واسعة في مختلف تخصصات طب الأسنان الحديثة.",
    gradient: "from-green-500/10 to-emerald-500/10",
  },
  {
    icon: Sparkles,
    title: "تعقيم كامل",
    description:
      "نتبع أعلى معايير التعقيم والنظافة لضمان سلامة صحتك وحماية من أي عدوى.",
    gradient: "from-purple-500/10 to-violet-500/10",
  },
  {
    icon: BadgeDollarSign,
    title: "أسعار مناسبة",
    description:
      "نقدم خدمات عالية الجودة بأسعار تنافسية ومناسبة مع خيارات دفع مرنة.",
    gradient: "from-amber-500/10 to-orange-500/10",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            لماذا تختارنا
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            السبب في اختيار <span className="text-primary">عيادة راشد</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نلتزم بأعلى معايير الجودة والرعاية لضمان رضا مرضانا وتحقيق أفضل النتائج
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <AnimatedSection key={reason.title} delay={i * 0.1}>
              <div className="text-center h-full bg-secondary/30 rounded-2xl p-8 border border-border hover:bg-secondary/50 transition-all duration-300">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${reason.gradient} flex items-center justify-center mx-auto mb-5`}
                >
                  <reason.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-3">{reason.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
