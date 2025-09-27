// Store selected colors
let selectedColors = [];

// Color selection functionality with hover tooltips
document.querySelectorAll('.color').forEach(button => {
    button.addEventListener('click', () => {
        selectedColors.push(button.style.backgroundColor);
        localStorage.setItem('moodColors', JSON.stringify(selectedColors));
    });
});

// Display selected colors in the mood jar (circular format)
window.onload = function () {
    if (document.getElementById("jar-container")) {
        let colors = JSON.parse(localStorage.getItem('moodColors')) || [];
        let jar = document.getElementById("jar-container");
        jar.innerHTML = ""; // Clear previous colors

        colors.forEach(color => {
            let div = document.createElement("div");
            div.style.width = "45px";
            div.style.height = "45px";
            div.style.backgroundColor = color;
            div.style.borderRadius = "50%";
            div.style.margin = "5px";
            jar.appendChild(div);
        });
    }

    // Display advice based on mood
    if (document.getElementById("advice-section")) {
        let negativeColors = ["red", "#FF6961"];
        let hasNegativeMood = colors.some(color => negativeColors.includes(color));

        if (hasNegativeMood) {
            document.getElementById("advice-section").innerHTML = "<strong>Feeling stressed? Take a deep breath, meditate, or go for a walk in nature. 🌿</strong>";
        }
    }
}

// Function to get random advice with animation
function getAdvice() {
    const adviceList = [
        "Stay positive, better days are ahead!",
        "Embrace challenges—they make you stronger!",
        "Small actions lead to big changes.",
        "Surround yourself with uplifting energy.",
        "Take time for yourself today!"
    ];

    let adviceElement = document.getElementById("advice-text");
    adviceElement.innerText = adviceList[Math.floor(Math.random() * adviceList.length)];

    // Add animation effect
    adviceElement.style.fontSize = "28px";
    adviceElement.style.color = "#FFD700";
    adviceElement.style.transition = "0.5s ease-in-out";
}
