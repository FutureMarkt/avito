(function () {
  'use strict';

  // ===== Sticky header =====
  var stickyHeader = document.getElementById('sticky-header');
  var headerStrip = document.querySelector('.header-strip');
  var scrollThreshold = 150;

  function updateStickyHeader() {
    if (!stickyHeader) return;
    if (window.scrollY > scrollThreshold) {
      stickyHeader.classList.add('visible');
    } else {
      stickyHeader.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', function () {
    updateStickyHeader();
    updateFloatingCta();
  });

  // ===== Floating CTA =====
  var floatingCta = document.getElementById('floating-cta');
  var formSection = document.getElementById('form');

  function updateFloatingCta() {
    if (!floatingCta || !formSection) return;
    var formRect = formSection.getBoundingClientRect();
    var isFormVisible = formRect.top < window.innerHeight;
    if (isFormVisible) {
      floatingCta.classList.remove('visible');
    } else if (window.scrollY > 400) {
      floatingCta.classList.add('visible');
    } else {
      floatingCta.classList.remove('visible');
    }
  }

  // ===== Scroll animations =====
  var animatedElements = document.querySelectorAll('.animate-on-scroll');
  var observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, observerOptions);

  animatedElements.forEach(function (el) {
    observer.observe(el);
  });

  // ===== Smooth scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      var target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== Phone mask =====
  var phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      var value = this.value.replace(/\D/g, '');
      if (value.length > 0) {
        if (value[0] === '8' || value[0] === '7') {
          value = value.substring(1);
        }
      }
      var formatted = '';
      if (value.length > 0) formatted += '+7';
      if (value.length > 1) formatted += ' (' + value.substring(0, 3);
      if (value.length > 3) formatted += ') ' + value.substring(3, 6);
      if (value.length > 6) formatted += '-' + value.substring(6, 8);
      if (value.length > 8) formatted += '-' + value.substring(8, 10);
      this.value = formatted;
    });

    phoneInput.addEventListener('focus', function () {
      if (this.value === '') {
        this.value = '+7 (';
      }
    });

    phoneInput.addEventListener('blur', function () {
      if (this.value === '+7 (' || this.value === '+7') {
        this.value = '';
      }
    });
  }

  // ===== Form validation and submit =====
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      var phone = document.getElementById('phone');
      var privacy = document.getElementById('privacy');

      if (phone && phone.value.replace(/\D/g, '').length < 10) {
        e.preventDefault();
        alert('Пожалуйста, введите корректный номер телефона (минимум 10 цифр).');
        phone.focus();
        return false;
      }

      if (privacy && !privacy.checked) {
        e.preventDefault();
        alert('Пожалуйста, подтвердите согласие с политикой конфиденциальности.');
        privacy.focus();
        return false;
      }
    });
  }
})();
