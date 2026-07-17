"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Calendar, CheckCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

const stats = [
  { icon: CheckCircle, text: "أكثر من 12 سنة خبرة" },
  { icon: CheckCircle, text: "أكثر من 3000 مريض" },
  { icon: CheckCircle, text: "أحدث أجهزة الأسنان" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-bl from-primary/5 via-background to-accent/30"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/40 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              عيادة راشد للأسنان
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              ابتسامة صحية
              <br />
              <span className="text-primary">تبدأ من هنا</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
              في عيادة راشد للأسنان، نقدم لكم أفضل خدمات طب الأسنان بأحدث التقنيات
              والأجهزة الطبية الحديثة. صحة أسنانك هي أولويتنا.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#booking"
                className={buttonVariants({ size: "lg", className: "text-base px-8" })}
              >
                <Calendar className="w-5 h-5 ml-2" />
                احجز موعد
              </a>
              <a
                href="tel:+966501234567"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "text-base px-8",
                })}
              >
                <Phone className="w-5 h-5 ml-2" />
                اتصل الآن
              </a>
            </div>

            <div className="flex flex-col gap-3">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.text}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <stat.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    {stat.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl rotate-6 scale-95" />
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-primary/10">
                <Image
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
                  alt="عيادة راشد للأسنان - طبيب أسنان محترف داخل عيادة حديثة"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🦷</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm">+3000</p>
                    <p className="text-xs text-muted-foreground">مريض سعيد</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-lg border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">⭐</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm">4.9/5</p>
                    <p className="text-xs text-muted-foreground">تقييم المرضى</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
