let compliments = [
    "Я тебя люблю!",
    "Ты самая лучшая!",
    "Ты самая добрая",
    "Ты самая добрая",
    "Ты прекрасна"
];

function generate() {
    let name = document.getElementById('name').value;
    let role = document.getElementById('role').value;

    let randomText = compliments[Math.floor(Math.random()*compliments.length)]

    let message = `С 8 марта, ${role} ${name}! ${randomText}`;

    document.getElementById('output').innerText = message;
    confetti()
}

function confetti(){
    for (let i =0; i<25; i++){
        let conf = document.createElement("div");
        conf.className = "confetti";

        conf.style.left = Math.random() * window.innerWidth + "px";
        conf.style.animationDuration = (Math.random() *3 + 2) + "s";

        document.body.appendChild(conf);
    }
}