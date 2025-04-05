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

let coreMode = 0;
let clickCount = 0;
const coreModes = [
    { hue: 180, text: "Activate" },
    { hue: 270, text: "Analyze" },
    { hue: 60, text: "Transmit" },
    { hue: 0, text: "Standby" }
];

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
        const isActive = shard.classList.contains('active');

        // Clear previously active shard
        clearActiveShard();

        // If it wasn't already active, activate it
        if (!isActive) {
            shard.classList.add('active');
            updateDisplayText(`Shard Info: ${info}`);
             // Apply a slight visual cue on click/activate
             shard.style.transform += ' scale(0.98)'; // Apply tiny scale down
             setTimeout(() => {
                // Remove the temporary scale, the .active class takes over
                shard.style.transform = shard.style.transform.replace(' scale(0.98)','');
             }, 100);
        } else {
            // If it *was* active, clicking again deactivates it and resets display
            updateDisplayText("System Standby...");
            // No need to remove 'active' class here, clearActiveShard already did
        }
    });

    // Re-apply bobble animation when hover/active state ends
    shard.addEventListener('mouseleave', () => {
        if (!shard.classList.contains('active')) {
             shard.style.animationPlayState = 'running';
        }
    });
     shard.addEventListener('transitionend', (event) => {
        // Ensure animation restarts if transition ends and it's not active/hovered
        if (event.propertyName === 'transform' &&
            !shard.matches(':hover') &&
            !shard.classList.contains('active')) {
            shard.style.animationPlayState = 'running';
        }
    });
});

// --- Mouse Parallax/Tilt Effect ---
uiContainer.addEventListener('mousemove', (e) => {
    const rect = uiContainer.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const maxRotateX = 8;
    const maxRotateY = 12;
    const maxTranslate = 15; // Increased parallax effect slightly

    const rotateX = (y / (rect.height / 2)) * -maxRotateX;
    const rotateY = (x / (rect.width / 2)) * maxRotateY;

    // Use requestAnimationFrame for smoother updates
    requestAnimationFrame(() => {
        coreContainer.style.transform = `rotateX(${rotateX * 0.8}deg) rotateY(${rotateY * 0.8}deg)`;
        shardContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        const translateX = (x / (rect.width / 2)) * -maxTranslate;
        const translateY = (y / (rect.height / 2)) * -maxTranslate;
        starBackground.style.transform = `translate(${translateX}px, ${translateY}px)`;
    });
});

uiContainer.addEventListener('mouseleave', () => {
    // Reset tilt using requestAnimationFrame
    requestAnimationFrame(() => {
        coreContainer.style.transform = 'rotateX(0deg) rotateY(0deg)';
        shardContainer.style.transform = 'rotateX(0deg) rotateY(0deg)';
        starBackground.style.transform = 'translate(0px, 0px)';
    });
    // Ensure animations restart if mouse leaves while hovering
    shards.forEach(shard => {
        if (!shard.classList.contains('active')) {
            shard.style.animationPlayState = 'running';
        }
    });
});

function clearActiveShard() {
     shards.forEach(s => {
        const wasActive = s.classList.contains('active');
        s.classList.remove('active');
        // If it was active, ensure animation restarts now
        if(wasActive) {
            s.style.animationPlayState = 'running';
        }
     });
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