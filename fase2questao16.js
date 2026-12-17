const arr = [1, 2, 3, 4, 5];
const resultado = arr.filter(n => n % 2 === 1).map(n => n * 3).reduce((acc, v) => acc + v, 10);
console.log(resultado);

//saída 37

//explicação: Primeiro, o filter seleciona os números ímpares, 
// resultando em [1, 3, 5]. Depois, o map multiplica cada número por 3. 
// Por último, o reduce soma esses valores começando por 10, resultando em 37.