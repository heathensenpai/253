// Contact page with form and business information
'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLanguage, getTranslation } from '@/contexts/LanguageContext';

export default function ContactPage() {
  const { language, content } = useLanguage();
  const contactData = content?.contact || {};
  const info = contactData.info || {};
  const form = contactData.form || {};
  const socialMedia = contactData.socialMedia || [];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success(getTranslation(form.successMessage, language));
      setFormData({ name: '', email: '', phone: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook':
        return <Facebook size={24} />;
      case 'instagram':
        return <Instagram size={24} />;
      case 'twitter':
        return <Twitter size={24} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
            {getTranslation(contactData.pageTitle, language)}
          </h1>
          <p className="text-xl text-gray-300 animate-fadeIn">
            {getTranslation(contactData.pageSubtitle, language)}
          </p>
        </div>
      </div>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-secondary">
                  Get In Touch
                </h2>

                {/* Address */}
                <div className="flex items-start space-x-4 mb-6">
                  <MapPin className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-secondary mb-1">
                      {getTranslation(info.address?.label, language)}
                    </h3>
                    <p className="text-gray-600">
                      {getTranslation(info.address?.value, language)}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4 mb-6">
                  <Phone className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-secondary mb-1">
                      {getTranslation(info.phone?.label, language)}
                    </h3>
                    <a
                      href={`tel:${info.phone?.value}`}
                      className="text-gray-600 hover:text-primary transition-smooth"
                    >
                      {info.phone?.value}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4 mb-6">
                  <Mail className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-secondary mb-1">
                      {getTranslation(info.email?.label, language)}
                    </h3>
                    <a
                      href={`mailto:${info.email?.value}`}
                      className="text-gray-600 hover:text-primary transition-smooth"
                    >
                      {info.email?.value}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <Clock className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-secondary mb-1">
                      {getTranslation(info.hours?.label, language)}
                    </h3>
                    <p className="text-gray-600 whitespace-pre-line">
                      {getTranslation(info.hours?.value, language)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-secondary">
                  Follow Us
                </h2>
                <div className="flex space-x-4">
                  {socialMedia.map((social: any, index: number) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-secondary text-white p-3 rounded-full hover:bg-primary hover:text-secondary transition-smooth"
                      aria-label={social.platform}
                    >
                      {getSocialIcon(social.platform)}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-lg animate-fadeIn">
              <h2 className="text-2xl font-bold mb-6 text-secondary">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {getTranslation(form.nameLabel, language)}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {getTranslation(form.emailLabel, language)}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {getTranslation(form.phoneLabel, language)}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {getTranslation(form.messageLabel, language)}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-secondary px-6 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading
                    ? 'Sending...'
                    : getTranslation(form.submitButton, language)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

