/*const lista = [4, 8, 12, 16];
const r = lista.splice(1, 2);
console.log(lista, r);*/

const lista = [4, 8, 12, 16];
const copia = [...lista];
const r = copia.splice(1, 2);
console.log(lista, r);

//---------------------------

const lista = [4, 8, 12, 16];
const removidos = lista.slice(1, 3);
const novaLista = [
    ...lista.slice(0, 1),
    ...lista.slice(3)
];
console.log(novaLista, removidos);

//explicação: O método splice modifica o array original porque remove diretamente
// os elementos indicados. Nesse caso, remove 8 e 12. Para evitar essa
// que isso aconteça, podemos criar uma cópia do array usando o spread 
// antes de utilizar o splice ou utilizar o método slice, que copia os 
// elementos sem modificar a lista original.