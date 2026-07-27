//Um objeto que representa uma coisa no mundo real
const cardapio = [
    { produto: "X-burguer", preco: 18.90, categoria: "LANCHES"},
    { produto: "Polenta frita", preco: 18.00, categoria: "PORÇÕES"},
    { produto: "Laranja", preco: 10.00, categoria: "SUCOS"},
    { produto: "Milkshake", preco: 24.00, categoria: "SOBREMESAS"}
];

//console.log(cardapio);
//console.log(cardapio[2]);
//console.log(cardapio[2].produto);
//console.log(cardapio[2].preco);

const pedido = [];

const cliente = {
    nome: "Jennifer Rochelle",
    fidelidade: true
};

//Função que recebe a lista como parâmetro
function exibirCardapio(lista) {
    console.log("===CARDÁPIO===");
    console.log(`\n1. ${lista[0].produto} - R$ ${lista[0].preco} - ${lista[0].categoria}`);
    console.log(`2. ${lista[1].produto} - R$ ${lista[1].preco} - ${lista[1].categoria}`);
    console.log(`3. ${lista[2].produto} - R$ ${lista[2].preco} - ${lista[2].categoria}`);
    console.log(`4. ${lista[3].produto} - R$ ${lista[3].preco} - ${lista[3].categoria}`);
};

exibirCardapio(cardapio);