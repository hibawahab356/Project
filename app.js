let img = document.querySelector(".img")
// let on = document.querySelector("#on")
// let off = document.querySelector("#off")

let off = document.querySelector("#off")
off.addEventListener("click",() =>{
    if(img.src.includes("onbulb.avif")){
        img.src = "images/offbulb.jpg"
    }
})

let on = document.querySelector("#on")
on.addEventListener("click",() =>{
    if(img.src.includes("offbulb.jpg")){
        img.src = "images/onbulb.avif"
    }
})
