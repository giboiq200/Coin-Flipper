var slike = ["/vezbaZaIspit1/slike/head.png","/vezbaZaIspit1/slike/tail.png"]
var slika = document.getElementById("slika")

var glava = 0
var rep = 0

var heads = document.getElementById("head")
var tails = document.getElementById("tail")

const dugmeFlip = document.getElementById("flip")
const dugmeReset = document.getElementById("reset")

dugmeFlip.addEventListener("click", function(){
    var randomBroj = Math.floor(Math.random() * 2)
    var randomSlika = slike[randomBroj]
    if (randomBroj === 0){
        glava += 1
        heads.textContent = `Heads: ${glava}`
    }
    else if (randomBroj === 1){
        rep += 1
        tails.textContent = `Tails: ${rep}`
    }
    console.log(glava)
    console.log(rep)
    slika.src = randomSlika
})

dugmeReset.addEventListener("click", function(){
    glava = 0
    rep = 0
    heads.textContent = `Heads: 0`
    tails.textContent = `Tails: 0`
})