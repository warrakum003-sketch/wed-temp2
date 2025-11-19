import React from 'react';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';

const EventSection = () => {
  const events = [
    {
      title: 'Akad Nikah',
      date: 'Saturday, December 16th, 2025',
      time: '10:00 AM - 11:30 AM',
      description: 'An intimate ceremony with close family'
    },
    {
      title: 'Wedding Reception',
      date: 'Saturday, December 16th, 2025',
      time: '6:00 PM - 10:00 PM',
      description: 'Join us for dinner, dancing, and celebration'
    }
  ];

  return (
    <section data-section="event" className="min-h-screen py-20 px-6 bg-gradient-to-br from-[#F5F1E8] to-[#E8EDE5]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="w-24 h-0.5 bg-[#A8B89F] mx-auto mb-6"></div>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5A6F5C] mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            When & Where
          </h2>
          <p className="text-[#9AA89D] text-lg">Save the date and join our celebration</p>
        </div>

        {/* Timeline */}
        <div className="relative mb-16">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-[#A8B89F]/30 hidden md:block"></div>
          
          {events.map((event, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-center mb-12 last:mb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h3 className="font-serif text-3xl text-[#5A6F5C] mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-3 mb-3 text-[#7A8B7E]">
                      <Calendar className="w-5 h-5" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 mb-4 text-[#7A8B7E]">
                      <Clock className="w-5 h-5" />
                      <span>{event.time}</span>
                    </div>
                    <p className="text-[#9AA89D]">{event.description}</p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="w-12 h-12 bg-[#A8B89F] rounded-full border-4 border-white shadow-lg flex items-center justify-center my-6 md:my-0 z-10">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              
              <div className="w-full md:w-5/12"></div>
            </div>
          ))}
        </div>

        {/* Venue Card */}
        <Card className="border-none shadow-xl bg-white overflow-hidden">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-6 h-6 text-[#A8B89F]" />
                  <h3 className="font-serif text-3xl text-[#5A6F5C]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                    Venue
                  </h3>
                </div>
                <h4 className="text-2xl text-[#5A6F5C] mb-4 font-medium">The Garden Estate</h4>
                <p className="text-[#7A8B7E] mb-6 leading-relaxed">
                  123 Blossom Lane<br />
                  Springfield Gardens<br />
                  CA 90210
                </p>
                <Button
                  onClick={() => window.open('https://maps.google.com', '_blank')}
                  className="bg-[#A8B89F] hover:bg-[#8F9E8A] text-white px-8 py-6 rounded-full transition-all duration-300 hover:shadow-lg w-fit"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Open Google Maps
                </Button>
              </div>
              <div className="h-64 md:h-auto">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2176881040614!2d-73.98784368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Venue Location"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default EventSection;
