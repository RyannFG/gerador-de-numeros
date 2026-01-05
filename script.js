// Simulação de números que mais saíram historicamente na Lotofácil
const numerosFrequentes = [1, 2, 3, 4, 5, 9, 10, 11, 13, 14, 15, 18, 20, 24, 25];

function gerarJogo() {
    const totalNumeros = 25;
    const dezenasParaSortear = 15;
    let jogo = [];

    // 1. Adicionamos uma lógica onde 10 números vêm dos "frequentes" 
    // e 5 são puramente aleatórios para manter o equilíbrio.
    
    // Embaralha os frequentes e pega 10
    const frequentesEmbaralhados = [...numerosFrequentes].sort(() => Math.random() - 0.5);
    jogo = frequentesEmbaralhados.slice(0, 10);

    // 2. Preenche o restante até completar 15 sem repetir
    while (jogo.length < dezenasParaSortear) {
        let numAleatorio = Math.floor(Math.random() * totalNumeros) + 1;
        if (!jogo.includes(numAleatorio)) {
            jogo.push(numAleatorio);
        }
    }

    // 3. Ordena os números para exibição
    jogo.sort((a, b) => a - b);

    exibirNoHTML(jogo);
}

function exibirNoHTML(numeros) {
    const container = document.getElementById('resultado');
    container.innerHTML = ''; // Limpa o sorteio anterior

    numeros.forEach(num => {
        const divBola = document.createElement('div');
        divBola.classList.add('bola');
        divBola.innerText = num.toString().padStart(2, '0');
        container.appendChild(divBola);
    });
}