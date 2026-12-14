function add(){
a=Number(document.getElementById("num1").value);
b=Number(document.getElementById("num2").value)
sum=a+b
document.getElementById("result").innerHTML="Result: "+sum
}
function sub(){
a=Number(document.getElementById("num1").value);
b=Number(document.getElementById("num2").value)
sub=a-b
document.getElementById("result").innerHTML="Result: "+sub
}
function mul(){
a=Number(document.getElementById("num1").value);
b=Number(document.getElementById("num2").value)
mul=a*b
document.getElementById("result").innerHTML="Result: "+mul
}
function div(){
a=Number(document.getElementById("num1").value);
b=Number(document.getElementById("num2").value)
div=a/b
document.getElementById("result").innerHTML="Result: "+div
}