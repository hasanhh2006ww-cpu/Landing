"use client";

import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";

const contactInfo = [
  {
    icon: Phone,
    title: "الهاتف",
    value: "+966 50 123 4567",
    href: "tel:+966501234567",
  },
  {
    icon: MessageCircle,
    title: "واتساب",
    value: "+966 50 123 4567",
    href: "https://wa.me/966501234567",
  },
  {
    icon: Mail,
    title: "البريد الإلكتروني",
    value: "info@dr-rashed-dental.com",
    href: "mailto:info@dr-rashed-dental.com",
  },
  {
    icon: MapPin,
    title: "العنوان",
    value: "شارع الملك فهد، حي العليا، الرياض",
    href: "#map",
  },
  {
    icon: Clock,
    title: "ساعات العمل",
    value: "السبت-الخميس: 9 صباحاً - 9 مساءً",
    href: undefined,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            تواصل معنا
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">تواصل</span> معنا
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نحن هنا لمساعدتك. تواصل معنا عبر أي من الطرق التالية
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {contactInfo.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <div className="flex items-start gap-4 p-6 bg-secondary/30 rounded-2xl border border-border h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{item.value}</p>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
