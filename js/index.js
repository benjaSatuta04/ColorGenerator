let generateButtonEl = document.querySelector("#generateButton-el")
let generatedColorEl = document.querySelector("#generatedColor-el")
let hexColorCodeEl = document.querySelector("#hexColorCode-el")

let letter = "123456789abcdef"
let randomLetter = ""

function generateHexCode() {
    hexColorCodeEl.textContent = "#"

    for ( let i = 1; i <= 6; i++ ) {
        randomLetter = letter[ Math.floor(Math.random() * letter.length) ]
        hexColorCodeEl.textContent += randomLetter
    }

    generatedColorEl.style.background = hexColorCodeEl.textContent
}