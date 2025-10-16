var add = document.querySelector(".add");
var h = document.querySelector("h4");
var rem = document.querySelector(".rem");
var con = document.querySelector("#container");
var love = document.querySelector("i");
add.addEventListener("click", function () {
  h.innerHTML = "FRIENDS";
  h.style.color = "green";
});
rem.addEventListener("click", function () {
  h.innerHTML = "Stranger";
  h.style.color = "red";
});
con.addEventListener("dblclick", function () {
  love.style.transform = "translate(-50%,-50%) scale(1)"
   love.style.opacity=0.8

setTimeout(function(){
    love.style.transform = "translate(-50%,-50%) scale(0)"
} ,1000);
setTimeout(function (){
    love.style.transform = "translate(-50%,-50%) scale(0)"
} ,2000);

})