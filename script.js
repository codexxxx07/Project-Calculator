let currentDisplay='';

function update(){
    document.querySelector('#display').value=currentDisplay;
}

function clean(){
    currentDisplay='';
    document.querySelector('#display').value=currentDisplay;
}

function one(){
    currentDisplay=currentDisplay + '1';
    document.querySelector('#display').value=currentDisplay;
}

function two(){
    currentDisplay=currentDisplay + '2';
    document.querySelector('#display').value=currentDisplay;
}
function three(){
    currentDisplay=currentDisplay + '3';
    document.querySelector('#display').value=currentDisplay;
}

function four(){
    currentDisplay=currentDisplay + '4';
    document.querySelector('#display').value=currentDisplay;
}

function five(){
    currentDisplay=currentDisplay + '5';
    document.querySelector('#display').value=currentDisplay;
}

function six(){
    currentDisplay=currentDisplay + '6';
    document.querySelector('#display').value=currentDisplay;
}

function seven(){
    currentDisplay=currentDisplay + '7';
    document.querySelector('#display').value=currentDisplay;
}

function eight(){
    currentDisplay=currentDisplay + '8';
    document.querySelector('#display').value=currentDisplay;
}

function nine(){
    currentDisplay=currentDisplay + '9';
    document.querySelector('#display').value=currentDisplay;
}

function zero(){
    currentDisplay=currentDisplay + '0';
    document.querySelector('#display').value=currentDisplay;
}

function add(){
    currentDisplay=currentDisplay + '+';
    document.querySelector('#display').value=currentDisplay;
}

function sub(){
    currentDisplay=currentDisplay + '-';
    document.querySelector('#display').value=currentDisplay;
}

function mul(){
    currentDisplay=currentDisplay + '*';
    document.querySelector('#display').value=currentDisplay;
}

function div(){
    currentDisplay=currentDisplay + '/';
    document.querySelector('#display').value=currentDisplay;
}

function dot(){
    currentDisplay=currentDisplay + '.';
    document.querySelector('#display').value=currentDisplay;
}

function equal(){
    let res=eval(currentDisplay);
    currentDisplay=res;
    document.querySelector('#display').value=currentDisplay;
}

update()



