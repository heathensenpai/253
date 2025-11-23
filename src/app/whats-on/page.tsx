// What's On page with events and Google Maps location
'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { useLanguage, getTranslation } from '@/contexts/LanguageContext';

export default function WhatsOnPage() {
  const { language, content } = useLanguage();
  const whatsOn = content?.whatsOn || {};
  const events = whatsOn.events || [];
  const location = whatsOn.location || {};

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
            {getTranslation(whatsOn.pageTitle, language)}
          </h1>
          <p className="text-xl text-gray-300 animate-fadeIn">
            {getTranslation(whatsOn.pageSubtitle, language)}
          </p>
        </div>
      </div>

      {/* Events Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {events.map((event: any, index: number) => (
              <div
                key={event.id}
                className={`bg-white rounded-lg shadow-lg overflow-hidden animate-fadeIn ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex flex-col lg:flex`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Event Image */}
                <div className="lg:w-1/2 relative h-64 lg:h-auto">
                  {event.image ? (
                    <Image
                      src={event.image}
                      alt={getTranslation(event.title, language)}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary to-yellow-600 flex items-center justify-center">
                      <Calendar size={80} className="text-white opacity-50" />
                    </div>
                  )}
                </div>

                {/* Event Details */}
                <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold mb-4 text-secondary">
                    {getTranslation(event.title, language)}
                  </h2>
                  <div className="flex items-center text-primary mb-4">
                    <Clock size={20} className="mr-2" />
                    <span className="font-semibold">
                      {getTranslation(event.time, language)}
                    </span>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {getTranslation(event.description, language)}
                  </p>
                  {event.recurring && (
                    <div className="mt-6 inline-block">
                      <span className="bg-primary text-secondary px-4 py-2 rounded-full text-sm font-semibold">
                        Recurring Event
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary mb-4">
              {getTranslation(location.title, language)}
            </h2>
            <div className="flex items-center justify-center text-gray-700 text-lg">
              <MapPin size={24} className="text-primary mr-2" />
              <span>{getTranslation(location.address, language)}</span>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="rounded-lg overflow-hidden shadow-2xl">
            {location.googleMapsEmbed ? (
              <iframe
                src={location.googleMapsEmbed}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            ) : (
              <div className="w-full h-96 bg-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={60} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Map will be displayed here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

