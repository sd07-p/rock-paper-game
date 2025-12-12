let userscore=0;
let compscore=0;

    const choices={
        rock:"✊",
        paper:"🤚",
        scissors:"✌️"

    };
    function play(userchoice)
{    
    if(userscore===5||compscore===5)
        return;
    const choicearray=['rock','paper','scissors'];
    const compchoice=choicearray[Math.floor(Math.random()*3)];




    document.getElementById('User').innerHTML=`🙎‍♀️${choices[userchoice]}`;
    document.getElementById('Computer').innerHTML=`🤖${choices[compchoice]}`;
    let result="";

    if(userchoice === compchoice)
    {
        result="Its a draw";
    }
    else if(
        (userchoice==='rock'&& compchoice==='scissors')||
        (userchoice==='scissors'&& compchoice==='paper')||
        (userchoice==='paper'&& compchoice==='rock')
    )
    {
    result="You win";
    userscore++;
    }
    else {
        result="You loss";
        compscore++;
}

document.getElementById('result').textContent=result;

document.getElementById('score').textContent=`Score:${userscore}-${compscore}`;


if(userscore===5||compscore===5)
{
    const finaltext=userscore===5?"Congraulation!! You won the game":"Ooppss!! Computer won";

    document.getElementById("finalresult").textContent=finaltext;
    document.getElementById("reset").style.display="inline-block";
}
}
function resetGame(){
    userscore=0;
    compscore=0;

    document.getElementById("User").textContent="🙎‍♀️";

    document.getElementById("Computer").textContent="🤖";

    document.getElementById("result").textContent="Make your move";

    document.getElementById("score").textContent="Score:0-0";

    document.getElementById("finalresult").textContent="";

    document.getElementById("reset").style.display="none";
}