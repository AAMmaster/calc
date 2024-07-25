

let icon = document.getElementById("icon")

icon.addEventListener("click", function () {
    document.getElementById("info").style.transform = "scale(1.3)"
    document.getElementById("info").style.left = "-40px"
    document.getElementById("info").style.top = "-70px"
    document.getElementById("e").style.display = "none"
    document.getElementById("ea").style.display = "inline-block"
    document.getElementById("icon_b").style.display = "inline-block"
    document.getElementById("icon").style.display = "none"

})

let icon_b = document.getElementById("icon_b")

icon_b.addEventListener("click", function () {
    document.getElementById("info").style.transform = "scale(1)"
    document.getElementById("info").style.left = "0px"
    document.getElementById("info").style.top = "0px"
    document.getElementById("e").style.display = "inline-block"
    document.getElementById("ea").style.display = "none"
    document.getElementById("icon_b").style.display = "none"
    document.getElementById("icon").style.display = "inline-block"

})

let number = document.getElementById("ta")
console.log(number);

let ac = document.getElementById("ac")
ac.addEventListener("click" , function () {
number.innerText =" " 
    
})

let del = document.getElementById("del")
del.addEventListener("click" , function () {
    number.innerText =" " 
        
    })
let dar = document.getElementById("dar")
dar.addEventListener("click" , function () {
    number.innerText +=" %"

        
    })
let tagh = document.getElementById("tagh")
tagh.addEventListener("click" , function () {
    number.innerText +=(" /") 
        
    })
let seven = document.getElementById("seven")
seven.addEventListener("click" , function () {
    number.innerText +=Number(7) 
        
    })
let eight = document.getElementById("eight")
eight.addEventListener("click" , function () {
    number.innerText +=Number(8) 
        
    })
let nine = document.getElementById("nine")
nine.addEventListener("click" , function () {
    number.innerText +=Number(9) 
        
    })
let zarb = document.getElementById("zarb")
zarb.addEventListener("click" , function () {
    number.innerText +=" *" 
        
    })
let four = document.getElementById("four")
four.addEventListener("click" , function () {
    number.innerText +=Number(4) 
        
    })
let five = document.getElementById("five")
five.addEventListener("click" , function () {
    number.innerText +=Number(5) 
        
    })
let six = document.getElementById("six")
six.addEventListener("click" , function () {
    number.innerText +=Number(6)
        
    })
// let menha = document.getElementById("menha")
// menha.addEventListener("click" , function () {
//     number.innerText +=" -" 
        
//     })
// let one = document.getElementById("one")
// one.addEventListener("click" , function () {
//     number.innerText +=" " 
        
//     })
// let two = document.getElementById("two")
// two.addEventListener("click" , function () {
//     number.innerText +=" " 
        
//     })
// let three = document.getElementById("three")
// three.addEventListener("click" , function () {
//     number.innerText +=" " 
        
//     })
// let jam = document.getElementById("jam")
// jam.addEventListener("click" , function () {
//     number.innerText +=" " 
        
//     })
// let zero = document.getElementById("zero")
// zero.addEventListener("click" , function () {
//     number.innerText +=" " 
        
//     })
// let dote = document.getElementById("dote")
// dote.addEventListener("click" , function () {
//     number.innerText +=" " 
        
//     })
// let equal = document.getElementById("equal")
// equal.addEventListener("click" , function () {
//     number.innerText +=" " 
        
//     })


let jam = Number(number)
console.log(jam);