// Content management utilities
import fs from 'fs';
import path from 'path';

// Path to content.json file
const CONTENT_PATH = path.join(process.cwd(), 'content.json');

/**
 * Read content from content.json file
 * @returns Content object
 */
export function getContent(): any {
  try {
    const fileContent = fs.readFileSync(CONTENT_PATH, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading content.json:', error);
    throw new Error('Failed to read content');
  }
}

/**
 * Update content in content.json file
 * @param newContent - Updated content object
 */
export function updateContent(newContent: any): void {
  try {
    fs.writeFileSync(CONTENT_PATH, JSON.stringify(newContent, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing content.json:', error);
    throw new Error('Failed to update content');
  }
}

/**
 * Get current language from content
 * @returns Current language code
 */
export function getCurrentLanguage(): string {
  const content = getContent();
  return content.settings?.currentLanguage || 'en';
}

/**
 * Update current language
 * @param language - Language code (en, tr, ru, de)
 */
export function updateLanguage(language: string): void {
  const content = getContent();
  content.settings.currentLanguage = language;
  updateContent(content);
}

/**
 * Get translated text for current language
 * @param textObj - Object containing translations for all languages
 * @param language - Language code
 * @returns Translated text
 */
export function getTranslatedText(textObj: any, language: string): string {
  if (typeof textObj === 'string') return textObj;
  return textObj[language] || textObj['en'] || '';
}

