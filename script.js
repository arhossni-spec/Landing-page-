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
    const content = document.createElement('div');
    content.className = 'chatbot__message-content';
    if (sender === 'user') {
      content.textContent = text;
    } else {
      content.innerHTML = text;
    }
    div.appendChild(content);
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

    // Services
    if (q.includes('service') || q.includes('capabilities') || q.includes('offer') || q.includes('what do you do')) {
      return `<strong>Stellar Media</strong> offers end-to-end media services for government agencies:<br><br>&#8226; <strong>Video Production</strong> — 4K/HD, motion graphics, drone footage<br>&#8226; <strong>Digital Strategy</strong> — Social media, web development, digital ads<br>&#8226; <strong>Strategic Communications</strong> — Crisis comms, public affairs, media relations<br>&#8226; <strong>Creative Design</strong> — Branding, infographics, 508-compliant materials<br>&#8226; <strong>Event Production</strong> — Live, virtual & hybrid events with streaming<br>&#8226; <strong>Analytics & Reporting</strong> — Performance dashboards & ROI tracking<br><br>All services are tailored for government compliance and security requirements.`;
    }

    // Credentials / trust
    if (q.includes('credential') || q.includes('clearance') || q.includes('gsa') || q.includes('security') || q.includes('compliance') || q.includes('508') || q.includes('fedramp')) {
      return `<strong>Stellar Media</strong> meets the highest government standards:<br><br>&#8226; <strong>Security Cleared Personnel</strong> — Active clearances at multiple levels<br>&#8226; <strong>GSA Schedule Holder</strong> — Simplified procurement & competitive pricing<br>&#8226; <strong>Section 508 Compliant</strong> — All deliverables meet WCAG 2.1 AA standards<br>&#8226; <strong>FedRAMP Aligned</strong> — Secure production workflows & data storage<br>&#8226; <strong>SBA-Certified</strong> — Small business with a diverse, vetted team<br>&#8226; <strong>98% On-Time Delivery</strong> — Transparent project management & billing`;
    }

    // Process
    if (q.includes('process') || q.includes('how do you work') || q.includes('how does') || q.includes('workflow') || q.includes('steps')) {
      return `Our <strong>5-step process</strong> is designed for government workflows:<br><br><strong>01.</strong> <strong>Discovery & Consultation</strong> — Needs assessment, compliance & objectives<br><strong>02.</strong> <strong>Strategy & Planning</strong> — Milestones, deliverables & KPIs<br><strong>03.</strong> <strong>Production & Development</strong> — Expert execution in secure environments<br><strong>04.</strong> <strong>Review & Compliance</strong> — 508 checks, security reviews & approvals<br><strong>05.</strong> <strong>Launch & Optimization</strong> — Deployment, monitoring & continuous improvement<br><br>We understand procurement timelines and integrate seamlessly with agency workflows.`;
    }

    // Proposal / contact / get started
    if (q.includes('proposal') || q.includes('contact') || q.includes('get started') || q.includes('consultation') || q.includes('pricing') || q.includes('cost') || q.includes('quote')) {
      return `We'd love to help! Here's how to get started:<br><br>&#8226; <strong>Free 30-minute consultation</strong> with our government media specialists<br>&#8226; <strong>Custom proposal</strong> delivered within 5 business days<br>&#8226; <strong>No obligation</strong> — just expert guidance<br>&#8226; <strong>GSA Schedule pricing</strong> available for federal agencies<br><br>Scroll down to our <strong>contact form</strong> or click <strong>"Request a Proposal"</strong> to get started. We respond within 1 business day!`;
    }

    // Results / case studies
    if (q.includes('result') || q.includes('case stud') || q.includes('portfolio') || q.includes('example') || q.includes('client')) {
      return `Here are some of our <strong>proven results</strong>:<br><br>&#8226; <strong>Federal Health Agency</strong> — National awareness campaign reaching 45M+ citizens with a 340% enrollment increase and 12x ROI<br>&#8226; <strong>Department of Defense</strong> — Modernized 200+ hours of training content, reducing onboarding by 60%<br>&#8226; <strong>State Government</strong> — Digital transformation boosting citizen satisfaction by 85% and cutting support calls by 40%<br><br>We've served <strong>50+ government agencies</strong> across <strong>500+ projects</strong> with a <strong>98% satisfaction rate</strong>.`;
    }

    // Video production
    if (q.includes('video') || q.includes('film') || q.includes('production') || q.includes('drone') || q.includes('animation')) {
      return `Our <strong>Video Production</strong> services include:<br><br>&#8226; <strong>4K/HD Production</strong> — Broadcast-quality content for any platform<br>&#8226; <strong>Motion Graphics & Animation</strong> — Engaging visual storytelling<br>&#8226; <strong>Drone & Aerial Footage</strong> — Cinematic perspectives for your projects<br>&#8226; <strong>PSAs & Training Materials</strong> — Mission-critical messaging<br>&#8226; <strong>Documentary-Style Storytelling</strong> — Compelling narratives for agency missions<br><br>All content is produced in secure, compliant environments.`;
    }

    // About / who
    if (q.includes('about') || q.includes('who is') || q.includes('who are') || q.includes('stellar media') || q.includes('company')) {
      return `<strong>Stellar Media</strong> is a trusted government media and communications partner with <strong>15+ years of experience</strong>. We deliver secure, compliant media production and digital communications that help government agencies:<br><br>&#8226; Engage citizens effectively<br>&#8226; Drive transparency and public awareness<br>&#8226; Achieve mission-critical objectives<br><br>We're an SBA-certified small business serving <strong>50+ government agencies</strong> with security-cleared personnel and GSA Schedule pricing.`;
    }

    // Greeting
    if (q.match(/^(hi|hello|hey|good morning|good evening|greetings|salaam|marhaba)/)) {
      return `Hello! Welcome to the Stellar Media assistant. I'm here to help you learn about our <strong>services</strong>, <strong>credentials</strong>, <strong>process</strong>, and how we support government agencies. What would you like to know?`;
    }

    // Thank you
    if (q.match(/(thank|thanks|shukran)/)) {
      return `You're welcome! If you have any more questions about our services or how we can support your agency, feel free to ask anytime.`;
    }

    // Default fallback
    return `Great question! Here are some topics I can help with:<br><br>&#8226; <strong>Our Services</strong> — Video, digital, communications, design & more<br>&#8226; <strong>Credentials</strong> — GSA Schedule, security clearances, 508 compliance<br>&#8226; <strong>Our Process</strong> — How we work with government agencies<br>&#8226; <strong>Case Studies</strong> — Proven results and client success stories<br>&#8226; <strong>Getting Started</strong> — Free consultation & proposals<br><br>Try asking about any of these topics!`;
  }

});
