// Aura Beauty Studio: shared navigation, footer year and WhatsApp enquiry.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}
document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

// Replace this with the studio's WhatsApp number, including country code, without + or spaces.
const WHATSAPP_NUMBER = '918309919252';

const bookingForm = document.querySelector('#booking');
if (bookingForm) {
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    if (WHATSAPP_NUMBER.includes('X')) {
      alert('Please add the studio WhatsApp number in js/script.js first.');
      return;
    }
    const name = document.querySelector('#customer-name').value.trim();
    const service = document.querySelector('#customer-service').value;
    const date = document.querySelector('#customer-date').value || 'Not specified';
    const message = document.querySelector('#customer-message').value.trim() || 'No additional message';
    const text = `Hello Aura Beauty Studio!%0AName: ${encodeURIComponent(name)}%0AService: ${encodeURIComponent(service)}%0APreferred date: ${encodeURIComponent(date)}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener');
  });
}

// Temporary demo offers. Later we will connect this to a secure online database/admin dashboard.
const defaultOffers = [
  { title: 'Festival Beauty Offer', description: 'Special pricing on selected beauty services. Contact us for details.', validity: 'Please confirm validity with the studio.' },
  { title: 'Bridal Booking Enquiry', description: 'Ask about available bridal makeup packages for your wedding date.', validity: 'Subject to date availability.' }
];
const offersContainer = document.querySelector('#offers-list');
if (offersContainer) {
  let offers = defaultOffers;
  try {
    const saved = JSON.parse(localStorage.getItem('auraOffers'));
    if (Array.isArray(saved)) offers = saved;
  } catch (_) {}
  offersContainer.innerHTML = offers.map(offer => `<article class="offer-card"><p class="eyebrow">AURA SPECIAL</p><h3>${escapeHTML(offer.title)}</h3><p>${escapeHTML(offer.description)}</p><span class="offer-valid">${escapeHTML(offer.validity)}</span></article>`).join('');
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
