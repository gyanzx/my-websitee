const egg = document.getElementById("egg");
const eggCrack = document.getElementById("egg-crack");
const dinosaur = document.getElementById("dinosaur");
const message = document.getElementById("message");

let tapCount = 0; // Keep track of how many taps have been made
const maxTaps = 5; // The number of taps needed to crack the egg

// Function to handle cracking the egg
function crackEgg() {
    if (tapCount < maxTaps) {
        tapCount++;
        const crackWidth = (tapCount / maxTaps) * 60; // Gradually increase the crack width
        eggCrack.style.opacity = 1;  // Show the crack
        eggCrack.style.width = `${crackWidth}%`; // Increase the crack width with each tap
        message.textContent = `Tap ${maxTaps - tapCount} more times to fully crack the egg!`; // Update message
        
        // If the egg is fully cracked
        if (tapCount === maxTaps) {
            egg.style.transform = "scale(0.8)";  // Shrink the egg to simulate breaking
            egg.style.transition = "transform 1s ease-out";  // Add smooth transition
            dinosaur.style.display = "block";  // Show the dinosaur after egg cracks
            dinosaur.style.opacity = 1;  // Make dinosaur visible smoothly
            message.textContent = "The Dinosaur is out!";
            message.style.fontSize = "2vw";  // Adjust font size after cracking
        }
    }
}

// Event listeners for user interaction
egg.addEventListener("click", crackEgg); // Click on egg to crack it
document.addEventListener("click", (e) => {
    // If user clicks anywhere inside the egg, crack it
    if (egg.contains(e.target) && tapCount < maxTaps) {
        crackEgg();
    }
});
