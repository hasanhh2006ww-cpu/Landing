"use client";

import Image from "next/image";
import { Award, GraduationCap, Clock, Heart } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";

const qualifications = [
  { icon: GraduationCap, label: "بكالوريوس طب الأسنان", detail: "جامعة الملك سعود" },
  { icon: Award, label: "ماجستير تقويم الأسنان", detail: "جامعة لندن" },
  { icon: Clock, label: "12+ سنة خبرة", detail: "في طب الأسنان التجميلي" },
  { icon: Heart, label: "+3000 مريض", detail: "تم علاجهم بنجاح" },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="right">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl -rotate-3 scale-95" />
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl border border-primary/10">
                <Image
                  src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80"
                  alt="د. أحمد الراشد - طبيب أسنان متخصص في عيادته"
                  width={800}
                  height={1000}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              نبذة عن الطبيب
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              د. أحمد الراشد
              <br />
              <span className="text-primary">طبيب أسنان متخصص</span>
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-8">
              طبيب أسنان متخصص بخبرة تزيد عن 12 عاماً في مجال طب الأسنان التجميلي
              والعلاجي. حاصل على ماجستير تقويم الأسنان من جامعة لندن، ويتميز
              باستخدام أحدث التقنيات والأجهزة الطبية لتقديم أفضل الخدمات لمرضاه.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {qualifications.map((q) => (
                <div
                  key={q.label}
                  className="flex items-start gap-3 p-4 rounded-xl bg-secondary/50"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <q.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{q.label}</p>
                    <p className="text-xs text-muted-foreground">{q.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
