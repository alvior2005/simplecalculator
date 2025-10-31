function compute(){
    let firstnumber = parseFloat(document.getElementById("firstnumber").value);
    let secondnumber = parseFloat(document.getElementById("secondnumber").value);
    let operator = document.getElementById("operator").value;
    let result = document.getElementById("result");

    switch (operator){
        case "+":
            result = firstnumber + secondnumber;
            break;

        case "-":
            result = firstnumber - secondnumber;
            break;

        case "*":
        result = firstnumber * secondnumber;
        break;

        case "/":
        result = firstnumber / secondnumber;
        break;

    }

    document.getElementById("result").innerText = result;
}