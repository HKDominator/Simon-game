var colors = ["red", "blue", "green","yellow"];
var gamePattern = [];
var userClickedPattern = [];
var level = 0;

function nextSequence()
{
    var randomNumber = Math.floor(Math.random() * 3);
    return randomNumber;
}

function restart()
{
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
}

function playSound(color)
{
    $("#" + color).fadeOut(100).fadeIn(100);
    var audio = new Audio("sounds/" + color + ".mp3");
    audio.play();
}

function animatePress( currentColor )
{
    $("#" + currentColor).addClass("pressed");
    setTimeout(function()
{
    $("#" + currentColor).removeClass("pressed");
}, 100);
}

function pickNextColor()
{
    var randomChosenNumber = nextSequence();
    var buttonColor = colors[randomChosenNumber];
    userClickedPattern = [];
    gamePattern.push(buttonColor);
    console.log(gamePattern);
    playSound(buttonColor);
    level ++;
    $("h1").text("Level " + level);
}

function checkAnswer( currentLevel )
{
    if( userClickedPattern[currentLevel] !== gamePattern[currentLevel] )
    {
        var audio = new Audio("sounds/wrong.mp3");
        audio.play();
        $("body").addClass("game-over");
        $("h1").text("Game over, Press any key to Restart");
        setTimeout(function()
        {
            $("body").removeClass("game-over");
        }, 200);
        restart();
    }
    if( currentLevel === gamePattern.length - 1 )
    {
        setTimeout(function(){
            pickNextColor();
        }, 1000);
        
    }
}

$(document).keypress(function(){
    if( level === 0 )
    {
        $("h1").text("Level " + level);
        pickNextColor();
    }
});

$(".btn").click(function()
{
    var userChosenColor = $(this).attr("id");
    userClickedPattern.push(userChosenColor);
    console.log(userClickedPattern);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    console.log(userClickedPattern.length);
    checkAnswer(userClickedPattern.length - 1);
})