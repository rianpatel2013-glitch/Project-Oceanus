// fade things in when you scroll to them
const items = document.querySelectorAll(
    ".banner h1, .banner p, .photo, .text, .center-block h2, .tagline, .facts div"
);

// skip the animation if the person turned motion off
const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!noMotion && "IntersectionObserver" in window) {
    const watcher = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                watcher.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    items.forEach((item) => {
        item.classList.add("reveal");
        watcher.observe(item);
    });
}