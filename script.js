function calculate(operator){


    let num1=Number(document.querySelector("#num1").value);
    let num2=Number(document.querySelector("#num2").value);


    let result=0;


    if (operator == "+"){
        result=num1+num2;
    }
    else if(operator == "-"){
        result=num1-num2;
    }
    else if(operator=="*"){
        result=num1*num2;
    }
    else{
        if(num2==0){
            document.querySelector("#result").innertext="Can't divide by zero!";
        }
        else{
            result=num1/num2;
        }
    }
    document.querySelector("#result").innerText="Result: "+  result ;
}


function clearCalculate(){
    document.querySelector("#num1").value=" ";
    document.querySelector("#num2").value=" ";
    document.querySelector("#result").innerText="Result: 0";
}

