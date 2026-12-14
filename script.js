
const nav = document.querySelector('#nav');
const menuToggle = document.querySelector('.menu-toggle');

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const dialog = document.querySelector('#bookingDialog');
const form = document.querySelector('#bookingForm');

const title = document.querySelector('#bookingTitle');
const subtitle = document.querySelector('#bookingSubtitle');
const eyebrow = document.querySelector('#bookingEyebrow');

const select = document.querySelector('#serviceSelect');
const success = document.querySelector('#successMessage');

const dateInput = form.elements.date;

const services = {
  medical: {
    eyebrow: 'MEDICAL APPOINTMENTS',
    title: 'Find the right<br><em>specialist.</em>',
    subtitle: 'Choose a service and a convenient time. Our team will contact you to confirm your appointment.',
    options: [
      'General Practitioner',
      'Cardiologist',
      'Dermatologist',
      'Endocrinologist',
      'Preventive Consultation'
    ]
  },

  spa: {
    eyebrow: 'SPA & WELLNESS',
    title: 'Time to<br><em>recharge.</em>',
    subtitle: 'Choose a treatment and a convenient time for your visit to our wellness space.',
    options: [
      'Relaxing Massage',
      'Spa Ritual',
      'Body Treatment',
      'Restorative Session',
      'Wellness Consultation'
    ]
  }
};

let activeType = 'medical';

function openBooking(type) {
  activeType = type;

  const data = services[type] || services.medical;

  eyebrow.textContent = data.eyebrow;
  title.innerHTML = data.title;
  subtitle.textContent = data.subtitle;

  select.innerHTML =
    '<option value="">Choose a service</option>' +
    data.options.map(item =>
      `<option value="${item}">${item}</option>`
    ).join('');

  success.classList.remove('visible');

  form.reset();

  dateInput.min = new Date().toISOString().slice(0, 10);

  dialog.showModal();
}

document.querySelectorAll('[data-open-booking]').forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();
    openBooking(button.dataset.openBooking);
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const payload = Object.fromEntries(
    new FormData(form).entries()
  );

  // Demo only: connect this payload to the selected booking API.

  console.info(`FORMA ${activeType} booking:`, payload);

  success.classList.add('visible');

  success.scrollIntoView({
    behavior: 'smooth',
    block: 'nearest'
  });
});

dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    dialog.close();
  }
});


if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  })}
