// Animation des blocs
const blocks = document.querySelectorAll(
    '.section-block, .project-block, .experience-block, .skill-block, .language, .contact-block'
);

function revealBlocks() {
    const windowHeight = window.innerHeight;
    blocks.forEach(block => {
        const top = block.getBoundingClientRect().top;
        if (top < windowHeight - 50) {
            block.style.opacity = 1;
            block.style.transform = "translateY(0)";
        }
    });
}
window.addEventListener('scroll', revealBlocks);
window.addEventListener('load', revealBlocks);

// Dark mode toggle
const toggleBtn = document.getElementById('darkModeToggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});
