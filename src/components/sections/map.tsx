"use client";

import { MapPin, Clock, Car } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";

export function MapSection() {
  return (
    <section id="map" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            موقعنا
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            زورونا في <span className="text-primary">عيادتنا</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نقع في قلب الرياض على شارع الملك فهد لسهولة الوصول
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=46.6653%2C24.7016%2C46.7053%2C24.7416&layer=mapnik&marker=24.7216%2C46.6853"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="موقع عيادة راشد للأسنان - شارع الملك فهد، الرياض"
                  className="w-full grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="bg-white rounded-2xl p-6 border border-border shadow-sm flex-1">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">العنوان</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    شارع الملك فهد
                    <br />
                    حي العليا
                    <br />
                    الرياض، المملكة العربية السعودية
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-border shadow-sm flex-1">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">ساعات العمل</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>السبت - الخميس</p>
                    <p className="font-medium text-foreground">9:00 ص - 9:00 م</p>
                    <p className="mt-2">الجمعة</p>
                    <p className="font-medium text-foreground">مغلق</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-border shadow-sm flex-1">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Car className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">كيف تصل إلينا</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    نقع على شارع الملك فهد الرئيسي. موقف مجاني متاح أمام العيادة.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
