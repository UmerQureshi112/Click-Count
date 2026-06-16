let inc = document.querySelector("#inc")
let decre = document.querySelector("#decre")
let reset = document.querySelector("#reset")
let count = document.querySelector("#count");
let a = 0;

inc.addEventListener("click", function () {
      a++;
    count.textContent = a;
   
})

decre.addEventListener("click", function () {
       if (a > 0) {
          a--;
          count.textContent = a 
       }
})

reset.addEventListener("click", function () {
 a = 0;
 count.textContent = a
})