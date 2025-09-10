import{PALAVRAS_RUINS} from "./palavrasruins.js"; 

const botaoMostraPalavras = document.querySelector ('#botao_palavrachave'); 

botaoMostraPalavras.addEventListener ('click', mostraPalavrasChave);

function mostraPalavrasChave () {
    const texto = document.querySelector ('#entrada_de_texto').value;
    const campoResultado = document.querySelector ('#resultado_palavrachave');
    const palavraschave = processaTexto (texto);

    campoResultado.textContent = palavraschave.join(",");
}