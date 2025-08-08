// function setDirection (direction){
//     const container = document.getElementById("flexContainer");
//     container.style.flexDirection = direction;
// }

function setDirection (direction){
    const container = document.getElementById("flexContainer");
    alert("cari istiqamet:" + container.style.flexDirection);
    container.style.flexDirection = direction;
    if(direction === 'row'){
container.style.backgroundColor = "rgba(70, 4, 26, 1)"
    } else if( direction === 'column'){
        container.style.backgroundColor = "#f00"
    } else if( direction === 'row-reverse'){
        container.style.backgroundColor = "rgba(255, 188, 188, 1)"
    } else if( direction === 'column-reverse'){
        container.style.backgroundColor = "rgba(28, 4, 4, 1)"}
}

let direction = ["row","column","row-reverse","column-reverse"]
let index = 0;

function chengeDirection(){
      const container = document.getElementById("flexContainer");
      container.style.flexDirection = direction[index]
      index = (index + 1) % direction.length;
}