function calc(){
  var price=document.getElementById("price").value;
  var qty=document.getElementById("qty").value;
  var total=price*qty;
  document.getElementById("tot").innerHTML=total;
  return false;
}