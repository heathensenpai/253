// Menu page with categorized items and prices
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { UtensilsCrossed } from 'lucide-react';
import { useLanguage, getTranslation } from '@/contexts/LanguageContext';

export default function MenuPage() {
  const { language, content } = useLanguage();
  const menu = content?.menu || {};
  const categories = menu.categories || [];
  
  const [activeCategory, setActiveCategory] = useState(
    categories.length > 0 ? categories[0].id : ''
  );

  const activeCategoryData = categories.find(
    (cat: any) => cat.id === activeCategory
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
            {getTranslation(menu.pageTitle, language)}
          </h1>
          <p className="text-xl text-gray-300 animate-fadeIn">
            {getTranslation(menu.pageSubtitle, language)}
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="sticky top-16 bg-white shadow-md z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 space-x-4">
            {categories.map((category: any) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-smooth ${
                  activeCategory === category.id
                    ? 'bg-primary text-secondary'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {getTranslation(category.name, language)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeCategoryData?.items?.map((item: any, index: number) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-smooth animate-fadeIn"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Item Image */}
                  <div className="sm:w-40 h-40 relative flex-shrink-0">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={getTranslation(item.name, language)}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary to-yellow-600 flex items-center justify-center">
                        <UtensilsCrossed size={40} className="text-white opacity-50" />
                      </div>
                    )}
                  </div>

                  {/* Item Details */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-secondary">
                          {getTranslation(item.name, language)}
                        </h3>
                        <span className="text-primary font-bold text-xl ml-4 whitespace-nowrap">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {getTranslation(item.description, language)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

