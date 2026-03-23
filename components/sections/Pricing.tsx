'use client';

import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const pricingPlans = [
    {
      name: 'Classic Cut',
      price: '₹599',
      description: 'Professional haircut and styling',
      features: ['Expert haircut', 'Styling included', '30 min session'],
      popular: false,
    },
    {
      name: 'Premium Package',
      price: '₹1,299',
      description: 'Cut, color & treatment combo',
      features: ['Professional cut', 'Hair coloring', 'Deep conditioning', '90 min session'],
      popular: true,
    },
    {
      name: 'Bridal Special',
      price: '₹4,999',
      description: 'Complete bridal makeover',
      features: ['Full makeover', 'Hair & makeup', 'Trial session', 'Day-of touch-ups'],
      popular: false,
    },
    {
      name: 'Spa & Facial',
      price: '₹1,599',
      description: 'Facial + massage combo',
      features: ['Advanced facial', 'Relaxation massage', 'Premium products', '120 min session'],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6 border border-primary/30">
            Pricing Plans
          </span>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Premium Services at <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Exceptional Value</span>
          </h2>
          <p className="text-foreground/70 max-w-3xl mx-auto text-lg">
            Choose the perfect package tailored to your unique beauty needs and goals
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-max">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl transition-all duration-300 group ${
                plan.popular
                  ? 'glass border-2 border-primary lg:scale-105 luxury-shadow-lg stagger-2'
                  : 'glass border border-primary/20 hover:border-primary/50 luxury-shadow glow-hover stagger-' + ((index % 4) + 1)
              } p-8`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center gap-2 px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
                    <Star size={14} fill="currentColor" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-2xl font-bold text-foreground mb-1">{plan.name}</h3>
              <p className="text-foreground/60 text-sm mb-4">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <div className="text-4xl font-bold text-primary">{plan.price}</div>
                <p className="text-foreground/60 text-sm mt-1">One time service</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-foreground/80">
                    <Check size={18} className="text-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#booking"
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 text-center block ${
                  plan.popular
                    ? 'bg-primary text-primary-foreground hover:shadow-xl hover:shadow-primary/30'
                    : 'bg-muted text-foreground hover:bg-primary hover:text-primary-foreground'
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-card border border-border rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">Special Puja Discount</h3>
          <p className="text-foreground/60 mb-4">Get 20% off on all services during Puja season</p>
          <p className="text-primary font-semibold">Use code: PUJA20 at checkout</p>
        </div>
      </div>
    </section>
  );
}
