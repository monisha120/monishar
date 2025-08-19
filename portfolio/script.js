gsap.from("#name", {duration: 1, y: -50, opacity: 0, ease: "bounce"});
gsap.from("#tagline", {duration: 1, y: 50, opacity: 0, delay: 0.5});
gsap.from("section", {
    scrollTrigger: "section",
    opacity: 0,
    y: 100,
    stagger: 0.3
});