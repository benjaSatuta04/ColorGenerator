const generateButtonEl = document.querySelector("#generateButton-el")
const generatedColorEl = document.querySelector("#generatedColor-el")
const hexColorCodeEl = document.querySelector("#hexColorCode-el")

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

hexColorCodeEl.addEventListener('click', () => {
    const hexCodeText = hexColorCodeEl.textContent

    navigator.clipboard.writeText(hexCodeText)
    .then(() => {
        alert("Hex code copiado: " + hexCodeText)
    })
    .catch(err => {
        console.error("Falha ao copiar", err)
    })
})
