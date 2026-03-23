import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/hero-salon.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/40"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-5">
        <div className="absolute top-1/4 right-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center text-center">
        {/* Glassmorphic Content Card */}
        <div className="glass rounded-2xl p-12 sm:p-16 lg:p-20 max-w-3xl backdrop-blur-md border border-primary/20 luxury-shadow-xl fade-in">
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-block mx-auto">
              <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium backdrop-blur-sm border border-primary/30">
                ✨ Welcome to Beauty Hive
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-secondary leading-tight text-balance">
              Transform Your{' '}
              <span className="bg-gradient-to-r from-primary via-primary to-primary/70 bg-clip-text text-transparent">
                Beauty
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-secondary/80 max-w-2xl mx-auto leading-relaxed">
              Experience premium beauty services in a luxurious setting. Our expert stylists are dedicated to bringing out your best self.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center pt-6">
              <a
                href="#booking"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold btn-premium inline-block"
              >
                Book an Appointment
              </a>
              <a
                href="#services"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300 inline-block"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown className="text-primary" size={32} />
        </div>
      </div>
    </section>
  );
}
