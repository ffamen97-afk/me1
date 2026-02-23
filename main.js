import { services, portfolio, pricing, testimonials } from './data.js';

gsap.registerPlugin(ScrollTrigger);

const renderServices = () => {
  const container = document.getElementById('services-grid');
  services.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'glass-card p-8 rounded-2xl hover-glow transition-all duration-300 gsap-reveal';
    card.innerHTML = `
      <div class="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center mb-6 text-zinc-300">
        <i data-lucide="${s.icon}" class="w-6 h-6"></i>
      </div>
      <h3 class="text-xl font-semibold mb-3">${s.title}</h3>
      <p class="text-zinc-400 text-sm leading-relaxed">${s.description}</p>
    `;
    container.appendChild(card);
  });
};

const renderPortfolio = () => {
  const container = document.getElementById('portfolio-grid');
  portfolio.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'group cursor-pointer gsap-reveal';
    card.innerHTML = `
      <div class="relative overflow-hidden rounded-2xl mb-4 bg-zinc-900 aspect-video">
        <img src="${p.image}" alt="${p.title}" class="object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
      </div>
      <div class="flex justify-between items-start">
        <div>
          <h3 class="text-lg font-medium">${p.title}</h3>
          <p class="text-zinc-500 text-sm">${p.category}</p>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
};

const renderTestimonials = () => {
  const container = document.getElementById('testimonials-grid');
  testimonials.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'glass-card p-8 rounded-2xl gsap-reveal flex flex-col justify-between';
    card.innerHTML = `
      <p class="text-zinc-300 mb-8 italic">"${t.quote}"</p>
      <div>
        <p class="font-medium text-white">${t.author}</p>
        <p class="text-sm text-zinc-500">${t.role}</p>
      </div>
    `;
    container.appendChild(card);
  });
};

const renderPricing = () => {
  const container = document.getElementById('pricing-grid');
  pricing.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = `glass-card p-8 rounded-2xl relative gsap-reveal flex flex-col ${p.featured ? 'border-zinc-500/50 transform md:-translate-y-4' : ''}`;
    
    let featuresHTML = p.features.map(f => `
      <li class="flex items-center gap-3 text-sm text-zinc-400">
        <i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> ${f}
      </li>
    `).join('');

    card.innerHTML = `
      ${p.featured ? '<div class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white text-black text-xs font-bold rounded-full uppercase tracking-wider">Most Popular</div>' : ''}
      <h3 class="text-lg font-medium text-zinc-300 mb-2">${p.tier}</h3>
      <div class="text-4xl font-bold mb-4 text-white">${p.price}</div>
      <p class="text-zinc-500 text-sm mb-8">${p.description}</p>
      <ul class="space-y-4 mb-8 flex-1">
        ${featuresHTML}
      </ul>
      <a href="#contact" class="w-full py-3 rounded-xl text-center font-medium transition-colors ${p.featured ? 'bg-white text-black hover:bg-zinc-200' : 'bg-zinc-900 text-white hover:bg-zinc-800'}">
        Choose Plan
      </a>
    `;
    container.appendChild(card);
  });
};

const initAnimations = () => {
  const elements = document.querySelectorAll('.gsap-reveal');
  elements.forEach((el) => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });
};

const initForm = () => {
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = 'Sending...';
    setTimeout(() => {
      btn.innerText = 'Message Sent!';
      btn.classList.replace('bg-white', 'bg-emerald-500');
      btn.classList.replace('text-black', 'text-white');
      form.reset();
      setTimeout(() => {
        btn.innerText = originalText;
        btn.classList.replace('bg-emerald-500', 'bg-white');
        btn.classList.replace('text-white', 'text-black');
      }, 3000);
    }, 1500);
  });
};

document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  renderPortfolio();
  renderTestimonials();
  renderPricing();
  lucide.createIcons();
  initAnimations();
  initForm();
});
