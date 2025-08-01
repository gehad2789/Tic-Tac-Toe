let container=document.querySelector('.gameCont');
let info=document.querySelector('.info');
let resetbtn=document.querySelector('.reset');
const startCells=[
    '','',''
    ,'','',''
    ,'','',''
];

info.textContent='circle goes first';

let go='circule';

const winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];


let winnerfound=false;


function gameBoard(){
    startCells.forEach((ele,index)=>{
        cellEle=document.createElement('div');
        cellEle.classList.add('square');


        cellEle.addEventListener('click',addGo);//each time i click  add go will add [cir/cross]
        

         cellEle.id=index;
       container.appendChild(cellEle);

    })
}
gameBoard();

function addGo(e){//e.target =square i clicked
    const forDisplay=document.createElement('div');
    forDisplay.classList.add(go);
    e.target.append(forDisplay);//append fordisplaydiv into square i clicked 
    go  =go ==='circule'?'cross':'circule';
    info.textContent=`now it's ${go} turn `;
    /*
    removeEventListener :to detach an event handler that was previously added with addEventListener.
     This is useful when you want to stop an element from responding to a specific event 
element.removeEventListener('event', handlerFunction);
You must pass a named function (not an anonymous function) to both addEventListener and removeEventListener.



*/
    e.target.removeEventListener('click',addGo);
    checkScore();

};

function checkScore(){
    const allSquares=document.querySelectorAll('.square');

    winPattern.forEach(arr=>{
       const circleWin= arr.every(cell=>allSquares[cell]//t/f
       .firstChild?.classList.contains('circule'));//now we ask if first correspond(firstchld/match) arr of first pattern ]
       //  has a alss square, now allsquares[cell] may match one of winpatterns [if circule wins]
              const crossWin=arr.every(cell=>allSquares[cell].firstChild?.classList.contains('cross'));



    


       if (circleWin){
            info.innerHTML='circle wins !'
            allSquares.forEach(square=>{
                square.removeEventListener('click',addGo);
                resetbtn.classList.remove('d-none');



            });
            winnerfound=true;

       }else if(crossWin){
        info.innerHTML='cross wins !';
                    allSquares.forEach(square=>{
                square.removeEventListener('click',addGo);
                resetbtn.classList.remove('d-none');


            });
            winnerfound=true

       }


   
    } );


                const isDraw=[...allSquares].every(sq=>sq.firstChild);


     if(!winnerfound &&isDraw){
        info.innerHTML = "It's a draw!";
                        resetbtn.classList.remove('d-none');
    }

};

resetbtn.addEventListener('click',()=>{
                        setTimeout(() => {
        location.reload();
    }, 200); 
})
