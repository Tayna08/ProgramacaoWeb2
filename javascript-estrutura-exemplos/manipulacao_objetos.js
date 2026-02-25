let pessoa = {
  nome: "Carlos",
  idade: 30,
  cidade: "Rio de Janeiro",

  show: (dataNascimento) => {
    console.log(
      `Olá, meu nome é ${pessoa.nome} e tenho ${pessoa.idade} anos. Nasci em ${dataNascimento}.`,
    );
  },
};

// Acessar propriedades
console.log(`Nome: ${pessoa.nome}, Idade: ${pessoa.idade}`);

// Adicionar uma nova propriedade
pessoa.profissao = "Engenheiro";
console.log(pessoa);

// Atualizar uma propriedade
pessoa.idade = 31;
console.log(pessoa);

// Chamar o método
pessoa.show("01/01/1990");
