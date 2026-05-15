const prompt = require("prompt-sync")();

let nomes = [];// Cria um array vazio chamado nomes.

for(let i = 0; i < 3; i++){
    let nome = prompt("Digite um nome: ");
    // Pede para o usuário digitar um nome.
    nomes.push(nome); // EXPLICAR!
    // Salva o nome no vetor nomes através da função push.
}

console.log("Nomes cadastrados: ");
// Percorre o array de nomes posição por posição.
for(let i = 0; i < nomes.length; i++){
    console.log(nomes[i]);
    // Exibe cada nome armazenado.
}