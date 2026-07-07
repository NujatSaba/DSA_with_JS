let unit_expence= Number(prompt("enter your totals unit that has expenced"));

document.querySelector('#expence').innerText= `Total unit Expences :${unit_expence} unit`;

let bills = 0;

if(unit_expence > 400){
    bills = (unit_expence-400) * 13 ;
    unit_expence = 400;

}
if(unit_expence > 200 && unit_expence <= 400 ){
    bills += (unit_expence-200) * 8 ; //1600
    unit_expence = 200;

}
if(unit_expence > 100 && unit_expence <= 200 ){
    bills += (unit_expence-100) * 6 ; //600
    unit_expence =100;

}

    bills += (unit_expence) * 4 ; //400

document.querySelector('#bill').innerText = `Total Payable bills :  ${bills} Tk` ;