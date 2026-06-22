
// Alert Button
const alertButton = document.getElementById('alertButton');

let greeting = 'Hello, World!';
let userName = "John Doe";

alertButton.addEventListener('click', function () {
    alert(`${greeting} ${userName}`);
});


// Toggle Button

const menuButton = document.getElementById('menuButton');
const menu = document.getElementById('menu');


 menuButton.addEventListener('click', function (){
     if (menu.style.display === 'none' ) 
        {
        menu.style.display = 'block';
    } else {
        menu.style.display = 'none';
        menu.style.backgroundColor = 'white';
    }
 });



// Increrment / Decrement
const counterDisplay = document.getElementById('counter');
const increment = document.getElementById('increment');
const decrement = document.getElementById('decrement');
const resetCounterBtn = document.getElementById('resetCounterBtn');


let counter = 0;

increment.addEventListener('click', function (){
    counter += 1;
    counterDisplay.textContent = counter;

});

decrement.addEventListener('click', function (){
    counter -= 1;
    counterDisplay.textContent = counter;
});


resetCounterBtn.addEventListener('click', function (){
    counter = 0;
    counterDisplay.textContent = counter;
})


//Form validation

const usernameInput = document.getElementById('username');
const greetButton = document.getElementById('greetButton');
const greetingMessage = document. getElementById('greetingMessage');
const clearInput = document.getElementById('clearButton');

function isValidName(name) {
    const namePattern = /^[a-z A-Z\s]+$/;
    return namePattern.test(name);
}

greetButton.addEventListener('click', function (){
    const username = usernameInput.value.trim();
if (username === '') {
    greetingMessage.textContent = 'Please enter your name.';
}
else if (!isValidName(username)) {
    greetingMessage.textContent = 'Invalid input. Please use only letters.';
}
else {
    greetingMessage.textContent = `Hello, ${username}!`;
}
})

clearInput.addEventListener('click', function (){
    usernameInput.value = '';
    greetingMessage.textContent = '';
});


//DOM manipulation Button

const addParagraphButton = document.getElementById('addParagraphButton');
const paragraphContainer = document.getElementById('paragraphContainer');
const clearText = document.getElementById('clearText');

addParagraphButton.addEventListener('click', function () {
    const newParagraph = document.createElement('p');
    newParagraph.textContent = 'Congratulations on learning Practical Javascript!';
    paragraphContainer.appendChild(newParagraph);
});

clearText.addEventListener('click', function (){
    paragraphContainer.textContent = '';
})


//Reload Page

const reloadPage = document.getElementById('reloadPage');

reloadPage.addEventListener('click', function (){
    location.reload();
});