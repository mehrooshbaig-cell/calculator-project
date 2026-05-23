const inputCalcu = document.getElementById("display");

function appendDisplay(num){
    inputCalcu.value += num;
}

function calcu(num){
    try{
        inputCalcu.value = eval(inputCalcu.value)
    }
    catch(error){
        inputCalcu.value = "eror click C";
    }
}

function delall(){
    inputCalcu.value = "";
}
const tape = document.getElementById("tape");

function addToTape(expression, result) {
    let entry = document.createElement("div");
    entry.textContent = `${expression} = ${result}`;
    entry.onclick = () => {
        display.value = result;
    };
    tape.appendChild(entry);
    tape.scrollTop = tape.scrollHeight; // auto scroll down
    
    // sirf last 10 entries rakho
    if (tape.children.length > 10) {
        tape.removeChild(tape.firstChild);
    }
}

// calcu() function ko isse replace karo:
function calcu() {
    try {
        let expression = display.value;
        let result = eval(expression);
        display.value = result;
        addToTape(expression, result); // tape mein add karo
    } catch {
        display.value = "Error";
    }
}
/// Dark/Light toggle
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.onclick = () => {
    body.classList.toggle("light");
    themeToggle.textContent = body.classList.contains("light") ? "☀️" : "🌙";
};

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if ((key >= '0' && key <= '9') || key === '.') {
        appendDisplay(key);
    }
    
    if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendDisplay(key);
    }
    
    if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calcu();
    }
    
    if (key === 'Backspace') {
        display.value = display.value.slice(0, -1);
    }
    
    if (key === 'Escape' || key.toLowerCase() === 'c') {
        delall();
    }
});