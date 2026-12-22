let NumeroLimitedeNumeros = 100;
let NumeroSecreto = parseInt(Math.random() * NumeroLimitedeNumeros) + 1;

console.log("Número secreto:", NumeroSecreto);

function verificarChute(){
    let chute = parseInt(document.getElementById ('chute').value)
    console.log("chute: ", chute);
}