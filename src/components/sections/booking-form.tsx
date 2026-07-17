"use client";

import { useState } from "react";
import { Calendar, User, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AnimatedSection } from "@/components/shared/animated-section";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="booking" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            احجز موعدك
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            احجز <span className="text-primary">موعدك الآن</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            قم بملء النموذج أدناه وسنتواصل معك لتأكيد موعدك
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-border shadow-sm">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">✓</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">تم استلام طلبك!</h3>
                  <p className="text-muted-foreground">
                    سنتواصل معك خلال 24 ساعة لتأكيد موعدك. شكراً لثقتك بنا.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        الاسم الكامل
                      </Label>
                      <Input
                        id="name"
                        placeholder="أحمد محمد"
                        required
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        رقم الهاتف
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="05XXXXXXXX"
                        dir="ltr"
                        required
                        className="h-11"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      البريد الإلكتروني
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      dir="ltr"
                      className="h-11"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="date" className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        التاريخ
                      </Label>
                      <Input id="date" type="date" required className="h-11" />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        الوقت
                      </Label>
                      <Select>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="اختر الوقت" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="09:00">09:00 صباحاً</SelectItem>
                          <SelectItem value="10:00">10:00 صباحاً</SelectItem>
                          <SelectItem value="11:00">11:00 صباحاً</SelectItem>
                          <SelectItem value="12:00">12:00 ظهراً</SelectItem>
                          <SelectItem value="14:00">02:00 مساءً</SelectItem>
                          <SelectItem value="15:00">03:00 مساءً</SelectItem>
                          <SelectItem value="16:00">04:00 مساءً</SelectItem>
                          <SelectItem value="17:00">05:00 مساءً</SelectItem>
                          <SelectItem value="18:00">06:00 مساءً</SelectItem>
                          <SelectItem value="19:00">07:00 مساءً</SelectItem>
                          <SelectItem value="20:00">08:00 مساءً</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      نوع الخدمة
                    </Label>
                    <Select>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="اختر الخدمة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cleaning">تنظيف الأسنان</SelectItem>
                        <SelectItem value="whitening">تبييض الأسنان</SelectItem>
                        <SelectItem value="implant">زراعة الأسنان</SelectItem>
                        <SelectItem value="orthodontics">تقويم الأسنان</SelectItem>
                        <SelectItem value="root-canal">علاج العصب</SelectItem>
                        <SelectItem value="filling">حشوات تجميلية</SelectItem>
                        <SelectItem value="consultation">استشارة عامة</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      رسالة (اختياري)
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="اكتب أي ملاحظات أو تفاصيل إضافية..."
                      rows={3}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full text-base">
                    احجز الآن
                  </Button>
                </form>
              )}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
