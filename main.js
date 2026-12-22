
    // Replace with your actual Gmail address to receive emails via FormSubmit.co
    const YOUR_EMAIL = 'ankitkumar897955@gmail.com';

    document.addEventListener('DOMContentLoaded', () => {
      const displayEmailEl = document.getElementById('displayEmail');
      const mailtoFallbackEl = document.getElementById('mailtoFallback');
      if (displayEmailEl) displayEmailEl.textContent = YOUR_EMAIL;
      if (mailtoFallbackEl) mailtoFallbackEl.href = `mailto:${YOUR_EMAIL}?subject=Portfolio%20Inquiry`;
    });

    function showToast(msg) {
      const toast = document.getElementById('toast');
      const toastText = document.getElementById('toastText');
      if (!toast || !toastText) return;
      toastText.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2600);
    }

    // Mobile Menu
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const openIcon = document.getElementById('menuOpenIcon');
    const closeIcon = document.getElementById('menuCloseIcon');

    mobileBtn?.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      openIcon.classList.toggle('hidden', isOpen);
      closeIcon.classList.toggle('hidden', !isOpen);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        openIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      });
    });

    // Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Skill Filters + Reset
    const skillPills = document.querySelectorAll('.skill-pill');
    const skillItems = document.querySelectorAll('.skill-item');
    const resetSkillBtn = document.getElementById('resetSkillFilter');

    function filterSkills(cat) {
      skillPills.forEach(p => p.classList.toggle('active', p.dataset.skillFilter === cat));
      skillItems.forEach(item => {
        const show = cat === 'all' || item.dataset.skillCat === cat;
        item.classList.toggle('hidden', !show);
      });
    }
    skillPills.forEach(p => p.addEventListener('click', () => filterSkills(p.dataset.skillFilter)));
    resetSkillBtn?.addEventListener('click', () => {
      filterSkills('all');
      showToast('Skill filters reset');
    });

    // Project Filters
    const projPills = document.querySelectorAll('.proj-pill');
    const projectCards = document.querySelectorAll('.project-card');
    projPills.forEach(p => {
      p.addEventListener('click', () => {
        const cat = p.dataset.projFilter;
        projPills.forEach(btn => btn.classList.toggle('active', btn === p));
        projectCards.forEach(card => {
          const show = cat === 'all' || card.dataset.projCat === cat;
          card.classList.toggle('hidden', !show);
        });
      });
    });

    // Copy Email (iFrame safe)
    document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
      const tmp = document.createElement('input');
      tmp.value = YOUR_EMAIL;
      document.body.appendChild(tmp);
      tmp.select();
      try {
        document.execCommand('copy');
        showToast(`Copied: ${YOUR_EMAIL}`);
      } catch {
        showToast('Could not copy automatically');
      }
      document.body.removeChild(tmp);
    });

    // FormSubmit.co AJAX Handler
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const formStatus = document.getElementById('formStatus');

    function setStatus(type, text) {
      formStatus.className = `form-status ${type}`;
      formStatus.textContent = text;
    }

    contactForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('emailSubject').value.trim();
      const message = document.getElementById('emailMessage').value.trim();

      if (!name || !email || !subject || !message) {
        setStatus('error', 'Please fill in all fields before sending.');
        return;
      }

      submitBtn.disabled = true;
      submitText.textContent = 'Sending...';
      formStatus.className = 'form-status hidden';

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(YOUR_EMAIL)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name, email, _subject: `[Portfolio] ${subject}`, message, _template: 'table' })
        });
        const data = await res.json();
        if (res.ok && (data.success === 'true' || data.success === true)) {
          setStatus('success', 'Message sent successfully! Thank you for reaching out — I will get back to you soon.');
          contactForm.reset();
          showToast('Email sent successfully!');
        } else {
          setStatus('error', data.message || 'Could not send message. Please use the "Send via Gmail / Mail App" button.');
        }
      } catch {
        setStatus('error', 'Network error while sending. Please check your connection or use the Mail App button.');
      } finally {
        submitBtn.disabled = false;
        submitText.textContent = 'Send Message';
      }
    });
