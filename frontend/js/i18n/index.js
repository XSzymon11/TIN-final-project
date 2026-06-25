import pl from './pl.js';
import en from './en.js';
import de from './de.js';
import es from './es.js';

const dict = { pl, en, de, es };

export function getLang() {
    return localStorage.getItem('lang') || 'pl';
}
export function setLang(lang) {
    localStorage.setItem('lang', lang);
}
export function t(key) {
    const lang = getLang();
    return dict[lang]?.[key] || key;
}
