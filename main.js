const botaoSomar = document.querySelector("div button")
botaoSomar.addEventListener("click", somar)

function somar() {
    const numero1 = document.querySelector("#numebro1").valueAsNumber
    const numero2 = document.querySelector("#numebro2").valueAsNumber

    const resultado = numero1 + numero2

    const paragrafoResultado = document.querySelector("#resultadis")
    paragrafoResultado.innerHTML = `Resultado: ${resultado}`
}