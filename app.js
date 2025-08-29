let rock=document.querySelector(".rock");
let paper=document.querySelector(".paper");
let scissors=document.querySelector(".scissors");
let user=document.querySelector(".user")
let comp=document.querySelector(".comp")
let final=document.querySelector(".final")
let userchoice=document.querySelector(".choiceuser");
let compchoose=document.querySelector(".choicecomp")
rock.addEventListener("click",()=>{
    playgame("rock")
})
paper.addEventListener("click",()=>{
    playgame("paper")
})
scissors.addEventListener("click",()=>{
    playgame("scissors")
})

function playgame(userchoose){
    const options=["rock","paper","scissors"]
    let compchoice=options[Math.floor(Math.random()*options.length)]; 
    //math.random is used to generate random numbers between 0 and 1 multiply with array length means 
    //getting decimal numbers b/w 0 and arr length eg 0.1*3=0.3 0.9*3=2.7 
    // math.floor is used to round off the number 0.3=0 means options[0] =rock
    userchoice.innerText=userchoose;
    compchoose.innerText=compchoice;
    let result=""
    if(userchoose===compchoice){
        result="Draw"
    }
    else if((userchoose=="rock"&&compchoice=="paper")||(userchoose=="paper"&&compchoice=="scissors")||(userchoose=="scissors"&&compchoice=="rock")){
        result="Computer wins"
        comp.firstElementChild.innerText=parseInt(comp.firstElementChild.innerText)+1
    }
    else if((userchoose=="paper"&&compchoice=="rock")||(userchoose=="scissors"&&compchoice=="paper")||(userchoose=="rock"&&compchoice=="scissors")){
        result="User wins"
        user.firstElementChild.innerText=parseInt(user.firstElementChild.innerText)+1 
    }
    
    final.innerText=result;
    final.style.visibility="visible";
}
