// Footer component with social links and business information
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage, getTranslation } from '@/contexts/LanguageContext';

export default function Footer() {
  const pathname = usePathname();
  const { language, content } = useLanguage();

  // Don't show footer on admin or auth pages
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/auth')) {
    return null;
  }

  const businessName = getTranslation(content?.settings?.businessName, language);
  const copyright = getTranslation(content?.footer?.copyright, language);
  const quickLinksTitle = getTranslation(content?.footer?.quickLinks?.title, language);
  const navLinks = content?.navbar?.links?.[language] || [];
  const contactInfo = content?.contact?.info || {};
  const socialMedia = content?.contact?.socialMedia || [];

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook':
        return <Facebook size={20} />;
      case 'instagram':
        return <Instagram size={20} />;
      case 'twitter':
        return <Twitter size={20} />;
      default:
        return null;
    }
  };

  return (
    <footer className="bg-secondary text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">{businessName}</h3>
            <p className="text-gray-300 mb-4">
              {getTranslation(content?.homepage?.about?.description, language)?.substring(0, 150)}...
            </p>
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialMedia.map((social: any, index: number) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-primary transition-smooth"
                  aria-label={social.platform}
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-primary mb-4">{quickLinksTitle}</h4>
            <ul className="space-y-2">
              {navLinks.map((link: any) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-primary mb-4">
              {getTranslation(content?.contact?.pageTitle, language)}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  {getTranslation(contactInfo?.address?.value, language)}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <span className="text-gray-300">{contactInfo?.phone?.value}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-primary flex-shrink-0" />
                <span className="text-gray-300">{contactInfo?.email?.value}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}

