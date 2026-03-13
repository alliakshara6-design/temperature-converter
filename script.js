function convertTemp(){

    let temp=document.getElementById("tempInput").value;
    let unit=document.getElementById("unit").value;
    let result=document.getElementById("result");

    if(temp=="" || isNaN(temp)){
        result.innerHTML="Enter valid number";
        return;
    }

    temp=Number(temp);

    if(unit=="c"){
        let f=(temp*9/5)+32;
        result.innerHTML="Fahrenheit: "+f.toFixed(2)+" °F";
    }

    else{
        let c=(temp-32)*5/9;
        result.innerHTML="Celsius: "+c.toFixed(2)+" °C";
    }

}