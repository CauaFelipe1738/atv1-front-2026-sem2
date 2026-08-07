const summonB = document.getElementById("summon")
const text = document.getElementById("text")

let presets = [
    " ",
    "viu? falei que aparece.",
    "Outro texto!",
    "Olha, o que espera que ocorra?",
    "Está acabando os textos, pode parar de apertar",
    "pare"
]
let i = 0;

summonB.addEventListener("click", showText())

function showText(){
    let showText = document.createElement("div")
    showText.textContent = presets[i]
    showText.classList.add("showText")
    showText = text.appendChild(showText)
    i++
    if(i >= presets.length) i = presets.length - 1;
}