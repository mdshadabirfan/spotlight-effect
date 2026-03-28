const root = document.documentElement;
const box = document.querySelector("#box");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

box.addEventListener("mousemove", (e) => {
    const rect = box.getBoundingClientRect();

    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

function animate() {
    // smooth follow (lerp)
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;

    root.style.setProperty("--x", currentX + "px");
    root.style.setProperty("--y", currentY + "px");

    requestAnimationFrame(animate);
}

animate();