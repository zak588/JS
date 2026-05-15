// Importa a biblioteca prompt-sync para permitir entrada de dados no teclado.
const prompt = require("prompt-sync");

// Cria a variável idade e converte o valor digitado para número.
let idade = Number(prompt("Digite sua idade: "));

// Cria a variável nome e guarda o nome digitado para nome o valor é digitado pelo usuário.
let nome = prompt("Digite seu nome: ");

if(idade >= 18){
    console.log(nome + " você é o maior de idade.");
}else{
    console.log(nome + "você é menor de idade.");
}                                                                                    