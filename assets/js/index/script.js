document.addEventListener("DOMContentLoaded", () => {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
  gsap.registerPlugin(ScrollTrigger, SplitText);

  /* ----------------------------------
     PAGE LOAD ANIMATIONS
  ---------------------------------- */

  // Logo scale-in animation
  gsap.from("header .logo", {
    scale: 0,
  });

  // Split text animation for heading
  SplitText.create("h1", {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        y: 420,
        duration: 0.8,
      });
    },
  });

  // Divider width animation
  gsap.from(".divider", {
    width: 0,
    duration: 1,
  });

  /* ----------------------------------
     HEADER SCROLL EFFECT
  ---------------------------------- */

  gsap.to("header", {
    backdropFilter: "blur(300px)",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    width: "49%",
    "--header-color": "#121212",
    scrollTrigger: {
      trigger: "main",
      start: "top top",
      end: "+=100",
      scrub: 1,
    },
  });

  /* ----------------------------------
     HERO SECTION SCROLL ANIMATION
  ---------------------------------- */

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "+=120%",
      scrub: 1,
      pin: true,
      invalidateOnRefresh: true,
    },
  });

  // Elements used for clip-path calculation
  const hero = document.querySelector(".hero-section");
  const col2 = document.querySelector(".col-2");

  // Dynamically calculate inset values for clip-path
  function getInset() {
    const heroRect = hero.getBoundingClientRect();
    const colRect = col2.getBoundingClientRect();

    const verticalOffset = 90;

    return {
      top: colRect.top - heroRect.top + verticalOffset,
      left: colRect.left - heroRect.left,
      right: heroRect.right - colRect.right,
      bottom: heroRect.bottom - colRect.bottom + verticalOffset,
    };
  }

  // Video mask animation
  tl.to(
    ".video-wrapper",
    {
      clipPath: () => {
        const i = getInset();
        return `inset(${i.top}px ${i.right}px ${i.bottom}px ${i.left}px round var(--radius))`;
      },
      ease: "power2.out",
      duration: 1,
    },
    0,
  );

  // Video scale animation
  tl.to(
    ".video-inner",
    {
      scale: 0.8,
      ease: "power2.out",
      duration: 1,
    },
    0,
  );

  // Fade out hero content
  tl.to(
    ".hero-content",
    {
      opacity: 0,
      ease: "power2.out",
      duration: 1,
    },
    0,
  );

  // Left column images animation
  tl.from(
    ".col-1 img",
    {
      x: "-200%",
      y: "150%",
      stagger: 0.15,
      ease: "power3.out",
      duration: 1,
    },
    "-=0.6",
  );

  // Right column images animation
  tl.from(
    ".col-3 img",
    {
      x: "200%",
      y: "150%",
      stagger: 0.15,
      ease: "power3.out",
      duration: 1,
    },
    "-=0.8",
  );
});
