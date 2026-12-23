let NumeroLimitedeNumeros = 10;
let NumeroSecreto = parseInt(Math.random() * NumeroLimitedeNumeros) + 1;

console.log("Número secreto:", NumeroSecreto);

function verificarChute(){
    let chute = parseInt(document.getElementById ('chute').value)
    console.log("chute: ", chute);

    if (chute == NumeroSecreto) {
        exibirMensagem('Parabéns você descobriu o número secreto!');
    }
    else if (chute > NumeroSecreto) {
         exibirMensagem("O número secreto é menor");

        }
    else {

        exibirMensagem("O número secreto é maior");
        }
    }

function exibirMensagem(texto){
    let campo = document.querySelector('#mensagem');
    campo.innerHTML = texto;
}

