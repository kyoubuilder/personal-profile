/* -------------------------------------------------------
   PERSONAL IDENTITY WEBSITE
   Scroll effects and small interactions.
-------------------------------------------------------- */
document.documentElement.classList.add("js-ready");

window.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressBar = document.querySelector("#progress-bar");

  // Reading progress at the top of the page.
  function updateProgress() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // If GSAP didn't load, leave the content visible and fully usable.
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined" || prefersReducedMotion) {
    document.documentElement.classList.remove("js-ready");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance: each letter arrives with a small stagger.
  gsap.to(".hero-letter, .hero-dot", {
    y: 0, opacity: 1, duration: 1.05, stagger: 0.09,
    ease: "power3.out", delay: 0.2
  });
  gsap.to(".hero-eyebrow, .hero-bottom", {
    opacity: 1, duration: 0.8, stagger: 0.2, delay: 0.75, ease: "power2.out"
  });
  gsap.from(".hero-orbit", {
    scale: 0.7, opacity: 0, duration: 1.8, delay: 0.3, ease: "power2.out"
  });

  // Intro typography moves gently into view.
  gsap.from(".intro-heading", {
    y: 70, opacity: 0, duration: 1.1, ease: "power3.out",
    scrollTrigger: { trigger: ".intro", start: "top 65%", once: true }
  });
  gsap.from(".intro-copy", {
    y: 35, opacity: 0, duration: 0.9, delay: 0.15, ease: "power2.out",
    scrollTrigger: { trigger: ".intro-copy", start: "top 85%", once: true }
  });

  // Identity section: pinned stage changes its words as the user scrolls.
  const identitySlides = [
    { word: "CREATE", number: "01", description: "Turning a thought into something real.<br>Even if it starts with one small line of code." },
    { word: "EXPLORE", number: "02", description: "Following questions into new places.<br>Staying curious about what I don't know yet." },
    { word: "BECOME", number: "03", description: "Learning as I go, one step at a time.<br>There's always more room to grow." }
  ];
  const word = document.querySelector("#identity-word");
  const number = document.querySelector("#identity-number");
  const description = document.querySelector("#identity-description");
  const identityProgress = document.querySelector("#identity-progress");

  identitySlides.forEach((slide, index) => {
    ScrollTrigger.create({
      trigger: `.identity-trigger[data-identity="${index}"]`,
      start: "top center",
      end: "bottom center",
      onEnter: () => showIdentity(index),
      onEnterBack: () => showIdentity(index)
    });
  });

  function showIdentity(index) {
    const slide = identitySlides[index];
    gsap.to([word, number, description], {
      opacity:  0, y: -12, duration: 0.18, onComplete: () => {
        word.textContent = slide.word;
        number.textContent = slide.number;
        description.innerHTML = slide.description;
        gsap.fromTo([word, number, description],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" }
        );
      }
    });
    identityProgress.style.width = `${((index + 1) / identitySlides.length) * 100}%`;
  }

  // A restrained reveal for link rows, not a repeated whole-section fade.
  gsap.from(".link-row", {
    x: -28, opacity: 0, stagger: 0.12, duration: 0.75, ease: "power3.out",
    scrollTrigger: { trigger: ".link-list", start: "top 75%", once: true }
  });

  // Statement text subtly scales down into its final position.
  gsap.from(".statement-text", {
    scale: 1.12, opacity: 0.2, duration: 1.1, ease: "power2.out",
    scrollTrigger: { trigger: ".statement", start: "top 65%", once: true }
  });
  gsap.from(".closing-main h2", {
    y: 55, opacity: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: ".closing", start: "top 60%", once: true }
  });

  // Refresh measurements after fonts finish loading, if supported.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
});
