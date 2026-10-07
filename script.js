// this varible show the random number that computer will have in memory to for guess
var mainRandom =  Math.floor(Math.random() * 4);
var firstNum = mainRandom + 1;
var secondNum = firstNum + 1;
var thirdNum = secondNum + 1;

// this var cheak if the number guessed is correct or not and take info the player guessed
var firstHit = false;
var secondHit = false;
var thirdHit = false;
var allCorrectNums = false;
var guessedTime = 0;


while(allCorrectNums == false){

    inputGuess = prompt(`guess three numbers in my mind from 0-6`);

    if(inputGuess == firstNum){
        alert("Hit");
        firstHit = true;
        guessedTime += 1
        
    }else if(inputGuess == secondNum){
        alert("Hit")
        secondHit = true;
        guessedTime += 1
        
    }else if(inputGuess == thirdNum){
        alert("Hit")
        thirdHit = true;
        guessedTime += 1
        
    }else if(inputGuess != firstNum && inputGuess != secondNum && inputGuess != thirdNum && inputGuess >= 0 && inputGuess <=6){
        alert("Missed");
        guessedTime += 1
        
    }else{
        alert("the value is not working");
        guessedTime += 1
        
    }

    if(firstHit == true && secondHit == true && thirdHit == true){
        allCorrectNums = true;
    }else{
        allCorrectNums = false;
    }

}

while(allCorrectNums == true){
    alert(`You successfully guess the Numbers .
        It was ${secondNum} , ${thirdNum} , ${firstNum}. 
        u guessed upto ${guessedTime}`);
    break;
}