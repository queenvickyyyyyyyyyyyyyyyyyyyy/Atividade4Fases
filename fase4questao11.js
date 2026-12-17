const matriz = [ [1, 2], [3, 4], [5, 6] ];
const [, [, y], ...resto] = matriz;
console.log(y, resto);

//saída: 4 [ [ 5, 6 ] ] - alternativa b.