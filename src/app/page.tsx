// Homepage with hero, about, features, and gallery sections
'use client';

import React from 'react';
import Image from 'next/image';
import { UtensilsCrossed, Music, Wine, Clock } from 'lucide-react';
import Hero from '@/components/Hero';
import { useLanguage, getTranslation } from '@/contexts/LanguageContext';

export default function HomePage() {
  const { language, content } = useLanguage();
  const homepage = content?.homepage || {};
  const hero = homepage.hero || {};
  const about = homepage.about || {};
  const features = homepage.features || [];
  const gallery = homepage.gallery || [];

  // Icon mapping
  const getIcon = (iconName: string) => {
    const icons: any = {
      UtensilsCrossed: UtensilsCrossed,
      Music: Music,
      Wine: Wine,
      Clock: Clock,
    };
    const IconComponent = icons[iconName] || UtensilsCrossed;
    return <IconComponent size={40} className="text-primary" />;
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title={hero.title}
        subtitle={hero.subtitle}
        ctaText={hero.ctaText}
        ctaLink={hero.ctaLink}
        secondaryCtaText={hero.secondaryCtaText}
        secondaryCtaLink={hero.secondaryCtaLink}
        backgroundImage={hero.backgroundImage}
      />

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeIn">
              <h2 className="text-4xl font-bold mb-6 text-secondary">
                {getTranslation(about.title, language)}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {getTranslation(about.description, language)}
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl animate-fadeIn">
              {about.image ? (
                <Image
                  src={about.image}
                  alt="About us"
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary to-yellow-600 flex items-center justify-center">
                  <UtensilsCrossed size={80} className="text-white opacity-50" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature: any, index: number) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-smooth text-center animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-secondary">
                  {getTranslation(feature.title, language)}
                </h3>
                <p className="text-gray-600">
                  {getTranslation(feature.description, language)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-secondary">
            Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gallery.map((item: any, index: number) => (
              <div
                key={index}
                className="relative h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-smooth animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.alt || `Gallery image ${index + 1}`}
                    fill
                    className="object-cover hover:scale-110 transition-smooth"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center">
                    <span className="text-gray-500">Image {index + 1}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

