/* HighGround Properties | progressive enhancements shared by all four pages */
(() => {
  'use strict';
  const one = (selector, scope = document) => scope.querySelector(selector);
  const all = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  one('[data-year]').textContent = new Date().getFullYear();

  // Mobile navigation and the local, scripted support panel.
  const toggle = one('.menu-toggle');
  const nav = one('#nav-links');
  const opener = one('.chat-launch');
  const chat = one('#chat-box');
  const answer = one('#chat-answer');
  const topics = all('[data-topic]');
  const replies = {
    price: 'For a ₱400,000 lot over 60 months, pay about ₱6,667 monthly with no down payment or ₱6,583 monthly after a ₱5,000 reservation. Miscellaneous fees are separate.',
    location: 'The lots are in Maybancal, Morong, Rizal, approximately 7 minutes from the highway via a cemented barangay road.',
    visit: 'Choose a preferred date and time on the booking page. Our team will confirm your visit and meeting arrangements. You can also call us directly.'
  };
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  function setChat(open, restoreFocus = true) {
    chat.hidden = !open;
    opener.setAttribute('aria-expanded', String(open));
    opener.setAttribute('aria-label', open ? 'Close support chat' : 'Open support chat');
    if (open) {
      setMenu(false);
      topics[0].focus({ preventScroll: true });
    } else if (restoreFocus) {
      opener.focus({ preventScroll: true });
    }
  }
  opener.hidden = false;
  toggle.addEventListener('click', () => {
    setMenu(!nav.classList.contains('is-open'));
    setChat(false, false);
  });
  nav.addEventListener('click', () => setMenu(false));
  opener.addEventListener('click', () => setChat(chat.hidden));
  one('#close-chat').addEventListener('click', () => setChat(false));
  one('.chat-box .btn').addEventListener('click', () => setChat(false, false));
  topics.forEach(button => button.addEventListener('click', () => {
    topics.forEach(topic => topic.setAttribute('aria-pressed', String(topic === button)));
    answer.textContent = replies[button.dataset.topic];
    answer.hidden = false;
    answer.scrollIntoView({block:'nearest'});
  }));
  document.addEventListener('click', event => {
    if (!event.target.closest('.topbar')) setMenu(false);
    if (!event.target.closest('.chat-box, .chat-launch') && !chat.hidden) setChat(false, false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!chat.hidden) setChat(false);
    if (nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 941px)').addEventListener('change', () => setMenu(false));

  // Hero landscape controls. No automatic rotation or unexpected motion.
  const hero = one('#hero');
  if (hero) {
    const scenes = all('.hero-scene');
    const dots = all('.dots button');
    let current = 0;
    const show = index => {
      current = (index + scenes.length) % scenes.length;
      scenes.forEach((scene, i) => {
        scene.classList.toggle('shown', i === current);
        dots[i].setAttribute('aria-pressed', String(i === current));
      });
      one('#landscape-name').textContent = dots[current].getAttribute('aria-label');
    };
    one('.slide-control').hidden = false;
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    all('[data-step]', hero).forEach(button =>
      button.addEventListener('click', () => show(current + Number(button.dataset.step))));
    let start;
    hero.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive:true});
    hero.addEventListener('touchend', event => {
      if (!start) return;
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
      start = null;
    }, {passive:true});
  }

  // A native dialog handles focus trapping, Escape and focus restoration.
  const viewer = one('#media-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    const items = all('.gallery-grid a');
    const photo = one('#large-photo');
    const video = one('video', viewer);
    let current = 0;
    function present(index) {
      current = (index + items.length) % items.length;
      const item = items[current];
      const isVideo = item.dataset.type === 'video';
      video.pause();
      video.hidden = !isVideo;
      photo.hidden = isVideo;
      one('#media-title').textContent = item.dataset.title;
      one('#media-position').textContent = 'Sample media · ' + (current + 1) + ' of ' + items.length;
      if (!viewer.open) viewer.showModal();
      if (isVideo) {
        video.src = item.href;
        video.play().catch(() => { /* Native controls remain available. */ });
      } else {
        photo.alt = one('img', item).alt;
        photo.src = item.href;
      }
    }
    items.forEach((item, index) => item.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      present(index);
    }));
    video.addEventListener('error', () => {
      if (viewer.open && !video.hidden) {
        one('#media-position').textContent = 'Video unavailable. Choose a photo to continue.';
      }
    });
    all('[data-step]', viewer).forEach(button =>
      button.addEventListener('click', () => present(current + Number(button.dataset.step))));
    viewer.addEventListener('keydown', event => {
      if (event.target === video) return;
      if (event.key === 'ArrowRight') present(current + 1);
      if (event.key === 'ArrowLeft') present(current - 1);
    });
    one('[data-close]', viewer).addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
    viewer.addEventListener('close', () => video.pause());
  }

  const form = one('#booking-form');
  if (!form) return;
  const { name, phone, date, time } = form.elements;
  const email = one('#email');
  const submit = one('button[type="submit"]', form);
  const label = one('span', submit);
  const status = one('#form-status');
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Manila', year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', hourCycle:'h23'
  });

  function validate() {
    const now = Object.fromEntries(formatter.formatToParts(new Date()).map(p => [p.type, p.value]));
    date.min = [now.year, now.month, now.day].join('-');
    const past = date.value === date.min && time.value && time.value <= now.hour + ':' + now.minute;
    time.setCustomValidity(past ? 'Choose a later time today in the Philippines.' : '');
    name.setCustomValidity(name.value && !name.value.trim() ? 'Enter your name.' : '');
    const digits = phone.value.replace(/\D/g, '').length;
    const validPhone = /^\+?[\d\s().-]+$/.test(phone.value.trim()) && digits >= 7 && digits <= 15;
    phone.setCustomValidity(phone.value && !validPhone ? 'Enter a valid phone number, including your area or country code.' : '');
  }
  function message(text, state, showContact = false) {
    status.dataset.state = state;
    status.textContent = text;
    if (showContact) {
      const link = document.createElement('a');
      link.href = 'tel:+639603535885';
      link.textContent = '+63 9603535885';
      status.append(' Call ', link, ' to arrange a visit.');
    }
    status.hidden = false;
    status.focus();
  }
  form.addEventListener('input', () => {
    validate();
    if (!submit.disabled) status.hidden = true;
  });
  form.addEventListener('focusin', validate);
  window.addEventListener('pageshow', validate);
  validate();
  submit.disabled = false;
  if (form.getAttribute('action') === 'YOUR_N8N_WEBHOOK_URL') {
    one('#preview-notice').hidden = false;
  }

  // Change only the form action in booking.html. No details leave the page in demo mode.
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    validate();
    if (!form.reportValidity()) return;
    let endpoint;
    try {
      endpoint = new URL(form.getAttribute('action'));
      if (endpoint.protocol !== 'https:' || endpoint.username || endpoint.password) throw new Error();
    } catch {
      message('Online booking is not connected yet. Your details have not been sent.', 'error', true);
      return;
    }
    const body = new URLSearchParams(new FormData(form));
    [name, phone, email].forEach(field => body.set(field.name, field.value.trim()));
    const controls = all('input:not([type="hidden"])', form);
    controls.forEach(field => { field.readOnly = true; });
    submit.disabled = true;
    label.textContent = 'Sending request…';
    status.hidden = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', body, signal: controller.signal, credentials: 'omit',
        redirect: 'error', referrerPolicy: 'no-referrer'
      });
      if (!response.ok) throw new Error('Request rejected');
      const result = await response.text();
      if (result.trim() && response.headers.get('content-type')?.includes('application/json')) {
        const data = JSON.parse(result);
        if (data?.success === false || data?.ok === false || data?.error) throw new Error('Request rejected');
      }
      form.reset();
      message('Request received. Our team will contact you to confirm the date and time.', 'success');
    } catch {
      message('We could not verify delivery. Your details are still here.', 'error', true);
    } finally {
      window.clearTimeout(timer);
      controls.forEach(field => { field.readOnly = false; });
      label.textContent = 'Request Appointment';
      submit.disabled = false;
      validate();
    }
  });
})();
