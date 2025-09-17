
  // Carousel logic
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  let position = 0;
  const itemWidth = 236; // item width + margin approx

  prevBtn.addEventListener('click', () => {
    position += itemWidth;
    position = Math.min(position, 0);
    track.style.transform = `translateX(${position}px)`;
  });
  nextBtn.addEventListener('click', () => {
    position -= itemWidth;
    const maxMove = -(track.scrollWidth - track.clientWidth);
    position = Math.max(position, maxMove);
    track.style.transform = `translateX(${position}px)`;
  });

  // Hero image tilt effect on mousemove
  const heroImage = document.querySelector('.hero-image img');

  heroImage.addEventListener('mousemove', e => {
    const rect = heroImage.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;
    heroImage.style.transform = `rotateX(${-y/20}deg) rotateY(${x/20}deg)`;
  });
  heroImage.addEventListener('mouseleave', e => {
    heroImage.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });


    document.getElementById('start-journey-btn').addEventListener('click', () => {
    document.getElementById('core-features').scrollIntoView({behavior: 'smooth'});
    console.log('Navigated to Core Features section');
  });
   // On Download Prototype and Get Early Access, redirect to example URLs (replace '#' with real links if available)
  document.getElementById('download-proto-btn').addEventListener('click', () => {
    console.log('Download Prototype clicked - redirect or modal here');
    // window.location.href = 'https://example.com/download';
  });

  document.getElementById('early-access-btn').addEventListener('click', () => {
    console.log('Get Early Access clicked - redirect or modal here');
    // window.location.href = 'https://example.com/early-access';
  });

  // Navbar link active state on scroll
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = Array.from(navLinks).map(link => {
    const selector = link.getAttribute('href');
    return document.querySelector(selector);
  });

  function onScroll() {
    const scrollPos = window.scrollY + 65; // offset for fixed nav height
    sections.forEach((section, idx) => {
      if(section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
        navLinks.forEach(link => link.classList.remove('active'));
        navLinks[idx].classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Contact form submission (fake with console)
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();
    if(name && email && message) {
      console.log(`Received message from ${name}`, { email, message });
      e.target.reset();
      alert(`Thank you, ${name}! Your message was sent.`); // Minimal usability note: this one alert can be removed or replaced with better UI later.
    }
  });
