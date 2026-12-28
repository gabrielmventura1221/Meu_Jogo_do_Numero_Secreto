let NumeroLimitedeNumeros = 10;
let NumeroSecreto = gerarNumeroSecreto();
let tentativas = 1;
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
    }
    else if (chute > NumeroSecreto) {
         exibirMensagem(`Você errou! O número secreto é menor! Já ${palavraForam} ${tentativas} ${palavraTentativa} !`);
        }
    else {
        exibirMensagem(`Você errou! O número secreto é maior! Já ${palavraForam} ${tentativas} ${palavraTentativa} !`);
        }
    
    console.log("Número de tentativas:", tentativas);
    tentativas ++;
    limparCampo();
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
}

