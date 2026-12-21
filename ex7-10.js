function bodymasu710() {
var x = document.getElementById('input5').value;
var y = document.getElementById('input6').value;
var bmi = Number(x)/Math.pow(Number(y)/100,2);
alert(bmi);

if (bmi < 18.5) 
{ alert('低体重です');}
else if (bmi >=18.5 && bmi<25)
{ alert('標準です');}
if (bmi >=25)
{ alert('肥満です');}
}
