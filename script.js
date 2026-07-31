function calculator(){
    let firstNumber = Number(document.getElementById('number1').value);
    let secondNumber = Number(document.getElementById('number2').value);
    let answer = firstNumber + secondNumber;
     document.getElementById('result').textContent = 'Answer:'+answer;

}   

