//creating div
let squares;
let button;

function createPromptButton(){
    button = document.createElement('button');
    button.textContent = 'Specify squares';
    button.style.padding = '5px 10px';
    document.body.appendChild(button);
}

createPromptButton();

const divContainer = document.createElement('div');

divContainer.style.width = '97vw';
divContainer.style.height = '97vh';
//divContainer.style.border = '1px solid blue';
divContainer.classList.add('div-container');
document.body.appendChild(divContainer);

function randomNumber(){
    return Math.floor(Math.random() * 256);
}

function createDiv(str, size=6){
    const divInner = document.createElement('div');
   // console.log(`size: ${size}`);

    divInner.style.width = `${size}vw`;
    divInner.style.height = `${size}vh`;
    divInner.style.border = '1px solid skyblue';
    divInner.style.transition = 'border 0.5s ease-in-out';
    divInner.style.display = 'flex';
    divInner.style.alignItems = 'center';
    divInner.style.justifyContent = 'center';
    divInner.textContent = str;
    divInner.classList.add('div-inner');
    divContainer.appendChild(divInner);
}

function createMultipleDivs(num=16){
    for(let i=0; i<num; i++){
        for(let j=0; j<num; j++){
            let squareSide = Math.floor((97 / num));
            //console.log(`square side = ${squareSide}`);
            createDiv(`${i},${j}`, squareSide);
        }
    }
}

createMultipleDivs();

button.addEventListener('click', () => {
    let timeoutID;
    squares = prompt('enter the number of squares (until 100 only): ');

    if(squares > 100){
        alert("Until 100 only")
        return;
    }

    if(divContainer.innerHTML === ''){
        createMultipleDivs(squares);
    }else {
        clearTimeout(timeoutID);
        divContainer.innerHTML = '';
        timeoutID = setTimeout(() => {
            createMultipleDivs(squares);
        });
    }
});

window.addEventListener('mouseover', event => {
    if(event.target.classList.contains('div-inner')){
        event.target.style.backgroundColor = `rgb(${randomNumber()} ${randomNumber()} ${randomNumber()})`;
        event.target.style.border = '3px solid blue';
    }
});

window.addEventListener('mouseout', event => {
    if(event.target.classList.contains('div-inner')){
        event.target.style.backgroundColor = 'initial';
        event.target.style.border = '1px solid skyblue';
    }
});