function saudacao(nome) {
  const hello = () => `Bem-vindo ao JavaScript!`;

  return `Olá, ${nome}! ${hello()}`;
}

console.log(saudacao("João"));
