import React, { useState } from 'react';
import { X } from 'lucide-react';

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=600&fit=crop', alt: 'Wedding moment 1' },
    { id: 2, url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500&h=700&fit=crop', alt: 'Wedding moment 2' },
    { id: 3, url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=700&h=500&fit=crop', alt: 'Wedding moment 3' },
    { id: 4, url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=500&h=500&fit=crop', alt: 'Wedding moment 4' },
    { id: 5, url: 'https://images.unsplash.com/photo-1522673607236-f1d3c8b6e18d?w=600&h=700&fit=crop', alt: 'Wedding moment 5' },
    { id: 6, url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&h=600&fit=crop', alt: 'Wedding moment 6' }
  ];

  return (
    <section data-section="gallery" className="min-h-screen py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="w-24 h-0.5 bg-[#A8B89F] mx-auto mb-6"></div>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5A6F5C] mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Our Gallery
          </h2>
          <p className="text-[#9AA89D] text-lg">Moments worth cherishing</p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#5A6F5C]/0 group-hover:bg-[#5A6F5C]/20 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-[#A8B89F] transition-colors duration-300"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage.url}
            alt={selectedImage.alt}
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
