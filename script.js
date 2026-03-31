/* ===================================
   STELLAR MEDIA — Landing Page Scripts
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- Navbar scroll effect ---
  const nav = document.getElementById('nav');
  const scrollThreshold = 60;

  function handleNavScroll() {
    if (window.scrollY > scrollThreshold) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // --- Mobile nav toggle ---
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // --- Scroll reveal animations ---
  const revealElements = document.querySelectorAll(
    '.service-card, .result-card, .credential-card, .process__step, ' +
    '.section-header, .testimonial__card, .contact__info, .contact__form, .stat'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Staggered reveal for grid items ---
  const gridSections = document.querySelectorAll('.services__grid, .credentials__grid, .results__grid');
  gridSections.forEach(grid => {
    const cards = grid.children;
    Array.from(cards).forEach((card, i) => {
      card.classList.add(`reveal-delay-${Math.min(i + 1, 5)}`);
    });
  });

  // --- Counter animation ---
  const counters = document.querySelectorAll('.stat__number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = nav.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- Form handling ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Simulate submission (replace with actual endpoint)
      setTimeout(() => {
        btn.textContent = 'Thank You! We\'ll Be in Touch.';
        btn.style.background = 'linear-gradient(135deg, #10B981 0%, #34D399 100%)';

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
          contactForm.reset();
        }, 3000);
      }, 1000);
    });
  }

  // --- Parallax orbs on mouse move ---
  const orbs = document.querySelectorAll('.hero__orb');
  if (orbs.length && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      orbs.forEach((orb, i) => {
        const speed = (i + 1) * 12;
        orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    }, { passive: true });
  }

  // --- UAE Space Agency Chatbot ---
  const chatbot = document.getElementById('chatbot');
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotWindow = document.getElementById('chatbotWindow');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotForm = document.getElementById('chatbotForm');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSuggestions = document.getElementById('chatbotSuggestions');

  if (chatbotToggle) {
    chatbotToggle.addEventListener('click', () => {
      chatbot.classList.toggle('active');
      if (chatbot.classList.contains('active')) {
        chatbotInput.focus();
      }
    });
  }

  // Suggestion buttons
  if (chatbotSuggestions) {
    chatbotSuggestions.addEventListener('click', (e) => {
      const btn = e.target.closest('.chatbot__suggestion');
      if (btn) {
        const query = btn.getAttribute('data-query');
        handleChatMessage(query);
        chatbotSuggestions.remove();
      }
    });
  }

  // Form submit
  if (chatbotForm) {
    chatbotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = chatbotInput.value.trim();
      if (!msg) return;
      chatbotInput.value = '';
      handleChatMessage(msg);
    });
  }

  function handleChatMessage(text) {
    appendMessage(text, 'user');
    showTyping();

    setTimeout(() => {
      removeTyping();
      const response = generateResponse(text);
      appendMessage(response, 'bot');
    }, 600 + Math.random() * 800);
  }

  function appendMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `chatbot__message chatbot__message--${sender}`;
    div.innerHTML = `<div class="chatbot__message-content">${text}</div>`;
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function showTyping() {
    const typing = document.createElement('div');
    typing.className = 'chatbot__message chatbot__message--bot';
    typing.id = 'chatbotTyping';
    typing.innerHTML = `
      <div class="chatbot__typing">
        <span class="chatbot__typing-dot"></span>
        <span class="chatbot__typing-dot"></span>
        <span class="chatbot__typing-dot"></span>
      </div>`;
    chatbotMessages.appendChild(typing);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function removeTyping() {
    const typing = document.getElementById('chatbotTyping');
    if (typing) typing.remove();
  }

  function generateResponse(input) {
    const q = input.toLowerCase();

    // Hope Mars Mission / Emirates Mars Mission
    if (q.includes('hope') || q.includes('mars') || q.includes('al amal')) {
      return `The <strong>Hope Probe (Al Amal)</strong> is the UAE's historic Mars orbiter, launched on <strong>July 20, 2020</strong> and arriving at Mars on <strong>February 9, 2021</strong>. It was the Arab world's first interplanetary mission, studying the Martian atmosphere, weather dynamics, and climate. The mission aims to build a complete picture of Mars' atmospheric layers and help scientists understand why Mars lost its hydrogen and oxygen into space.`;
    }

    // Astronaut program
    if (q.includes('astronaut') || q.includes('hazzaa') || q.includes('sultan') || q.includes('neyadi') || q.includes('alneyadi')) {
      return `The <strong>UAE Astronaut Programme</strong> has made historic strides:<br><br>&#8226; <strong>Hazzaa AlMansoori</strong> — First Emirati in space (September 2019), visited the ISS on a Soyuz mission.<br>&#8226; <strong>Sultan AlNeyadi</strong> — First Arab astronaut to complete a <strong>6-month long-duration mission</strong> on the ISS (2023), conducting over 200 scientific experiments and performing a spacewalk.<br><br>The programme is managed by the Mohammed Bin Rashid Space Centre (MBRSC) and continues to select and train future astronauts.`;
    }

    // Agency mission / about
    if (q.includes('mission') || q.includes('about') || q.includes('what is') || q.includes('overview') || q.includes('uae space agency')) {
      return `The <strong>UAE Space Agency</strong> was established in <strong>2014</strong> to regulate and support the space sector in the United Arab Emirates. Its mission is to:<br><br>&#8226; Develop a world-class national space programme<br>&#8226; Advance scientific research and innovation<br>&#8226; Inspire future generations of Emirati scientists and engineers<br>&#8226; Diversify the UAE economy through space technology<br><br>The agency works alongside the <strong>Mohammed Bin Rashid Space Centre (MBRSC)</strong> and has positioned the UAE as a leading spacefaring nation.`;
    }

    // Achievements
    if (q.includes('achievement') || q.includes('milestone') || q.includes('accomplishment') || q.includes('history')) {
      return `Key <strong>UAE Space Achievements</strong>:<br><br>&#8226; <strong>2009</strong> — DubaiSat-1, first Emirati-built Earth observation satellite<br>&#8226; <strong>2013</strong> — DubaiSat-2 launched with higher resolution imaging<br>&#8226; <strong>2014</strong> — UAE Space Agency established<br>&#8226; <strong>2018</strong> — KhalifaSat, fully Emirati-built satellite<br>&#8226; <strong>2019</strong> — Hazzaa AlMansoori becomes first Emirati in space<br>&#8226; <strong>2020</strong> — Hope Probe launches to Mars<br>&#8226; <strong>2021</strong> — Hope Probe enters Mars orbit (first Arab interplanetary mission)<br>&#8226; <strong>2023</strong> — Sultan AlNeyadi's 6-month ISS mission<br>&#8226; <strong>2024</strong> — MBZ-Sat, the region's most advanced imaging satellite`;
    }

    // Satellites
    if (q.includes('satellite') || q.includes('khalifasat') || q.includes('dubaisat') || q.includes('mbz')) {
      return `The UAE has developed several <strong>Earth observation satellites</strong>:<br><br>&#8226; <strong>DubaiSat-1 (2009)</strong> — 2.5m resolution, first Emirati remote sensing satellite<br>&#8226; <strong>DubaiSat-2 (2013)</strong> — 1m resolution, advanced imaging capabilities<br>&#8226; <strong>KhalifaSat (2018)</strong> — The first satellite fully designed and built by Emirati engineers, with 0.7m resolution<br>&#8226; <strong>MBZ-Sat (2024)</strong> — The most advanced commercial imaging satellite in the region with sub-meter resolution<br><br>These satellites support environmental monitoring, urban planning, and disaster response.`;
    }

    // Mars 2117
    if (q.includes('2117') || q.includes('colony') || q.includes('settlement') || q.includes('mars city')) {
      return `<strong>Mars 2117</strong> is the UAE's ambitious 100-year plan to build the first human settlement on Mars by the year 2117. Key elements include:<br><br>&#8226; Development of Mars-related science and technology<br>&#8226; <strong>Mars Science City</strong> — A 1.9 million sq ft simulation facility in the Dubai desert<br>&#8226; Research in sustainable living, food production, and energy for Mars habitation<br>&#8226; International collaboration in space exploration<br><br>This project showcases the UAE's long-term vision for humanity's future in space.`;
    }

    // Moon mission
    if (q.includes('moon') || q.includes('lunar') || q.includes('rashid')) {
      return `The <strong>Rashid Rover</strong> is the UAE's lunar exploration programme:<br><br>&#8226; <strong>Rashid 1</strong> — Launched in November 2022 aboard a SpaceX Falcon 9 as part of the ispace HAKUTO-R mission. Unfortunately, the lander lost contact during descent.<br>&#8226; <strong>Rashid 2</strong> — A follow-up rover mission planned in collaboration with international partners<br><br>Named after the late Sheikh Rashid bin Saeed Al Maktoum, the rover was designed and built by MBRSC to study the lunar surface, soil, and dust environment.`;
    }

    // Contact / visit
    if (q.includes('contact') || q.includes('visit') || q.includes('location') || q.includes('headquarters') || q.includes('address')) {
      return `The <strong>UAE Space Agency</strong> is headquartered in <strong>Abu Dhabi, UAE</strong>.<br><br>&#8226; Website: space.gov.ae<br>&#8226; The <strong>Mohammed Bin Rashid Space Centre (MBRSC)</strong> is located in Dubai<br><br>For inquiries about space programs, partnerships, or career opportunities, you can reach out through the official UAE Space Agency website.`;
    }

    // Careers / jobs
    if (q.includes('career') || q.includes('job') || q.includes('work') || q.includes('hiring') || q.includes('internship')) {
      return `The UAE space sector offers exciting career opportunities:<br><br>&#8226; The <strong>UAE Space Agency</strong> and <strong>MBRSC</strong> regularly recruit engineers, scientists, and researchers<br>&#8226; The <strong>UAE Astronaut Programme</strong> opens applications for astronaut candidates periodically<br>&#8226; Academic programmes and scholarships in space science are available through Emirati universities<br>&#8226; The <strong>National Space Programme</strong> invests in training Emirati nationals in space technology<br><br>Visit the official UAE Space Agency careers page for current openings.`;
    }

    // Greeting
    if (q.match(/^(hi|hello|hey|good morning|good evening|greetings|salaam|marhaba)/)) {
      return `Hello! Welcome to the UAE Space Agency assistant. I'm here to help you learn about the UAE's space programmes, missions, and achievements. Feel free to ask about the <strong>Hope Mars Mission</strong>, <strong>UAE Astronaut Programme</strong>, <strong>satellites</strong>, or anything else space-related!`;
    }

    // Thank you
    if (q.match(/(thank|thanks|shukran)/)) {
      return `You're welcome! If you have any more questions about the UAE's space programmes, feel free to ask anytime. Ad Astra!`;
    }

    // Default fallback
    return `Great question! While I may not have specific information on that topic, here are some areas I can help with:<br><br>&#8226; <strong>Hope Mars Mission</strong> — The UAE's Mars orbiter<br>&#8226; <strong>UAE Astronaut Programme</strong> — Emirati astronauts<br>&#8226; <strong>Satellites</strong> — KhalifaSat, DubaiSat, MBZ-Sat<br>&#8226; <strong>Mars 2117</strong> — Long-term Mars settlement plan<br>&#8226; <strong>Rashid Rover</strong> — Lunar exploration<br>&#8226; <strong>Agency Mission</strong> — About the UAE Space Agency<br><br>Try asking about any of these topics!`;
  }

});
