const sketchBoard = document.getElementById('sketchBoard');

function buildGrid(size){
    sketchBoard.innerHTML = '';
    
    sketchBoard.style.gridTemplateColumns = (`repeat(${size}, 1fr)`);
    sketchBoard.style.gridTemplateRows = (`repeat(${size}, 1fr)`);

    for (let i = 0; i < size * size; i++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell')
        sketchBoard.appendChild(cell)
    }

}

    buildGrid(16);


    sketchBoard.addEventListener('mouseover', (e) => {
        if(e.target.classList.contains('grid-cell') && isDrawing) {
            if(currentColor === 'random'){
                e.target.style.backgroundColor = getRandomColor();
            }else{
                e.target.style.backgroundColor = currentColor;
            }
        }
    });

let isDrawing = false ;
document.addEventListener('mousedown', (e) => isDrawing = true);
document.addEventListener('mouseup', (e) => isDrawing = false);


const blackBtn = document.querySelector('.blackBtn')
const greyBtn = document.querySelector('.greyBtn')
const randomBtn = document.querySelector('.randomBtn')
const resetBtn = document.querySelector('.resetBtn')

let currentColor = "black";

blackBtn.addEventListener('click', () => currentColor = 'black');
greyBtn.addEventListener('click', ()=> currentColor = 'gray');
randomBtn.addEventListener('click', ()=> currentColor = 'random');

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`
}

resetBtn.addEventListener('click', ()=> {
    document.querySelectorAll('.grid-cell').forEach(cell=> {
        cell.style.backgroundColor = '';
    })
})


const input = document.querySelector('input');
const submitBtn = document.querySelector('.submitBtn');

submitBtn.addEventListener('click', ()=> {
    const size = parseInt(input.value);
    buildGrid(size)
})