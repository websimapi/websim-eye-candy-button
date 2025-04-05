const crystalCore = document.getElementById('crystal-core');
const coreText = document.getElementById('core-text');
const coreFacet = crystalCore.querySelector('.crystal-facet');
const coreGlowStop1 = crystalCore.querySelector('.glow-stop-1');
const coreGlowStop2 = crystalCore.querySelector('.glow-stop-2');
const shards = document.querySelectorAll('.crystal-shard');
const displayText = document.getElementById('display-text');
const uiContainer = document.querySelector('.ui-container');
const coreContainer = document.querySelector('.crystal-core-container');
const shardContainer = document.querySelector('.shard-container');
const starBackground = document.querySelector('.background-stars');

const button = document.getElementById('eye-candy-button');
const buttonText = document.getElementById('button-text');
const mainCircle = document.getElementById('main-circle');
const glowCircle = document.getElementById('glow-circle');

let coreMode = 0;
let clickCount = 0;
const coreModes = [
    { hue: 180, text: "Activate" },
    { hue: 270, text: "Analyze" },
    { hue: 60, text: "Transmit" },
    { hue: 0, text: "Standby" }
];
const messages = ["Click Me!", "Ooh!", "Again!", "Nice!", "Wow!", "Keep Going!"];

// --- Core Interaction ---
crystalCore.addEventListener('click', () => {
    coreMode = (coreMode + 1) % coreModes.length;
    const mode = coreModes[coreMode];

    // Update CSS Variable for hue
    document.documentElement.style.setProperty('--core-hue', mode.hue);

    // Update Text
    coreText.textContent = mode.text;

    // Update Display Panel
    updateDisplayText(`Core mode set to: ${mode.text}`);

    // Trigger visual feedback
    crystalCore.style.transform = 'scale(0.9)';
    setTimeout(() => crystalCore.style.transform = 'scale(1)', 150);

    // Deactivate any active shard when core mode changes
    clearActiveShard();
});

// --- Shard Interaction ---
shards.forEach(shard => {
    shard.addEventListener('click', () => {
        const info = shard.dataset.info || "No data available.";

        // Clear previously active shard
        clearActiveShard();

        // Activate current shard
        shard.classList.add('active');
        updateDisplayText(`Shard Info: ${info}`);

         // Optional: slight jiggle effect on click
         shard.style.transform += ' scale(0.9)';
         setTimeout(() => {
            shard.style.transform = shard.style.transform.replace(' scale(0.9)','');
         }, 100);
    });
});

// --- Button Interaction ---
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

// --- Mouse Parallax/Tilt Effect ---
uiContainer.addEventListener('mousemove', (e) => {
    const rect = uiContainer.getBoundingClientRect();
    // Calculate mouse position relative to the center of the container
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Define max rotation angles
    const maxRotateX = 8;
    const maxRotateY = 12;
    const maxTranslate = 10; // Max translation for background parallax

    // Calculate rotation angles based on mouse position
    // Invert Y rotation for natural feel
    const rotateX = (y / (rect.height / 2)) * -maxRotateX;
    const rotateY = (x / (rect.width / 2)) * maxRotateY;

    // Apply tilt to the core and shard container (slight difference for depth)
    coreContainer.style.transform = `rotateX(${rotateX * 0.8}deg) rotateY(${rotateY * 0.8}deg)`;
    shardContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    // Apply parallax translation to the star background
    const translateX = (x / (rect.width / 2)) * -maxTranslate;
    const translateY = (y / (rect.height / 2)) * -maxTranslate;
    // Combine with existing animation transform
    starBackground.style.transform = `translate(${translateX}px, ${translateY}px)`;

    // Add a subtle tilt effect on mouse move over the button
    const buttonRect = button.getBoundingClientRect();
    const buttonX = e.clientX - buttonRect.left - buttonRect.width / 2;
    const buttonY = e.clientY - buttonRect.top - buttonRect.height / 2;

    const rotateButtonX = (buttonY / buttonRect.height) * -15; // Max tilt 15deg
    const rotateButtonY = (buttonX / buttonRect.width) * 15;  // Max tilt 15deg

    button.style.transform = `translateY(-10px) rotateX(${rotateButtonX}deg) rotateY(${rotateButtonY}deg)`;
});

// Reset tilt and parallax when mouse leaves the container
uiContainer.addEventListener('mouseleave', () => {
    coreContainer.style.transform = 'rotateX(0deg) rotateY(0deg)';
    shardContainer.style.transform = 'rotateX(0deg) rotateY(0deg)';
    starBackground.style.transform = 'translate(0px, 0px)';
    // Also reset shard hover states visually if needed (CSS handles this mostly)
});

button.addEventListener('mouseleave', () => {
    button.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
});

function clearActiveShard() {
     shards.forEach(s => s.classList.remove('active'));
}

function updateDisplayText(text) {
    // Add class to trigger animation
    displayText.classList.remove('updated');
    // Force reflow hack to restart animation
    void displayText.offsetWidth;
    displayText.textContent = text;
    displayText.classList.add('updated');
}

// Initialize display
updateDisplayText("System Online. Awaiting Input.");