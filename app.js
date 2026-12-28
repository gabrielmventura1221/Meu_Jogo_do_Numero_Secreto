let NumeroLimitedeNumeros = 10;
let NumeroSecreto = gerarNumeroSecreto();
let tentativas = 1;

const ReiniciarJogo = document.querySelector('#reiniciar');
ReiniciarJogo.disabled = true;

console.log("Número secreto:", NumeroSecreto);

function gerarNumeroSecreto (){
    return parseInt(Math.random() * NumeroLimitedeNumeros) + 1;
    
}

function validacaoChute(chute) {

    if (Number.isNaN(chute)){
        exibirMensagem('Apenas números são tentativas válidas!');
        return false;
    }

    else if (chute < 1 || chute > 10){
        exibirMensagem('Apenas chutes entre 1 e 10 são tentativas válidas!');
        return false;
    }
    return true;
}


function verificarChute(){

    let chute = parseInt(document.getElementById ('chute').value)
    console.log("chute: ", chute);
    
    if (!validacaoChute(chute)){
        return;
    }

    let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa"; 
    let palavraForam = tentativas > 1 ? "foram" : "foi";

    if (chute == NumeroSecreto) {
        exibirMensagem(`Parabéns você acertou com ${tentativas} ${palavraTentativa}, o número secreto é ${NumeroSecreto}`);
        document.getElementById ("reiniciar") .classList.replace("btn-secondary","btn-primary");
        ReiniciarJogo.disabled = false;
    
    }
    else if (chute > NumeroSecreto) {
         exibirMensagem(`Você errou! O número secreto é menor! Já ${palavraForam} ${tentativas} ${palavraTentativa} !`);
         limparCampo();
        }
    else {
        exibirMensagem(`Você errou! O número secreto é maior! Já ${palavraForam} ${tentativas} ${palavraTentativa} !`);
        limparCampo();
        }
    
    console.log("Número de tentativas:", tentativas);
    tentativas ++;
    }
    


function limparCampo () {
    let chute = document.querySelector('#chute');
    chute.value = '';

}


function exibirMensagem(texto){
    let campo = document.querySelector('#mensagem');
    campo.innerHTML = texto;
}

function reiniciarJogo() {
limparCampo();
tentativas = 1;
exibirMensagem(' ');
NumeroSecreto = gerarNumeroSecreto();
console.log("Número secreto:", NumeroSecreto);
document.getElementById ("reiniciar") .classList.replace("btn-primary","btn-secondary");
ReiniciarJogo.disabled = true;
}

