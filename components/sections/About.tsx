import { CheckCircle } from 'lucide-react';

export default function About() {
  const features = [
    {
      title: 'Expert Professionals',
      description: 'Certified stylists with 10+ years of combined experience',
    },
    {
      title: 'Premium Products',
      description: 'Professional-grade, luxury beauty products only',
    },
    {
      title: 'Hygienic Excellence',
      description: 'Certified hygiene protocols and sanitization',
    },
    {
      title: 'Trend Setters',
      description: 'Always updated with latest global beauty trends',
    },
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '10+', label: 'Expert Team' },
    { number: '5+', label: 'Years Legacy' },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Alternating Layout - Image Left, Content Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Premium Image */}
          <div className="relative reveal-left">
            <div className="rounded-2xl overflow-hidden h-[500px] luxury-shadow-xl group">
              <img
                src="/images/about-studio.jpg"
                alt="Beauty Hive Premium Salon Studio"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
            </div>

            {/* Decorative Corner Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-primary/20 rounded-2xl pointer-events-none"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-primary/20 rounded-2xl pointer-events-none"></div>
          </div>

          {/* Right - Content */}
          <div className="space-y-10 reveal-right">
            {/* Header */}
            <div className="space-y-6">
              <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium border border-primary/30">
                About Beauty Hive
              </span>
              <h2 className="text-5xl sm:text-6xl font-bold text-foreground">
                Your Trusted <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Beauty Sanctuary</span>
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Beauty Hive is Assam's premier beauty salon dedicated to elevating your confidence. With unwavering passion for excellence and commitment to transforming beauty experiences, we've become the trusted destination for discerning clients across the region.
              </p>
            </div>

            {/* Premium Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className={`flex gap-4 stagger-${(index % 4) + 1}`}>
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                      <CheckCircle className="text-primary" size={22} />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-foreground/70 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Premium Stats Section */}
            <div className="glass rounded-2xl p-8 border border-primary/20 luxury-shadow-lg">
              <div className="grid grid-cols-3 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center space-y-2">
                    <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <p className="text-secondary/70 text-sm font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="#booking"
              className="inline-flex px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold btn-premium text-lg"
            >
              Book Your Transformation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
