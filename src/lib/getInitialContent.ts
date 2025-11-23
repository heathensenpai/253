// Safe content fetcher with fallback
import { getContent } from './content';

export function getInitialContent() {
  try {
    return getContent();
  } catch (error) {
    console.error('Error loading content, using fallback:', error);
    // Return minimal fallback content
    return {
      settings: {
        businessName: {
          en: 'Restaurant',
          tr: 'Restoran',
          ru: 'Ресторан',
          de: 'Restaurant'
        },
        currentLanguage: 'en',
        colors: {
          primary: '#FFD700',
          secondary: '#333333',
          background: '#FFFFFF'
        }
      },
      navbar: {
        links: {
          en: [
            { label: 'Home', href: '/' },
            { label: "What's On?", href: '/whats-on' },
            { label: 'Menu', href: '/menu' },
            { label: 'Contact', href: '/contact' }
          ],
          tr: [
            { label: 'Ana Sayfa', href: '/' },
            { label: 'Etkinlikler', href: '/whats-on' },
            { label: 'Menü', href: '/menu' },
            { label: 'İletişim', href: '/contact' }
          ],
          ru: [
            { label: 'Главная', href: '/' },
            { label: 'События', href: '/whats-on' },
            { label: 'Меню', href: '/menu' },
            { label: 'Контакты', href: '/contact' }
          ],
          de: [
            { label: 'Startseite', href: '/' },
            { label: 'Veranstaltungen', href: '/whats-on' },
            { label: 'Speisekarte', href: '/menu' },
            { label: 'Kontakt', href: '/contact' }
          ]
        }
      },
      homepage: {
        hero: {
          title: { en: 'Welcome', tr: 'Hoş Geldiniz', ru: 'Добро пожаловать', de: 'Willkommen' },
          subtitle: { en: 'Experience fine dining', tr: 'İyi yemek deneyimi', ru: 'Прекрасный ужин', de: 'Feines Essen' },
          ctaText: { en: 'View Menu', tr: 'Menü', ru: 'Меню', de: 'Menü' },
          ctaLink: '/menu',
          secondaryCtaText: { en: 'Contact', tr: 'İletişim', ru: 'Контакт', de: 'Kontakt' },
          secondaryCtaLink: '/contact'
        },
        about: {
          title: { en: 'About Us', tr: 'Hakkımızda', ru: 'О нас', de: 'Über uns' },
          description: { en: 'Welcome to our restaurant', tr: 'Restoranımıza hoş geldiniz', ru: 'Добро пожаловать', de: 'Willkommen' }
        },
        features: [],
        gallery: []
      },
      whatsOn: {
        pageTitle: { en: "What's On?", tr: 'Etkinlikler', ru: 'События', de: 'Veranstaltungen' },
        pageSubtitle: { en: 'Check out our events', tr: 'Etkinliklerimiz', ru: 'События', de: 'Veranstaltungen' },
        events: [],
        location: {
          title: { en: 'Find Us', tr: 'Bizi Bulun', ru: 'Найти', de: 'Finden' },
          address: { en: 'Address', tr: 'Adres', ru: 'Адрес', de: 'Adresse' }
        }
      },
      menu: {
        pageTitle: { en: 'Our Menu', tr: 'Menümüz', ru: 'Меню', de: 'Speisekarte' },
        pageSubtitle: { en: 'Discover our selection', tr: 'Seçkimiz', ru: 'Выбор', de: 'Auswahl' },
        categories: []
      },
      contact: {
        pageTitle: { en: 'Contact Us', tr: 'İletişim', ru: 'Контакты', de: 'Kontakt' },
        pageSubtitle: { en: 'Get in touch', tr: 'İletişime geçin', ru: 'Связаться', de: 'Kontakt' },
        info: {
          address: { label: { en: 'Address', tr: 'Adres', ru: 'Адрес', de: 'Adresse' }, value: { en: '', tr: '', ru: '', de: '' } },
          phone: { label: { en: 'Phone', tr: 'Telefon', ru: 'Телефон', de: 'Telefon' }, value: '' },
          email: { label: { en: 'Email', tr: 'E-posta', ru: 'Email', de: 'E-Mail' }, value: '' },
          hours: { label: { en: 'Hours', tr: 'Saatler', ru: 'Часы', de: 'Stunden' }, value: { en: '', tr: '', ru: '', de: '' } }
        },
        form: {
          nameLabel: { en: 'Name', tr: 'İsim', ru: 'Имя', de: 'Name' },
          emailLabel: { en: 'Email', tr: 'E-posta', ru: 'Email', de: 'E-Mail' },
          phoneLabel: { en: 'Phone', tr: 'Telefon', ru: 'Телефон', de: 'Telefon' },
          messageLabel: { en: 'Message', tr: 'Mesaj', ru: 'Сообщение', de: 'Nachricht' },
          submitButton: { en: 'Send', tr: 'Gönder', ru: 'Отправить', de: 'Senden' },
          successMessage: { en: 'Thank you!', tr: 'Teşekkürler!', ru: 'Спасибо!', de: 'Danke!' }
        },
        socialMedia: []
      },
      footer: {
        copyright: { en: '© 2025 Restaurant', tr: '© 2025 Restoran', ru: '© 2025 Ресторан', de: '© 2025 Restaurant' },
        quickLinks: {
          title: { en: 'Links', tr: 'Bağlantılar', ru: 'Ссылки', de: 'Links' }
        }
      }
    };
  }
}

