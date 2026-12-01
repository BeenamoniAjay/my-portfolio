
const text = [
    "IT Administrator",
    "IT Infrastructure Support Engineer",
    "System Administrator",
    "Network Support Engineer",
    "Azure Cloud Support Associate",
    "Windows Server Administrator"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
    if (count === text.length) {
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    const typingElement = document.getElementById("typing-text");

    if (typingElement) {
        typingElement.textContent = letter;
    }

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 1500);
    } else {
        setTimeout(type, 100);
    }
})();

particlesJS("particles-js", {
    particles: {
        number: { value: 80 },
        size: { value: 3 },
        color: { value: "#00ffff" },
        line_linked: {
            enable: true,
            color: "#00ffff"
        },
        move: { speed: 2 }
    }
});
