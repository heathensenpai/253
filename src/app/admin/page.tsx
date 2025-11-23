// Admin dashboard with content editing and live preview
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import toast from 'react-hot-toast';
import {
  LogOut,
  Save,
  Eye,
  EyeOff,
  Upload,
  Home,
  Calendar,
  Menu as MenuIcon,
  Phone,
  Settings,
  Globe,
} from 'lucide-react';

type Section = 'homepage' | 'whatsOn' | 'menu' | 'contact' | 'settings';

export default function AdminPage() {
  const router = useRouter();
  const { isAuthenticated, logout, loading: authLoading } = useAuth();
  const { content, setContent, language, setLanguage } = useLanguage();
  
  const [editedContent, setEditedContent] = useState(content);
  const [activeSection, setActiveSection] = useState<Section>('homepage');
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    setEditedContent(content);
  }, [content]);

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editedContent),
      });

      if (!response.ok) {
        throw new Error('Failed to save changes');
      }

      setContent(editedContent);
      toast.success('Changes saved successfully!');
    } catch (error) {
      toast.error('Failed to save changes');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, path: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload image');
      }

      const data = await response.json();
      updateNestedValue(path, data.url);
      toast.success('Image uploaded successfully!');
    } catch (error) {
      toast.error('Failed to upload image');
      console.error(error);
    }
  };

  const updateNestedValue = (path: string, value: any) => {
    const keys = path.split('.');
    const newContent = JSON.parse(JSON.stringify(editedContent));
    
    let current = newContent;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    
    setEditedContent(newContent);
  };

  const getNestedValue = (path: string) => {
    const keys = path.split('.');
    let current = editedContent;
    for (const key of keys) {
      current = current?.[key];
    }
    return current;
  };

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang as any);
    updateNestedValue('settings.currentLanguage', newLang);
  };

  const sections = [
    { id: 'homepage' as Section, label: 'Homepage', icon: Home },
    { id: 'whatsOn' as Section, label: "What's On", icon: Calendar },
    { id: 'menu' as Section, label: 'Menu', icon: MenuIcon },
    { id: 'contact' as Section, label: 'Contact', icon: Phone },
    { id: 'settings' as Section, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation */}
      <nav className="bg-secondary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-primary">Admin Panel</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center space-x-2 px-4 py-2 bg-accent rounded-lg hover:bg-gray-700 transition-smooth"
              >
                {showPreview ? <EyeOff size={20} /> : <Eye size={20} />}
                <span>{showPreview ? 'Hide' : 'Show'} Preview</span>
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-secondary rounded-lg hover:bg-yellow-500 transition-smooth disabled:opacity-50"
              >
                <Save size={20} />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
              <button
                onClick={logout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700 transition-smooth"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Sections</h2>
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-smooth ${
                      activeSection === section.id
                        ? 'bg-primary text-secondary font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            {activeSection === 'settings' && (
              <SettingsSection
                content={editedContent}
                language={language}
                onLanguageChange={handleLanguageChange}
                onUpdate={updateNestedValue}
                onImageUpload={handleImageUpload}
              />
            )}
            {activeSection === 'homepage' && (
              <HomepageSection
                content={editedContent}
                language={language}
                onUpdate={updateNestedValue}
                onImageUpload={handleImageUpload}
              />
            )}
            {activeSection === 'whatsOn' && (
              <WhatsOnSection
                content={editedContent}
                language={language}
                onUpdate={updateNestedValue}
                onImageUpload={handleImageUpload}
              />
            )}
            {activeSection === 'menu' && (
              <MenuSection
                content={editedContent}
                language={language}
                onUpdate={updateNestedValue}
                onImageUpload={handleImageUpload}
              />
            )}
            {activeSection === 'contact' && (
              <ContactSection
                content={editedContent}
                language={language}
                onUpdate={updateNestedValue}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Settings Section Component
function SettingsSection({ content, language, onLanguageChange, onUpdate, onImageUpload }: any) {
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'tr', name: 'Türkçe' },
    { code: 'ru', name: 'Русский' },
    { code: 'de', name: 'Deutsch' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-secondary mb-6">Website Settings</h2>

      {/* Language Selection */}
      <div>
        <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
          <Globe className="mr-2" size={18} />
          Website Language
        </label>
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
        <p className="text-sm text-gray-500 mt-1">
          This will change the displayed language on the website
        </p>
      </div>

      {/* Business Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Business Name ({language.toUpperCase()})
        </label>
        <input
          type="text"
          value={content?.settings?.businessName?.[language] || ''}
          onChange={(e) =>
            onUpdate(`settings.businessName.${language}`, e.target.value)
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Colors */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Primary Color
          </label>
          <input
            type="color"
            value={content?.settings?.colors?.primary || '#FFD700'}
            onChange={(e) => onUpdate('settings.colors.primary', e.target.value)}
            className="w-full h-10 rounded-lg cursor-pointer"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Secondary Color
          </label>
          <input
            type="color"
            value={content?.settings?.colors?.secondary || '#333333'}
            onChange={(e) => onUpdate('settings.colors.secondary', e.target.value)}
            className="w-full h-10 rounded-lg cursor-pointer"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Background Color
          </label>
          <input
            type="color"
            value={content?.settings?.colors?.background || '#FFFFFF'}
            onChange={(e) => onUpdate('settings.colors.background', e.target.value)}
            className="w-full h-10 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

// Homepage Section Component
function HomepageSection({ content, language, onUpdate, onImageUpload }: any) {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-secondary mb-6">Homepage Content</h2>

      {/* Hero Section */}
      <div className="border-b pb-6">
        <h3 className="text-xl font-semibold mb-4">Hero Section</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title ({language.toUpperCase()})
            </label>
            <input
              type="text"
              value={content?.homepage?.hero?.title?.[language] || ''}
              onChange={(e) =>
                onUpdate(`homepage.hero.title.${language}`, e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subtitle ({language.toUpperCase()})
            </label>
            <input
              type="text"
              value={content?.homepage?.hero?.subtitle?.[language] || ''}
              onChange={(e) =>
                onUpdate(`homepage.hero.subtitle.${language}`, e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hero Background Image
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => onImageUpload(e, 'homepage.hero.backgroundImage')}
                className="hidden"
                id="hero-bg-upload"
              />
              <label
                htmlFor="hero-bg-upload"
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-secondary rounded-lg cursor-pointer hover:bg-yellow-500 transition-smooth"
              >
                <Upload size={18} />
                <span>Upload Image</span>
              </label>
              {content?.homepage?.hero?.backgroundImage && (
                <span className="text-sm text-gray-600">
                  Current: {content.homepage.hero.backgroundImage}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="border-b pb-6">
        <h3 className="text-xl font-semibold mb-4">About Section</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title ({language.toUpperCase()})
            </label>
            <input
              type="text"
              value={content?.homepage?.about?.title?.[language] || ''}
              onChange={(e) =>
                onUpdate(`homepage.about.title.${language}`, e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description ({language.toUpperCase()})
            </label>
            <textarea
              value={content?.homepage?.about?.description?.[language] || ''}
              onChange={(e) =>
                onUpdate(`homepage.about.description.${language}`, e.target.value)
              }
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// What's On Section Component
function WhatsOnSection({ content, language, onUpdate, onImageUpload }: any) {
  const events = content?.whatsOn?.events || [];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-secondary mb-6">What's On Content</h2>

      {events.map((event: any, index: number) => (
        <div key={event.id} className="border-b pb-6">
          <h3 className="text-xl font-semibold mb-4">Event {index + 1}</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title ({language.toUpperCase()})
              </label>
              <input
                type="text"
                value={event.title?.[language] || ''}
                onChange={(e) =>
                  onUpdate(`whatsOn.events.${index}.title.${language}`, e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description ({language.toUpperCase()})
              </label>
              <textarea
                value={event.description?.[language] || ''}
                onChange={(e) =>
                  onUpdate(`whatsOn.events.${index}.description.${language}`, e.target.value)
                }
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time ({language.toUpperCase()})
              </label>
              <input
                type="text"
                value={event.time?.[language] || ''}
                onChange={(e) =>
                  onUpdate(`whatsOn.events.${index}.time.${language}`, e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Menu Section Component
function MenuSection({ content, language, onUpdate, onImageUpload }: any) {
  const categories = content?.menu?.categories || [];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-secondary mb-6">Menu Content</h2>

      {categories.map((category: any, catIndex: number) => (
        <div key={category.id} className="border-b pb-6">
          <h3 className="text-xl font-semibold mb-4">
            {category.name?.[language] || `Category ${catIndex + 1}`}
          </h3>
          {category.items?.map((item: any, itemIndex: number) => (
            <div key={item.id} className="mb-6 pl-4 border-l-4 border-primary">
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name ({language.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={item.name?.[language] || ''}
                      onChange={(e) =>
                        onUpdate(
                          `menu.categories.${catIndex}.items.${itemIndex}.name.${language}`,
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={item.price || 0}
                      onChange={(e) =>
                        onUpdate(
                          `menu.categories.${catIndex}.items.${itemIndex}.price`,
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description ({language.toUpperCase()})
                  </label>
                  <textarea
                    value={item.description?.[language] || ''}
                    onChange={(e) =>
                      onUpdate(
                        `menu.categories.${catIndex}.items.${itemIndex}.description.${language}`,
                        e.target.value
                      )
                    }
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary resize-none text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// Contact Section Component
function ContactSection({ content, language, onUpdate }: any) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-secondary mb-6">Contact Information</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address ({language.toUpperCase()})
          </label>
          <input
            type="text"
            value={content?.contact?.info?.address?.value?.[language] || ''}
            onChange={(e) =>
              onUpdate(`contact.info.address.value.${language}`, e.target.value)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="text"
            value={content?.contact?.info?.phone?.value || ''}
            onChange={(e) => onUpdate('contact.info.phone.value', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={content?.contact?.info?.email?.value || ''}
            onChange={(e) => onUpdate('contact.info.email.value', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Opening Hours ({language.toUpperCase()})
          </label>
          <textarea
            value={content?.contact?.info?.hours?.value?.[language] || ''}
            onChange={(e) =>
              onUpdate(`contact.info.hours.value.${language}`, e.target.value)
            }
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary resize-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Google Maps Embed URL
          </label>
          <input
            type="url"
            value={content?.whatsOn?.location?.googleMapsEmbed || ''}
            onChange={(e) =>
              onUpdate('whatsOn.location.googleMapsEmbed', e.target.value)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="https://www.google.com/maps/embed?..."
          />
          <p className="text-sm text-gray-500 mt-1">
            Get embed URL from Google Maps → Share → Embed a map
          </p>
        </div>
      </div>
    </div>
  );
}

