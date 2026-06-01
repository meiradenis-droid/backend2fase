const animal = {
    nome: "Zeus",
    especie: "Cachorro", //string
    idade: 4, //number
    vacinado: true, //boolean
    tutor: false
};

console.log(animal.vacinado)
//console.log(animal.idade)

animal.idade = 5;
animal.especie = "labrador";
animal.tutor = true;
console.log(animal.idade)
console.log(animal);

console.log(`O ${animal.especie} chama-se ${animal.nome}!`);
console.log(`Sua idade é ${animal.idade} e sua vacina está em dia: ${animal.vacinado}`);
