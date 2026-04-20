 
let move =``;
let pressedBtn;
let result;
let score = JSON.parse(localStorage.getItem('score'));
let isAutoPlaying = false;
let intervalId;
               

if (!score || score.wins === undefined || score.losses === undefined || score.ties === undefined) {
  score = {
            wins: 0,
            losses: 0,
            ties: 0
        };
}
  
function generateMove(){
    const randomNum = Math.random(); 
    if( randomNum >=0 && randomNum <1/3){
        move = (`Rock`)
    }
    
    else if( randomNum >=1/3 && randomNum <2/3){
        move = (`Paper`)
    }

    else if( randomNum >= 2/3 && randomNum <1 ){
        move = (`Scissor`)
    }
    return move;
}
function compareMove(pressedBtn){

        if(move === pressedBtn){
            result = 'It is a tie.';
            score.ties += 1;
        }

        else if(
            (pressedBtn === 'Rock' && move === 'Scissor') ||
            (pressedBtn === 'Paper' && move === 'Rock') ||
            (pressedBtn === 'Scissor' && move === 'Paper')
        ){
            result = 'You win.';
            score.wins += 1;
        }

        else{
            result = 'You lose.';
            score.losses += 1;
        }

        localStorage.setItem('score', JSON.stringify(score));
         document.querySelector('.js-result').innerHTML = `<span class ="result"> ${result}</span>`;
         document.querySelector('.js-picks').innerHTML=`You: ${pressedBtn} &nbsp;&nbsp;&nbsp;&nbsp; Computer: ${move}`;
        document.querySelector('.js-score').innerHTML = `Wins: ${score.wins} Losses: ${score.losses} Ties: ${score.ties}`;
    }
    function reset(){
        score.wins = 0;
        score.losses = 0;
        score.ties = 0;
        localStorage.setItem('score', JSON.stringify(score));
        document.querySelector('.js-score').innerHTML =`
            Wins: ${score.wins} Losses: ${score.losses} Ties: ${score.ties}`;
     }
     function autoplay(){
        if(!isAutoPlaying){
        intervalId = setInterval(() => {
             const playermove = generateMove(); // player move
            const computerMove = generateMove(); // computer move

            move = computerMove; // set global move for comparison
            compareMove(playermove);
        
        }, 1500);
        isAutoPlaying = true;
        document.querySelector(".js-autoplay").innerHTML='Stop Autoplay';
         }
         else{
            clearInterval(intervalId);
            isAutoPlaying = false;
             document.querySelector(".js-autoplay").innerHTML='Auto Play'
         }
    }
 document.querySelector(".js-rock").addEventListener('click',() => {
            generateMove(); 
            compareMove(`Rock`)})
 document.querySelector(".js-paper").addEventListener('click',() => {
            generateMove(); 
            compareMove(`paper`)})
 document.querySelector(".js-scissor").addEventListener('click',() => {
            generateMove(); 
            compareMove(`scissor`)})
 document.querySelector(".js-reset").addEventListener('click',() => { reset()})
 document.querySelector(".js-autoplay").addEventListener('click',() => { autoplay()})
 document.body.addEventListener('keydown', (event) =>{
    if(event.key === "r" || event.key === "R"){
        generateMove(); 
        compareMove(`Rock`)
    }
    else if(event.key === 'p' || event.key === "P"){
        generateMove();
        compareMove("paper");
    }
    else if(event.key === 's' || event.key === "S"){
        generateMove();
        compareMove("scissor");
    }
    else if(event.key === 'a' || event.key === "A"){
        autoplay();
    }
    else if(event.key === "Backspace" ){
        reset();
    }
    })
