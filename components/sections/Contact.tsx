import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Beauty Lane', 'Guwahati, Assam 781001'],
      link: '#',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 98765 43210', 'Available 10 AM - 6 PM'],
      link: 'tel:+919876543210',
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@beautyhive.com', 'Response within 24 hours'],
      link: 'mailto:info@beautyhive.com',
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon - Sat: 10 AM - 7 PM', 'Sunday: 11 AM - 6 PM'],
      link: '#',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6 border border-primary/30">
            Get In Touch
          </span>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Connect With <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Beauty Hive</span>
          </h2>
          <p className="text-foreground/70 max-w-3xl mx-auto text-lg">
            Have questions or ready to transform your beauty? Reach out to our friendly team anytime
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-5">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <a
                  key={index}
                  href={info.link}
                  className={`glass rounded-2xl p-6 border border-primary/20 hover:border-primary/50 transition-all duration-300 glow-hover group stagger-${(index % 4) + 1}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                      <Icon className="text-primary" size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2 text-lg">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-secondary/70 text-sm leading-relaxed">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Map and CTA Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map Placeholder with Premium Styling */}
            <div className="rounded-2xl overflow-hidden h-96 luxury-shadow-lg group relative">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 via-background/50 to-background border border-primary/20 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"></div>
                <div className="text-center relative z-10">
                  <div className="text-6xl mb-4">📍</div>
                  <p className="text-secondary font-semibold mb-2 text-lg">Beauty Hive Location</p>
                  <p className="text-secondary/70 text-sm">123 Beauty Lane, Guwahati, Assam 781001</p>
                </div>
              </div>
            </div>

            {/* Premium Quick Help Section */}
            <div className="glass rounded-2xl p-10 border border-primary/20 luxury-shadow-lg space-y-6">
              <div className="space-y-3">
                <h3 className="text-3xl font-bold text-secondary">Ready to Transform?</h3>
                <p className="text-secondary/70 leading-relaxed text-lg">
                  Our expert team is excited to help you achieve your beauty goals. Don't hesitate to reach out with any questions or special requests.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="tel:+919876543210"
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold btn-premium inline-block text-center flex-1"
                >
                  Call Now
                </a>
                <a
                  href="#booking"
                  className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300 inline-block text-center flex-1"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
