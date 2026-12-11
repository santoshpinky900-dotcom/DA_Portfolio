// Portfolio scroll progress bar
const progressBar = document.createElement("div");

progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    width: 0%;
    background: #38bdf8;
    z-index: 9999;
`;

document.body.appendChild(progressBar);

// Update progress while scrolling
window.addEventListener("scroll", () => {
    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollHeight > 0
            ? (window.scrollY / scrollHeight) * 100
            : 0;

    progressBar.style.width = progress + "%";
});

// Update copyright year
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Pinky Gupta | Data Analyst Portfolio`;
}