// --------------------------------------
// WELCOME MESSAGE
// --------------------------------------
let gamerName = prompt("What is your first name?");
const welcomeDiv = document.getElementById("welcomeMessage");
welcomeDiv.innerHTML = `<h2 class="welcome">Are you ready to drop the beat, ${gamerName}?</h2>`;

// --------------------------------------
// GLOBAL VARIABLES
// --------------------------------------
let score = 0;
let timeLeft = 30;

// --------------------------------------
// RANDOM NUMBER FUNCTIONS
// --------------------------------------
function getRandomX() {
    let width = $("#gamespace").width();
    return Math.floor(Math.random() * width);
}

function getRandomY() {
    let height = $("#gamespace").height();
    return Math.floor(Math.random() * height);
}

// --------------------------------------
// SCORE FUNCTION
// --------------------------------------
function incrementScore() {
    score++;
    $("#score").html(score + " pts");
}

// --------------------------------------
// TIMER FUNCTION (Project 3 version)
// --------------------------------------
function decrementTimer() {
    timeLeft--;
    $("#timer").html(timeLeft + " seconds left");
}

// --------------------------------------
// IMAGE FUNCTION — RANDOM NOTE (Project 3)
// --------------------------------------
function addImage() {

    // List of all possible neon notes
    const notes = [
        "Assets/note1.png",
        "Assets/note2.png",
        "Assets/note3.png",
    ];

    // Pick one at random
    let randomIndex = Math.floor(Math.random() * notes.length);
    let chosenNote = notes[randomIndex];

    // Add it to the gamespace
    $("#gamespace").append(`<img src="${chosenNote}" class="gameImage">`);
}

// --------------------------------------
// START FUNCTION (Project 3 version)
// --------------------------------------
function startGame() {
    // Disable start button
    $("#start_button").prop("disabled", true);

    // TEST: Show random positions
    alert("Random X: " + getRandomX());
    alert("Random Y: " + getRandomY());

    // TEST: Increment score
    incrementScore();

    // TEST: Decrement timer once
    decrementTimer();

    // TEST: Add a random neon note
    addImage();
}

// --------------------------------------
// DOCUMENT READY
// --------------------------------------
$(document).ready(function () {

    // Start button triggers startGame
    $("#start_button").click(function () {
        startGame();
    });

    // Stylize start button
    $("#start_button").css({
        "width": "150px",
        "height": "60px",
        "font-size": "20px",
        "background-color": "#00eaff",
        "color": "#000",
        "border-radius": "10px",
        "font-weight": "bold",
        "cursor": "pointer"
    });
});
