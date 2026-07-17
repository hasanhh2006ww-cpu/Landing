"use client";

import Image from "next/image";
import {
  Sparkles,
  Shield,
  Wrench,
  Smile,
  Syringe,
  Paintbrush,
} from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";

const services = [
  {
    icon: Sparkles,
    title: "تنظيف الأسنان",
    description:
      "تنظيف احترافي عميق للأسنان لإزالة الجير والبلاك والتصبغات للحصول على ابتسامة نقية.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
    imageAlt: "جلسة تنظيف أسنان احترافية في عيادة أسنان",
  },
  {
    icon: Smile,
    title: "تبييض الأسنان",
    description:
      "تبييض متقدم بتقنية الليزر للحصول على أسنان بيضاء مشرقة في جلسة واحدة فقط.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80",
    imageAlt: "تبييض الأسنان بابتسامة بيضاء مشرقة",
  },
  {
    icon: Shield,
    title: "زراعة الأسنان",
    description:
      "زراعة أسنان بتقنية حديثة ودقيقة باستخدام أفضل المواد العالمية لنتائج دائمة.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
    imageAlt: "إجراء زراعة أسنان بأجهزة طبية متطورة",
  },
  {
    icon: Wrench,
    title: "تقويم الأسنان",
    description:
      "تقويم أسنان معدني أو شفاف لتصحيح اعوجاج الأسنان والحصول على ابتسامة متناسقة.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
    imageAlt: "تقويم الأسنان لتصحيح اعوجاج الأسنان",
  },
  {
    icon: Syringe,
    title: "علاج العصب",
    description:
      "علاج عصب دقيق ومتقدم بتقنية الميكروسكوب لإزالة الالتهاب بأقل ألم ممكن.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
    imageAlt: "طبيب أسنان يقوم بإجراء علاج عصب دقيق",
  },
  {
    icon: Paintbrush,
    title: "حشوات تجميلية",
    description:
      "حشوات تجميلية بتقنية الشفافية تتناسب مع لون أسنانك الطبيعية لابتسامة جذابة.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
    imageAlt: "حشوات تجميلية لأسنان جميلة وطبيعية",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            خدماتنا
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            خدمات طب الأسنان <span className="text-primary">المتكاملة</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نقدم مجموعة شاملة من خدمات طب الأسنان بأحدث التقنيات وأفضل المعايير العالمية
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 0.1}>
              <div className="group h-full bg-white rounded-2xl overflow-hidden border border-border hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 right-4 w-10 h-10 rounded-lg bg-white/90 flex items-center justify-center backdrop-blur-sm">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
