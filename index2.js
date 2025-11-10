//To Generate a random Dice Number
var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomNumber2 = Math.floor(Math.random() * 6) + 1;


//To Link the number with the image
var randomImageSource1 = "dice" + randomNumber1 + ".png"; //dice1.png - dice6.png
var randomImage1 = "images/" + randomImageSource1;// images/dice1.png - images/dice6.png

var randomImageSource2 = "dice" + randomNumber2 + ".png"; //dice1.png - dice6.png
var randomImage2 = "images/" + randomImageSource2;// images/dice1.png - images/dice6.png

//To return the image
var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", randomImage1);

var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomImage2);


//If player 1 wins
if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = "🚩 Play 1 Wins!";
  }
  else if (randomNumber2 > randomNumber1) {
    document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
  }
  else {
    document.querySelector("h1").innerHTML = "Draw!";
  }
  