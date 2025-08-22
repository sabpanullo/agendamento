let agenda = [
  {
    nome: "Nina",
    telefone: "(19)00000-0000",
    endereco: {
      rua: "Rua Um",
      numero: "123",
      bairro: "Centro"
    },
    CEP: "00.000-00",
    email: "nina@gmail.com"
  },
  {
    nome: "Sabrina",
    telefone: "(19)11111-1111",
    endereco: {
      rua: "Rua Dois",
      numero: "456",
      bairro: "Jardim Paulista"
    },
    CEP: "11.111-11",
    email: "sabrina@gmail.com"
  }
];
 
agenda.push({
  nome: "Gisele",
  telefone: "(19)22222-2222",
  endereco: {
    rua: "Rua Três",
    numero: "789",
    bairro: "Vila Nova"
  },
  CEP: "22.222-22",
  email: "giseli@gmail.com"
});
 
agenda.push({
  nome: "Gabrielli",
  telefone: "(19)33333-3333",
  endereco: {
    rua: "Rua Quatro",
    numero: "101",
    bairro: "São José"
  },
  CEP: "33.333-33",
  email: "gabriele@gmail.com"
});
 
console.log("cliente-0", agenda[0].nome);
console.log("cliente-1", agenda[1].nome);
console.log("cliente-2", agenda[2].nome);
console.log("cliente-3", agenda[3].nome);
 
agenda.splice(2, 1);
 
console.log("\nApós excluir o 3º registro:");
agenda.forEach((contato, index) => {
  console.log(`cliente-${index}: ${contato.nome}`);
});