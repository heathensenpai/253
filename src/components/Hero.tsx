// Hero section component with CTA buttons
'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage, getTranslation } from '@/contexts/LanguageContext';

interface HeroProps {
  title: any;
  subtitle: any;
  ctaText: any;
  ctaLink: string;
  secondaryCtaText?: any;
  secondaryCtaLink?: string;
  backgroundImage?: string;
}

export default function Hero({
  title,
  subtitle,
  ctaText,
  ctaLink,
  secondaryCtaText,
  secondaryCtaLink,
  backgroundImage,
}: HeroProps) {
  const { language } = useLanguage();

  return (
    <div
      className="relative h-[600px] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: backgroundImage
          ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})`
          : 'linear-gradient(135deg, #333333 0%, #1a1a1a 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
          {getTranslation(title, language)}
        </h1>
        <p className="text-xl sm:text-2xl mb-8 text-gray-200 drop-shadow-lg">
          {getTranslation(subtitle, language)}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={ctaLink}
            className="bg-primary text-secondary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-smooth shadow-lg"
          >
            {getTranslation(ctaText, language)}
          </Link>
          {secondaryCtaText && secondaryCtaLink && (
            <Link
              href={secondaryCtaLink}
              className="bg-white text-secondary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-smooth shadow-lg"
            >
              {getTranslation(secondaryCtaText, language)}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

