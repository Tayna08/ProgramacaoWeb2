// Variáveis com var, let e const
var nome = "Alice"; // Escopo de função
let idade = 25; // Escopo de bloco
const cidade = "São Paulo"; // Valor constante

console.log(`Nome: ${nome}, Idade: ${idade}, Cidade: ${cidade}`);
const texto =
  "Olá, " + nome + "! Você tem " + idade + " anos e mora em " + cidade + ".";
console.log(texto);

console.log(process.argv[2], process.argv[3]);
console.log(process.argv);
