let cartcount=0;
const buttons=document.querySelectorAll(".product button");
const count=document.getElementById("cartcount");
buttons.forEach(function(button) {
    button.addEventListener("click",function() {
        cartcount++;
        count.textContent=cartcount;
        alert("Product Added!");
    });
});