let nomes = ["Thierry", "Renan", "Guilherme", "Eriosvaldo", "Letícia"];
nomes.forEach(function(nome, indice){
    console.log("Índice:",indice,"Nome: ",nome);
})

const numeros = [0,1,2,3,4,5];
console.log(numeros);
const dobrados = numeros.map(numeros => numeros * 2);
console.log(dobrados);
const impar = numeros.filter(numeros => numeros % 2 != 0);
console.log(impar);
