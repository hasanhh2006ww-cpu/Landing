"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";

export function BeforeAfter() {
  return (
    <section id="before-after" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            نتائج العلاج
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            قبل <span className="text-primary">وبعد</span> العلاج
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            شاهد نتائج حقيقية لمرضانا. رضا المرضى هو شرفنا.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-border shadow-sm">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2">علاج تسوس الأسنان والتجميل</h3>
                <p className="text-sm text-muted-foreground">
                  أسنان متضررة بالتسوس والتصبغات الشديدة قبل العلاج ←→ نفس الأسنان أصبحت نظيفة، بيضاء، وصحية بعد إزالة التسوس والعلاج التجميلي
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden bg-gradient-to-br from-red-50 to-orange-50 border border-red-100">
                  <div className="absolute top-4 right-4 bg-red-500/90 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm z-10">
                    قبل
                  </div>
                  <Image
                    src="/images/1.png"
                    alt="قبل العلاج - تقويم الأسنان"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100">
                  <div className="absolute top-4 right-4 bg-green-500/90 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm flex items-center gap-1 z-10">
                    <Sparkles className="w-3 h-3" />
                    بعد
                  </div>
                  <Image
                    src="/images/2.png"
                    alt="بعد العلاج - تقويم الأسنان"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              <p className="text-center text-xs text-muted-foreground mt-4">
                * صور توضيحية. النتائج الفعلية قد تختلف حسب حالة كل مريض.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
