// Language system
const translations = {
  et: {
    'Avaleht': 'Avaleht',
    'Siseuksed': 'Siseuksed',
    'Disain siseuksed': 'Disain siseuksed',
    'Saunauksed': 'Saunauksed',
    'Välisuksed': 'Välisuksed',
    'Tulekindlad uksed': 'Tulekindlad uksed',
    'Klaasuksed': 'Klaasuksed',
    'Metallist välisuksed': 'Metallist välisuksed',
    'Korterite välisuksed': 'Korterite välisuksed',
    'Trepid': 'Trepid',
    'Kontaktid': 'Kontaktid',
  },
  ru: {
    'Avaleht': 'Главная',
    'Siseuksed': 'Внутренние двери',
    'Disain siseuksed': 'Дизайн-двери',
    'Saunauksed': 'Двери для сауны',
    'Välisuksed': 'Входные двери',
    'Tulekindlad uksed': 'Противопожарные двери',
    'Klaasuksed': 'Стеклянные двери',
    'Metallist välisuksed': 'Металлические двери',
    'Korterite välisuksed': 'Квартирные двери',
    'Trepid': 'Лестницы',
    'Kontaktid': 'Контакты',
  }
};

let currentLang = localStorage.getItem('legalang') || 'et';

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('legalang', lang);
  applyLang();
}

function applyLang() {
  document.documentElement.lang = currentLang;
  document.getElementById('langET').classList.toggle('active', currentLang === 'et');
  document.getElementById('langRU').classList.toggle('active', currentLang === 'ru');

  // Translate all data-et / data-ru elements
  document.querySelectorAll('[data-et]').forEach(el => {
    const val = el.getAttribute('data-' + currentLang);
    if (val) el.textContent = val;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyLang();
});
