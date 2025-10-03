
let nin = document.querySelector("#ninovium")
let nButton = document.querySelector("button#ninovbutton")

function toggleNinov(){
    nin.classList.toggle("hidden")
}
nButton.addEventListener("click", toggleNinov)
let sButton = document.querySelector("form")
let username = document.querySelector("#name")
let elementname = document.querySelector("#elementname")


sButton.addEventListener("submit", () => {
    alert("Thank you for your input!")
})