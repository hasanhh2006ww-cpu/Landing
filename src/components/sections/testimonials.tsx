"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/shared/animated-section";

const testimonials = [
  {
    id: 1,
    name: "محمد العتيبي",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
    comment:
      "تجربة ممتازة في عيادة راشد. الدكتور أحمد محترف ومتعاون جداً. نتيجة تنظيف الأسنان كان رائع. أنصح الجميع بزيارته.",
  },
  {
    id: 2,
    name: "سارة الشمري",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
    comment:
      "أفضل طبيب أسنان زرعته. العيادة نظيفة جداً والفريق طبي متعاون. عملية الزراعة كانت بدون أي ألم. شكراً دكتور أحمد.",
  },
  {
    id: 3,
    name: "خالد المطيري",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    rating: 5,
    comment:
      "قمت بتقويم الأسنان عنده والنتيجة كانت مبهرة. أسعار معقولة وجودة عالية. العيادة مجهزة بأحدث الأجهزة.",
  },
  {
    id: 4,
    name: "نورة الحربي",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    rating: 5,
    comment:
      "ابنتي كانت تخاف من طبيب الأسنان لكن الدكتور أحمد تعامل معها بلطف شديد. الآن ابنتي تذهب للعيادة بسعادة. شكراً لكم.",
  },
  {
    id: 5,
    name: "عبدالله السبيعي",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    rating: 5,
    comment:
      "تجربة علاج العصب كانت ممتازة. الدكتور شرح لي كل خطوة قبل تنفيذها. لا أشعر بأي ألم بعد العلاج. عيادة ممتازة.",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            آراء المرضى
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ماذا يقول <span className="text-primary">مرضانا</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            رضاكم هو أغلى ما نملك. اقرأوا تجارب مرضانا الحقيقية
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div
            className="max-w-3xl mx-auto"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="relative bg-secondary/30 rounded-2xl p-8 md:p-10 border border-border">
              <Quote className="w-12 h-12 text-primary/20 absolute top-6 right-6" />

              <div className="text-center mb-6">
                <Image
                  src={testimonials[current].avatar}
                  alt={`صورة المريض ${testimonials[current].name}`}
                  width={80}
                  height={80}
                  className="w-16 h-16 rounded-full mx-auto mb-4 object-cover border-4 border-white shadow-md"
                />
                <h4 className="font-bold text-lg">{testimonials[current].name}</h4>
                <div className="flex justify-center gap-1 mt-2">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>

              <p className="text-center text-muted-foreground leading-relaxed text-lg italic">
                &ldquo;{testimonials[current].comment}&rdquo;
              </p>
            </div>

            <div className="flex items-center justify-center gap-4 mt-6">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={prev}
                className="rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      i === current
                        ? "bg-primary w-8"
                        : "bg-primary/20 hover:bg-primary/40"
                    }`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={next}
                className="rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
