const button = document.getElementById('eye-candy-button');
const buttonText = document.getElementById('button-text');
const mainCircle = document.getElementById('main-circle');
const glowCircle = document.getElementById('glow-circle');

let clickCount = 0;
const messages = ["Click Me!", "Ooh!", "Again!", "Nice!", "Wow!", "Keep Going!"];

button.addEventListener('click', () => {
    clickCount++;
    const messageIndex = clickCount % messages.length;
    buttonText.textContent = messages[messageIndex];

    // Fun little color change on click
    const hue = (clickCount * 30) % 360; // Cycle through hues
    mainCircle.style.fill = `hsl(${hue}, 100%, 60%)`;
    mainCircle.style.stroke = `hsl(${hue}, 70%, 40%)`;

    // Animate the glow intensity slightly
    glowCircle.style.transition = 'r 0.2s ease-out';
    glowCircle.setAttribute('r', '85'); // Expand glow
    setTimeout(() => {
        glowCircle.setAttribute('r', '80'); // Return to normal
    }, 200);
});

// Add a subtle tilt effect on mouse move over the button
button.addEventListener('mousemove', (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (y / rect.height) * -15; // Max tilt 15deg
    const rotateY = (x / rect.width) * 15;  // Max tilt 15deg

    button.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

// Reset tilt when mouse leaves
button.addEventListener('mouseleave', () => {
    button.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
});

