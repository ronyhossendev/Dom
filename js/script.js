let heading = document.querySelector("h1")


console.log(heading.innerText);

// =======================================

let text = document.getElementById("text");
let btn = document.getElementById("btn");
btn.addEventListener("click", function(){
    console.log("text.innertext");
    text.style.color="#b62323"
    text.style.fontSize="50px"
    text.style.background="#927020"
    
});

// ===========================================

let light =document.getElementById("light")
let dark=document.getElementById("dark")

light.addEventListener("click",()=>{
    document.body.style.background="#1a72308d"
}),
dark.addEventListener("click",()=>{
    document.body.style.background="#121212cc"
}),












9