import { content, type Lang } from '../data/content';

export const languages = {
	es: 'Español',
	en: 'English',
};

export const defaultLang = 'en';

export function getTranslations(lang: Lang) {
	return content[lang];
}

export function getLangFromUrl(url: URL) {
	const [, lang] = url.pathname.split('/');
	if (lang in languages) return lang as Lang;
	return defaultLang;
}
