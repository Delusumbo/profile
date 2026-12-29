'use strict';

const portfolioConfig = {
  email: 'adelusumbo@gmail.com',
  github: 'https://github.com/Delusumbo'
};
const projectList = [
  {
    "id": "miter",
    "name": "MITER",
    "url": "https://miter.org/",
    "domain": "miter.org",
    "category": "property",
    "label": "Real estate & short stays",
    "description": "A real-estate website bringing short-stay bookings, property listings, and property services into one place.",
    "color": "#d9e6f4"
  },
  {
    "id": "afrikculture",
    "name": "Afrik Culture",
    "url": "https://afrikculture.com/",
    "domain": "afrikculture.com",
    "category": "lifestyle",
    "label": "Community & connections",
    "description": "A community platform for discovering people, starting conversations, and building meaningful connections.",
    "color": "#f0decc"
  },
  {
    "id": "dualscope",
    "name": "Dualscope Checks",
    "url": "https://dualscopechecks.com/",
    "domain": "dualscopechecks.com",
    "category": "business",
    "label": "Screening & verification",
    "description": "A business website for background screening, risk intelligence, and verification services.",
    "color": "#dce5df"
  },
  {
    "id": "openhouse",
    "name": "Open House Nigeria",
    "url": "https://openhousenigeriaproperty.com/",
    "domain": "openhousenigeriaproperty.com",
    "category": "property",
    "label": "Real estate & property",
    "description": "A property platform for browsing homes and commercial spaces for sale, rent, and short stays.",
    "color": "#e5dfd4"
  },
  {
    "id": "medcourt",
    "name": "Medcourt",
    "url": "https://medcourtng.com/",
    "domain": "medcourtng.com",
    "category": "business",
    "label": "Healthcare & technology",
    "description": "A healthcare website presenting medical engineering, technology, and support services.",
    "color": "#e4e4f1"
  },
  {
    "id": "wonderwheels",
    "name": "WonderWheels",
    "url": "https://wonderwheelsng.com/",
    "domain": "wonderwheelsng.com",
    "category": "lifestyle",
    "label": "Automotive",
    "description": "An automotive website showcasing vehicles, mobility solutions, and after-sales services.",
    "color": "#e1e2e4"
  }
];
const projects = Object.fromEntries(projectList.map(project => [project.id, project]));

// Navigation: native links still work when JavaScript is unavailable.
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const navigationLinks = [...navigation.querySelectorAll('a')];
function closeNavigation() {
  menuToggle.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  navigation.classList.toggle('open', !open);
});
navigationLinks.forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeNavigation();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeNavigation();
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 781px)').addEventListener('change', closeNavigation);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach(link => {
        const current = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', current);
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-18% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
}

// Filter the actual website projects. All projects remain available without JS.
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project-card')];
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    cards.forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
      if (!card.hidden) count++;
    });
    document.querySelector('.project-count').textContent = count + ' project' + (count === 1 ? '' : 's');
  });
});

// Only offer a snapshot preview when the real captured image has loaded.
cards.forEach(card => {
  const image = card.querySelector('.snapshot-button img');
  if (!image) return;
  const previewButtons = card.querySelectorAll('[data-project]');
  function updateSnapshot() {
    const ready = image.complete && image.naturalWidth > 0;
    image.hidden = !ready;
    previewButtons.forEach(button => { button.disabled = !ready; });
    card.dataset.snapshot = ready ? 'ready' : 'unavailable';
  }
  image.addEventListener('load', updateSnapshot);
  image.addEventListener('error', updateSnapshot);
  if (image.complete) updateSnapshot();
});

const dialog = document.querySelector('#project-dialog');
let lastProjectTrigger = null;
document.querySelectorAll('[data-project]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const project = projects[trigger.dataset.project];
    if (!project || trigger.disabled) return;
    lastProjectTrigger = trigger;
    document.querySelector('#dialog-title').textContent = project.name;
    document.querySelector('#dialog-category').textContent = project.label;
    document.querySelector('#dialog-description').textContent = project.description;
    const image = document.querySelector('#dialog-image');
    image.src = 'images/projects/' + project.id + '.jpg';
    image.alt = 'Captured homepage of ' + project.name;
    document.querySelector('#dialog-live').href = project.url;
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('modal-open');
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  lastProjectTrigger?.focus({ preventScroll: true });
});

// Contact is an email handoff: nothing is submitted or sent by the site.
function buildEmailDraft(details) {
  const name = details.name.trim();
  const email = details.email.trim();
  const type = details.type.trim();
  const message = details.message.trim();
  const subject = type + ' - ' + name;
  const body = [
    'Hi Delu,',
    '',
    message,
    '',
    'Project: ' + type,
    'Name: ' + name,
    'Email: ' + email
  ].join('\n');
  return 'mailto:' + portfolioConfig.email +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);
}
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const data = new FormData(contactForm);
  const details = {
    name: String(data.get('name')),
    email: String(data.get('email')),
    type: String(data.get('type')),
    message: String(data.get('message'))
  };
  const status = document.querySelector('#form-status');
  if (!details.name.trim() || details.message.trim().length < 10) {
    status.textContent = 'Please add your name and at least 10 characters about your idea.';
    document.querySelector(!details.name.trim() ? '#name' : '#message').focus();
    return;
  }
  window.location.href = buildEmailDraft(details);
  status.textContent = 'Your draft is ready for your email app. Please review and send it there. You can also email ' + portfolioConfig.email + ' directly.';
});
contactForm.querySelector('[type="submit"]').disabled = false;

document.querySelector('.copy-email').addEventListener('click', async () => {
  const status = document.querySelector('.copy-status');
  try {
    await navigator.clipboard.writeText(portfolioConfig.email);
    status.textContent = 'Email address copied.';
  } catch {
    status.textContent = 'Email me at ' + portfolioConfig.email;
  }
});
document.querySelector('.print-profile').addEventListener('click', () => window.print());
document.querySelector('#year').textContent = String(new Date().getFullYear());
