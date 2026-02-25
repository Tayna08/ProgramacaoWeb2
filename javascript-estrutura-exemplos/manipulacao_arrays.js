let frutas = ["Maçã", "Banana", "Laranja"];

// Acessar um elemento
console.log(frutas[1]); // Banana

// Adicionar um elemento
frutas.push("Manga");
console.log(frutas);

// Remover o último elemento
frutas.pop();
console.log(frutas);

for (let fruta of frutas) {
  console.log(`Fruta: ${fruta}`);
}

frutas.forEach((fruta, indice) => {
  console.log(`Índice ${indice}: ${fruta}`);
});

frutas = frutas.map((fruta) => fruta.toLowerCase());
console.log(frutas);
