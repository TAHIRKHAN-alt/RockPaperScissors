let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const msgBox=document.querySelector(".msg-container");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");


const genCompChoice=()=>{ 
    let options=["rock", "paper","scissors"];
    let randIdx=Math.floor(Math.random()*3);
     return options[randIdx];
}

const showWinner=(userWin,userChoice,compChoice)=>{ 
    if(userWin){ 
        userScore++;
        userScorePara.innerText=userScore;
        console.log("You win");
        msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
        msgBox.style.backgroundColor="green";
    }
    else{ 
        console.log("You lost");
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText=`You lost! ${compChoice} beats your ${userChoice}`;
        msgBox.style.backgroundColor="red";
    }
}

const drawgame=(userChoice)=>{ 
    
        console.log('game was drawn');
        msg.innerText="Game Drawn!. Play Again";
        msgBox.style.backgroundColor="#081b31";
    
}

const playGame= (userChoice)=>{
    console.log("user choice= "+userChoice); 
    const compChoice= genCompChoice();
    console.log("Comp choice= "+ compChoice);


    if(userChoice===compChoice){ 
        drawgame();
     
    }

    else{ 
        let userWin=true;

        if(userChoice==="rock"){ 
            userWin= compChoice=== "scissors" ? false:true;

        }
        else if(userChoice==="paper"){ 
            userWin= compChoice==="scissors" ? false:true;
        }

        else{ 
            userWin= compChoice==="rock" ? false: true;
        }

        showWinner(userWin,userChoice,compChoice);
    }


}



choices.forEach((choice)=> { 
    choice.addEventListener("click", ()=>{ 
        const userChoice= choice.getAttribute("id");
        playGame(userChoice);
    })
})



