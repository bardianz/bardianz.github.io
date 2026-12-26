(function () {
  'use strict';

  /* Icons are bundled locally under /images/tech/ so the page never depends on
     external CDNs (jsDelivr / Simple Icons) that are unreliable on Iranian ISPs.
     Sources: Devicon v2.16.0 (MIT) and Simple Icons (CC0). */
  const ICON_BASE = new URL('../images/tech/', document.currentScript.src).href;
  const TECH = {
    python:     { label: 'Python', src: ICON_BASE + 'python.svg' },
    numpy:      { label: 'NumPy', src: ICON_BASE + 'numpy.svg' },
    pandas:     { label: 'Pandas', src: ICON_BASE + 'pandas.svg' },
    django:     { label: 'Django', src: ICON_BASE + 'django.svg' },
    flutter:    { label: 'Flutter', src: ICON_BASE + 'flutter.svg' },
    kotlin:     { label: 'Kotlin', src: ICON_BASE + 'kotlin.svg' },
    dart:       { label: 'Dart', src: ICON_BASE + 'dart.svg' },
    bootstrap:  { label: 'Bootstrap', src: ICON_BASE + 'bootstrap.svg' },
    qt:         { label: 'Qt / PyQt', src: ICON_BASE + 'qt.svg' },
    postgresql: { label: 'PostgreSQL', src: ICON_BASE + 'postgresql.svg' },
    mysql:      { label: 'MySQL', src: ICON_BASE + 'mysql.svg' },
    mongodb:    { label: 'MongoDB', src: ICON_BASE + 'mongodb.svg' },
    redis:      { label: 'Redis', src: ICON_BASE + 'redis.svg' },
    docker:     { label: 'Docker', src: ICON_BASE + 'docker.svg' },
    linux:      { label: 'Linux', src: ICON_BASE + 'linux.svg' },
    git:        { label: 'Git', src: ICON_BASE + 'git.svg' },
    selenium:   { label: 'Selenium', src: ICON_BASE + 'selenium.svg' },
    csharp:     { label: 'C#', src: ICON_BASE + 'csharp.svg' },
    dotnet:     { label: '.NET', src: ICON_BASE + 'dotnet.svg' },
    sqlserver:  { label: 'SQL Server', src: ICON_BASE + 'sqlserver.svg' },
    ml:         { label: 'Machine Learning', src: ICON_BASE + 'scikitlearn.svg' },
    celery:     { label: 'Celery', src: ICON_BASE + 'celery.svg', text: 'Ce' },
    channels:   { label: 'Django Channels', text: 'CH' },
    websocket:  { label: 'WebSocket', text: 'WS' },
    drf:        { label: 'Django REST Framework', text: 'DRF' },
    kivy:       { label: 'Kivy', text: 'KV' },
    beautifulsoup: { label: 'BeautifulSoup', text: 'BS4' },
    bs4:        { label: 'BeautifulSoup', text: 'BS4' },
    wpf:        { label: 'WPF', text: 'WPF' }
  };

  function createIcon(key, className) {
    const tech = TECH[key];
    if (!tech) return null;
    if (tech.src) {
      const img = document.createElement('img');
      img.className = className;
      img.src = tech.src;
      img.alt = '';
      img.loading = 'lazy';
      img.width = 20;
      img.height = 20;
      img.decoding = 'async';
      img.addEventListener('error', function () {
        const fallback = document.createElement('span');
        fallback.className = 'tech-fallback';
        fallback.textContent = tech.text || tech.label;
        fallback.setAttribute('aria-hidden', 'true');
        img.replaceWith(fallback);
      }, { once: true });
      return img;
    }
    const fallback = document.createElement('span');
    fallback.className = 'tech-fallback';
    fallback.textContent = tech.text || tech.label;
    fallback.setAttribute('aria-hidden', 'true');
    return fallback;
  }

  document.querySelectorAll('[data-tech]').forEach(function (skill) {
    const key = skill.getAttribute('data-tech').trim().toLowerCase();
    const tech = TECH[key];
    if (!tech) return;
    const icon = document.createElement('span');
    icon.className = 'skill-icon';
    icon.setAttribute('aria-hidden', 'true');
    const logo = createIcon(key, 'tech-logo');
    if (logo) icon.appendChild(logo);
    skill.insertBefore(icon, skill.firstChild);
  });

  document.querySelectorAll('[data-stack]').forEach(function (card) {
    const wrap = document.createElement('div');
    wrap.className = 'tech-stack';
    wrap.setAttribute('role', 'list');
    const seen = new Set();

    card.getAttribute('data-stack').split(',').forEach(function (rawKey) {
      const key = rawKey.trim().toLowerCase();
      const tech = TECH[key];
      // Project stacks show only the same colorful logo assets used by Skills.
      // Avoid text-only badges for technologies without a recognizable logo.
      if (!tech || !tech.src || seen.has(key)) return;
      seen.add(key);

      const item = document.createElement('span');
      item.className = 'tech';
      item.setAttribute('role', 'listitem');
      item.title = tech.label;
      item.setAttribute('aria-label', tech.label);
      const logo = createIcon(key, 'tech-logo');
      if (logo) item.appendChild(logo);
      wrap.appendChild(item);
    });

    if (wrap.childElementCount) card.appendChild(wrap);
  });

  function syncMoreButtons() {
    document.querySelectorAll('.project-more').forEach(function (button) {
      const details = document.getElementById(button.getAttribute('aria-controls'));
      const label = button.querySelector('[data-more-label]');
      if (!details || !label) return;
      const expanded = button.getAttribute('aria-expanded') === 'true';
      label.textContent = document.documentElement.lang === 'fa'
        ? (expanded ? 'نمایش کمتر' : 'نمایش بیشتر')
        : (expanded ? 'Show less' : 'Show more');
      button.querySelector('.project-more-icon').textContent = expanded ? '−' : '+';
    });
  }

  document.querySelectorAll('.project-more').forEach(function (button) {
    button.addEventListener('click', function () {
      const details = document.getElementById(button.getAttribute('aria-controls'));
      if (!details) return;
      const expanded = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(expanded));
      details.hidden = !expanded;
      syncMoreButtons();
    });
  });

  document.addEventListener('site:languagechange', syncMoreButtons);
  syncMoreButtons();
})();