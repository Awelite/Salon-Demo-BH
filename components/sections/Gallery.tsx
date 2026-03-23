'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const galleryImages = [
    { id: 1, title: 'Professional Hair Styling', category: 'Hair', image: '/images/gallery-1.jpg' },
    { id: 2, title: 'Luxury Facial Treatment', category: 'Skincare', image: '/images/gallery-2.jpg' },
    { id: 3, title: 'Premium Grooming', category: 'Grooming', image: '/images/gallery-3.jpg' },
    { id: 4, title: 'Spa Wellness', category: 'Spa', image: '/images/gallery-4.jpg' },
    { id: 5, title: 'Hair Color Enhancement', category: 'Hair', image: '/images/gallery-5.jpg' },
    { id: 6, title: 'Complete Makeover', category: 'Styling', image: '/images/gallery-1.jpg' },
  ];

  const nextImage = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6 border border-primary/30">
            Portfolio
          </span>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Gallery of <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Transformations</span>
          </h2>
          <p className="text-foreground/70 max-w-3xl mx-auto text-lg">
            Explore our latest work and get inspired by the artistry of our talented team
          </p>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setSelectedIndex(index)}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer luxury-shadow-lg transition-all duration-300 hover:scale-105 ${
                index === 0 || index === 4 ? 'md:col-span-2 lg:col-span-1 h-96' : 'h-72'
              }`}
            >
              {/* Image */}
              <img
                src={image.image}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-secondary mb-2">{image.title}</h3>
                  <span className="inline-block px-4 py-1 bg-primary/80 text-primary-foreground rounded-full text-sm font-medium">
                    {image.category}
                  </span>
                </div>
              </div>

              {/* Focus Indicator */}
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 transition-colors duration-300 rounded-2xl"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Premium Lightbox Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 fade-in">
          {/* Close Button */}
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 z-10 p-3 hover:bg-white/10 rounded-full transition-all duration-300 glow-hover"
          >
            <X className="text-secondary" size={28} />
          </button>

          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-6 p-3 hover:bg-white/10 rounded-full transition-all duration-300 hidden md:flex items-center justify-center glow-hover"
          >
            <ChevronLeft className="text-secondary" size={32} />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-6 p-3 hover:bg-white/10 rounded-full transition-all duration-300 hidden md:flex items-center justify-center glow-hover"
          >
            <ChevronRight className="text-secondary" size={32} />
          </button>

          {/* Main Content */}
          <div className="max-w-5xl w-full space-y-6 zoom-in">
            {/* Image Container */}
            <div className="relative rounded-2xl overflow-hidden luxury-shadow-xl h-96 sm:h-[600px]">
              <img
                src={galleryImages[selectedIndex]?.image}
                alt={galleryImages[selectedIndex]?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
            </div>

            {/* Image Info */}
            <div className="glass rounded-xl p-6 text-center space-y-3">
              <p className="text-primary text-sm font-semibold">
                {selectedIndex + 1} / {galleryImages.length}
              </p>
              <h3 className="text-2xl font-bold text-secondary">{galleryImages[selectedIndex]?.title}</h3>
              <p className="text-secondary/70">{galleryImages[selectedIndex]?.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
