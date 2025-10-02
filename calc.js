function addme(){
  var a=parseInt(document.getElementById("box1").value);
  var b=parseInt(document.getElementById("box2").value);
  var c=a+b;
  document.getElementById("box3").value=c;
}
function subme(){
  var a=parseInt(document.getElementById("box1").value);
  var b=parseInt(document.getElementById("box2").value);
  var c=a-b;
  document.getElementById("box3").value=c;
}
function mulme(){
  var a=parseInt(document.getElementById("box1").value);
  var b=parseInt(document.getElementById("box2").value);
  var c=a*b;
  document.getElementById("box3").value=c;
}
function divme(){
  var a=parseInt(document.getElementById("box1").value);
  var b=parseInt(document.getElementById("box2").value);
  if(b===0){
    alert("Error");
  }
  var c=a/b;
  document.getElementById("box3").value=c;
}
function modme(){
  var a=parseInt(document.getElementById("box1").value);
  var b=parseInt(document.getElementById("box2").value);
  var c=a%b;
  document.getElementById("box3").value=c;
}
