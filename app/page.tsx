import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Pricing from '@/components/sections/Pricing';
import Gallery from '@/components/sections/Gallery';
import Testimonials from '@/components/sections/Testimonials';
import BookingForm from '@/components/BookingForm';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Services />
      <Pricing />
      <Gallery />
      <Testimonials />
      <BookingForm />
      <About />
      <Contact />
    </main>
  );
}
