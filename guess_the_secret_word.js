document.addEventListener("DOMContentLoaded", function () {
    const words = ["apple", "banana", "grape", "orange", "mango", "peach", "kiwi"];
    let secretWord = words[Math.floor(Math.random() * words.length)];
    let attempts = 5;
    
    const message = document.getElementById("message");
    const inputField = document.getElementById("guessInput");
    const submitButton = document.getElementById("submitGuess");
    const restartButton = document.getElementById("restartGame");
    const hint = document.getElementById("hint");
    
    hint.textContent = `Hint: The word starts with '${secretWord.charAt(0).toUpperCase()}'`;
    
    function checkGuess() {
        let guess = inputField.value.trim().toLowerCase();
        
        if (guess === "") {
            message.textContent = `Invalid input. You have ${attempts} attempts left.`;
            return;
        }
        
        if (guess === secretWord) {
            message.textContent = "Congratulations! You guessed the secret word!";
            document.body.style.backgroundColor = "#4CAF50";
            submitButton.disabled = true;
            return;
        } else {
            attempts--;
            if (attempts > 0) {
                message.textContent = `Incorrect guess. You have ${attempts} attempts left. Try again!`;
            } else {
                message.textContent = `Game over! The secret word was '${secretWord}'.`;
                document.body.style.backgroundColor = "#FF5733";
                submitButton.disabled = true;
            }
        }
    }
    
    submitButton.addEventListener("click", checkGuess);
    
    inputField.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            checkGuess();
        }
    });
    
    restartButton.addEventListener("click", function () {
        location.reload();
    });
});
