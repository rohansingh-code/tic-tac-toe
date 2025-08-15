let boxes=document.querySelectorAll(".box");
let reset=document.querySelector(".reset");
let newGame=document.querySelector("#new");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnX = true;

const winningPatterns=[
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnX){
            box.innerText="x";
            turnX=false;

        }else{
            box.innerText="o";
            turnX=true;
        }
        box.disabled=true;
        checkWinner();
    })
})
const Winner=(val)=>{
    disableAllBoxes();
    let winner=val;
    msg.innerText=`${winner} wins!`;
    msgContainer.classList.remove("hide");

};
const draw=()=>{
    disableAllBoxes();
    msg.innerText=`Draw`;
    msgContainer.classList.remove("hide");

};

const checkWinner = () => {
   
    for (let pattern of winningPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            Winner(pos1);
            return;
        }
    }
    let allFilled = true;
    boxes.forEach((box) => {
        if (box.innerText === "") {
            allFilled = false;
        }
    });

    if (allFilled) {
        draw();
    }
};

const disableAllBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableAllBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const resetGame=()=>{
    turnX=true;
    enableAllBoxes();
    msgContainer.classList.add("hide");
};
newGame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);

