'use client';

import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Marketing Executive',
      content: 'Beauty Hive transformed my look completely. The team is professional and the ambiance is absolutely luxurious.',
      rating: 5,
      image: '👩‍💼',
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      role: 'Business Owner',
      content: 'Best grooming experience I\'ve had. The staff is courteous and uses only premium products. Highly recommended!',
      rating: 5,
      image: '👨‍💼',
    },
    {
      id: 3,
      name: 'Anjali Das',
      role: 'Fashion Blogger',
      content: 'The bridal makeover service was flawless. I felt like a princess on my wedding day. Thank you Beauty Hive!',
      rating: 5,
      image: '👰',
    },
    {
      id: 4,
      name: 'Vikram Singh',
      role: 'Software Engineer',
      content: 'Affordable pricing with premium quality. The haircut I got is perfect and lasts longer than expected.',
      rating: 5,
      image: '👨‍💻',
    },
  ];

  useEffect(() => {
    if (!autoplay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoplay, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setAutoplay(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setAutoplay(false);
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background/50 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6 border border-primary/30">
            Testimonials
          </span>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Loved by <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Happy Clients</span>
          </h2>
          <p className="text-foreground/70 max-w-3xl mx-auto text-lg">
            Discover what our satisfied customers have to say about their transformative experience at Beauty Hive
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Main Testimonial - Glassmorphic Card */}
          <div className="glass rounded-2xl p-12 sm:p-16 mb-12 min-h-96 luxury-shadow-lg fade-in border border-primary/20">
            <div className="flex flex-col h-full justify-between space-y-8">
              {/* Stars */}
              <div className="flex gap-2">
                {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                  <Star key={i} size={24} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Quote Mark Decoration */}
              <div className="text-6xl text-primary/30 font-serif">"</div>

              {/* Quote */}
              <p className="text-2xl text-secondary leading-relaxed flex-grow font-light">
                {testimonials[currentIndex].content}
              </p>

              {/* Author Section */}
              <div className="flex items-center gap-6 pt-8 border-t border-primary/20">
                <div className="text-5xl">{testimonials[currentIndex].image}</div>
                <div>
                  <h4 className="font-semibold text-secondary text-lg">{testimonials[currentIndex].name}</h4>
                  <p className="text-secondary/70 text-sm">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-6">
            {/* Left Arrow */}
            <button
              onClick={prevSlide}
              onMouseEnter={() => setAutoplay(false)}
              className="p-3 hover:bg-primary/10 rounded-full transition-all duration-300 glow-hover border border-primary/30"
            >
              <ChevronLeft className="text-primary" size={28} />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'w-10 h-3 bg-primary' : 'w-3 h-3 bg-muted/50 hover:bg-muted'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={nextSlide}
              onMouseEnter={() => setAutoplay(false)}
              className="p-3 hover:bg-primary/10 rounded-full transition-all duration-300 glow-hover border border-primary/30"
            >
              <ChevronRight className="text-primary" size={28} />
            </button>
          </div>

          {/* Testimonial Preview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                onClick={() => goToSlide(index)}
                className={`p-4 rounded-xl transition-all duration-300 border ${
                  index === currentIndex
                    ? 'bg-primary/20 border-primary text-primary glow-gold-lg'
                    : 'glass border-primary/20 text-secondary/70 hover:border-primary/50'
                }`}
              >
                <p className="font-semibold text-sm">{testimonial.name}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
