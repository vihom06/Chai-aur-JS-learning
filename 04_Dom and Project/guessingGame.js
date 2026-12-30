const randomNumber = Math.floor((Math.random()*100)+1)
console.log(randomNumber);
let previousValue;
let previousGuessesArray = [];
let lowOrHi = document.querySelector(".lowOrHi");
const resetButton = document.createElement("button");
resetButton.textContent = "RESET GAME";

const form = document.querySelector("form")



form.addEventListener('submit', (e) => {
    e.preventDefault();
    const userInput = form.input.value;
    validateInput(userInput);
})



function validateInput(userInput){
    if(!userInput || isNaN(userInput) || userInput<1 || userInput>100){
        alert("Please enter valid number between 1 and 100")
        console.log("Please enter valid number between 1 and 100");
    }
    else{
        compareGuessing(userInput);
    }
}



function compareGuessing(userInput){
    if(userInput == randomNumber){
        form.button.disabled = true
        form.input.disabled = true
        document.querySelector(".lastResult").textContent = "Congrolution!!!! You guessed correct";
        lowOrHi.textContent = ""
        document.querySelector(".resultParas").append(resetButton);
        resetButton.onclick = () => window.location.reload();
        return 0;
    }
    else{
        
        if(userInput < randomNumber){
            lowOrHi.textContent = "Guess Higher!!!"
            form.reset()
        }
        else if(userInput > randomNumber){
            lowOrHi.textContent = "Guess Lower!!!"
            form.reset()
        }
        console.log("OOps your gurss is incorrect, please try once more!!!!!");
    }
    guessRemaining(userInput)
}



function guessRemaining(userInput){
    previousValue = document.querySelector(".lastResult").textContent
    document.querySelector(".lastResult").textContent = previousValue-1;
    previousGuessesArray.push(userInput)

    document.querySelector(".guesses").textContent = previousGuessesArray
    // document.querySelector(".lastResult").textContent = document.querySelector(".lastResult").textContent-1
    
    if(previousValue == 1){
        form.button.disabled = true;
        form.input.disabled = true;
        lowOrHi.innerHTML = `The secret number was ${randomNumber} <br>`
        document.querySelector(".lastResult").textContent = "10 Chanches over!!!!";
        
        
        document.querySelector(".resultParas p:nth-child(3)").append(resetButton);
        // document.querySelector(".resultParas").append(resetButton)

        resetButton.onclick = () => window.location.reload()

    }
}