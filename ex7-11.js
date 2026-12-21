function uruudosi711() {
var year = Number(document.getElementById('year').value);

  if((year %4 ==0 && year % 100 !=0) || year % 400 ==0) 
  {alert(year + '年はうるう年です');}
  else {alert(year + '年は平年です');}
}
  
