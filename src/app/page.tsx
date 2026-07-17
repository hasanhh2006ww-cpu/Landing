import { Navbar } from "@/components/shared/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { WhyUs } from "@/components/sections/why-us";
import { BeforeAfter } from "@/components/sections/before-after";
import { Testimonials } from "@/components/sections/testimonials";
import { BookingSteps } from "@/components/sections/booking-steps";
import { FAQ } from "@/components/sections/faq";
import { BookingForm } from "@/components/sections/booking-form";
import { Contact } from "@/components/sections/contact";
import { MapSection } from "@/components/sections/map";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <BeforeAfter />
        <Testimonials />
        <BookingSteps />
        <BookingForm />
        <FAQ />
        <Contact />
        <MapSection />
      </main>
      <Footer />
    </>
  );
}
