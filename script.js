const cells=document.querySelectorAll(".card");
let board=["","","","","","","","",""];
let currentPlayer="X";
let gameOver=false;

cells.forEach((cell,index)=>{
    cell.setAttribute("data-index",index);
    cell.addEventListener("click",handleClick);

});

function handleClick(e){
    const index = e.target.getAttribute("data-index");
    if(board[index]!==""||gameOver) return;

    board[index]=currentPlayer;
    e.target.textContent=currentPlayer;

    if(checkWin()){

        alert(currentPlayer+ " wins")
        gameOver=true;
        return;
    }
    if(board.every(c=>c!== "")){
    alert("Draw");
    gameOver=true;
    
}
currentPlayer=currentPlayer==="X"?"O":"X"

}

function checkWin(){
    const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [2,5,8],
    [1,4,7],
    [0,4,8],
    [2,4,6],
    [0,3,6],
];

return winPattern.some(pattern=>
    pattern.every(i=>board[i]===currentPlayer)
);
}





