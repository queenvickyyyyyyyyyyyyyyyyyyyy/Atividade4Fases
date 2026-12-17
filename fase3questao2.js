const numeros = [1, 2, 3, 4, 5];
const [a, , b, ...c] = numeros;
console.log(a, b, c);

//saída: 1 3 [ 4, 5 ] - alternativa a.