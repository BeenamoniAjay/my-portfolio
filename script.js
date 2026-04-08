const text = [
    "Aspiring DevOps Engineer",
    "DevOps Enthusiast",
    "IT Administrator",
    "Learning DevOps & Cloud"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];

    letter = currentText.slice(0, ++index);

    document.getElementById("typing-text").textContent = letter;

    if(letter.length === currentText.length){

        count++;

        index = 0;

        setTimeout(type, 1500);

    }

    else{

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