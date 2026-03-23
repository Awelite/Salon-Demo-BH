'use client';

import { Scissors, Sparkles, Zap, Leaf } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Scissors,
      title: 'Hair Services',
      description: 'Professional cuts, styling, coloring, and treatments with premium products. Transform your look with our expert stylists using the finest quality hair care solutions.',
      features: ['Haircuts', 'Coloring', 'Styling', 'Deep Treatments'],
      image: '/images/gallery-1.jpg',
    },
    {
      icon: Sparkles,
      title: 'Skin & Facial',
      description: 'Advanced facials and skin treatments for a radiant complexion. Experience luxury skincare with cutting-edge technology and premium products.',
      features: ['Facials', 'Chemical Peels', 'Threading', 'Dermaplaning'],
      image: '/images/gallery-2.jpg',
    },
    {
      icon: Zap,
      title: 'Grooming',
      description: 'Premium grooming services for the modern gentleman. Impeccable styling and professional care tailored to your unique needs.',
      features: ['Beard Trim', 'Hot Shaving', 'Eyebrow Design', 'Grooming'],
      image: '/images/gallery-3.jpg',
    },
    {
      icon: Leaf,
      title: 'Spa & Wellness',
      description: 'Relaxation and rejuvenation services for complete pampering. Escape into tranquility with our holistic wellness treatments.',
      features: ['Massage', 'Body Care', 'Wellness', 'Relaxation'],
      image: '/images/gallery-4.jpg',
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6 border border-primary/30">
            Our Premium Services
          </span>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Elevate Your <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Beauty Experience</span>
          </h2>
          <p className="text-foreground/70 max-w-3xl mx-auto text-lg leading-relaxed">
            From hair care to wellness, we offer comprehensive beauty and grooming solutions tailored to your unique needs
          </p>
        </div>

        {/* Services - Alternating Layout */}
        <div className="space-y-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center stagger-${(index % 4) + 1}`}
              >
                {/* Image */}
                <div className="flex-1 relative h-96 rounded-2xl overflow-hidden luxury-shadow-lg group">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-6">
                  {/* Icon */}
                  <div className="inline-flex">
                    <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30 glow-hover">
                      <Icon className="text-primary" size={32} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-4xl font-bold text-foreground">{service.title}</h3>

                  {/* Description */}
                  <p className="text-lg text-foreground/70 leading-relaxed">{service.description}</p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="pt-6">
                    <a
                      href="#booking"
                      className="inline-flex px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold btn-premium"
                    >
                      Book This Service →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
