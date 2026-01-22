document.addEventListener("DOMContentLoaded", () => {

  const images = document.querySelectorAll(".img");
  const names = document.querySelectorAll(".name");
  const container = document.querySelector(".profile-images");

  let activeIndex = null;

  // Split text
  names.forEach(name => {
    new SplitType(name.querySelector("h1"), {
      types: "chars",
      charClass: "letter"
    });
  });

  const defaultLetters = names[0].querySelectorAll(".letter");

  // Initial states
  gsap.set(defaultLetters, { y: 0 });
  gsap.set(".name:not(.default) .letter", { y: "100%" });

  function hideName(index) {
    if (index === null) return;

    const letters = names[index + 1].querySelectorAll(".letter");

    gsap.killTweensOf(letters);

    gsap.to(letters, {
      y: "100%",
      duration: 0.35,
      ease: "power2.out",
      
    });
  }

  images.forEach((img, index) => {
    const letters = names[index + 1].querySelectorAll(".letter");

    img.addEventListener("mouseenter", () => {
      if (activeIndex === index) return;

      // Hide previous active name
      hideName(activeIndex);

      activeIndex = index;

      gsap.killTweensOf(defaultLetters);

      // Hide default letters when hovering on an image
      gsap.to(defaultLetters, {
        y: "-100%",
        stagger: 0.03,
        duration: 0.45,
        ease: "power2.out",
        
      });

      // Show hovered name letters
      gsap.to(letters, {
        y: 0,
        stagger: 0.03,
        duration: 0.55,
        ease: "power2.out",
        
      });

      // Enlarge hovered image
      gsap.to(img, {
        width: 140,
        height: 140,
        duration: 0.35,
        ease: "power2.out",
       
      });
    });

    img.addEventListener("mouseleave", () => {
      gsap.to(img, {
        width: 70,
        height: 70,
        duration: 0.3,
        ease: "power2.out",
        
      });
    });
  });

  // RESET EVERYTHING WHEN LEAVING IMAGE GROUP
  container.addEventListener("mouseleave", () => {
    // Hide active name first
    hideName(activeIndex);
    activeIndex = null;

    gsap.killTweensOf(defaultLetters);

    // Ensure all other names are hidden before showing default
    names.forEach((name, i) => {
      if (i !== 0) {
        gsap.set(name.querySelectorAll(".letter"), { y: "100%" });
      }
    });

    // Show default letters
    gsap.to(defaultLetters, {
      y: 0,
      stagger: 0.03,
      duration: 0.6,
      ease: "power2.out",
     
    });
  });
});
