// Select all animal cards
const animalCards = document.querySelectorAll(".animal-card");

// Background music
const backgroundMusic = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");

backgroundMusic.volume = 0.2;

// Animal sound
let currentSound = null;

// Function that plays an animal sound
function playAnimal(animal) {

    // Stop the previous animal sound
    if (currentSound !== null) {
        currentSound.pause();
    }

    // Remove the active class from all cards
    for (let i = 0; i < animalCards.length; i++) {
        animalCards[i].classList.remove("active");
    }

    // Create and play the animal sound
    currentSound = new Audio("sounds/" + animal + ".mp3");
    currentSound.play();

    // Highlight the selected animal
    const selectedCard = document.getElementById(animal);
    selectedCard.classList.add("active");

   // New JavaScript feature not learned in class:
// The "ended" event occurs when an audio file finishes playing.
// We use it to remove the active class and restore
// the original color of the animal card.

currentSound.addEventListener("ended", function () {
    selectedCard.classList.remove("active");
});
// Click events
for (let i = 0; i < animalCards.length; i++) {

    animalCards[i].addEventListener("click", function () {
        playAnimal(animalCards[i].id);
    });

}

// Keyboard events
document.addEventListener("keydown", function (event) {

    const key = event.key.toLowerCase();

    switch (key) {
        case "l":
            playAnimal("lion");
            break;

        case "e":
            playAnimal("elephant");
            break;

        case "m":
            playAnimal("monkey");
            break;

        case "b":
            playAnimal("bear");
            break;

        case "s":
            playAnimal("snake");
            break;

        case "p":
            playAnimal("parrot");
            break;

        case "w":
            playAnimal("wolf");
            break;

        case "d":
            playAnimal("dog");
            break;
    }
});

// Background music button
musicButton.addEventListener("click", function () {

    if (backgroundMusic.paused) {
        backgroundMusic.play();
    } else {
        backgroundMusic.pause();
    }

});