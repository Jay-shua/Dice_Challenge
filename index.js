//To Generate a random Dice Number
var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomNumber2 = Math.floor(Math.random() * 6) + 1;
var image1 = document.querySelectorAll("img")[0];
var image2= document.querySelectorAll("img")[1];


//For first dice
if (randomNumber1 == 1) {

    image1.setAttribute("src", "images/dice1.png");

} else if (randomNumber1 == 2) {

    image1.setAttribute("src", "images/dice2.png");

}else if (randomNumber1 == 3) {

    image1.setAttribute("src", "images/dice3.png");

} else if (randomNumber1 == 4) {

    image1.setAttribute("src", "images/dice4.png");

} else if (randomNumber1 == 5) {

    image1.setAttribute("src", "images/dice5.png");

} else if (randomNumber1 == 6) {

    image1.setAttribute("src", "images/dice6.png");

}

//FOr Second Dice
if (randomNumber2 == 1) {

    image2.setAttribute("src", "images/dice1.png");

} else if (randomNumber2 == 2) {

    image2.setAttribute("src", "images/dice2.png");

}else if (randomNumber2 == 3) {

    image2.setAttribute("src", "images/dice3.png");

} else if (randomNumber2 == 4) {

    image2.setAttribute("src", "images/dice4.png");

} else if (randomNumber2 == 5) {

    image2.setAttribute("src", "images/dice5.png");

} else if (randomNumber2 == 6) {

    image2.setAttribute("src", "images/dice6.png");

}


//Check Winner
if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = "🚩 Play 1 Wins!";
  }
  else if (randomNumber2 > randomNumber1) {
    document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
  }
  else {
    document.querySelector("h1").innerHTML = "Draw!";
  }
  