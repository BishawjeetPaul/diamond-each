const btn = document.getElementById("animatedBtn");

btn.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    ripple.classList.add("ripple");

    const x = e.clientX - btn.offsetLeft;
    const y = e.clientY - btn.offsetTop;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    ripple.style.position = "absolute";
    ripple.style.width = ripple.style.height = "120px";
    ripple.style.background = "rgba(255,255,255,0.4)";
    ripple.style.borderRadius = "50%";
    ripple.style.transform = "translate(-50%, -50%)";
    ripple.style.animation = "ripple 0.6s linear";

    btn.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
});

/* RIPPLE KEYFRAMES */
const style = document.createElement("style");
style.innerHTML = `
    @keyframes ripple {
        from {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
        }
    }`;
document.head.appendChild(style);


