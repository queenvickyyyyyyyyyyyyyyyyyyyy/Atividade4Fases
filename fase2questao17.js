/*const arr = [10, 15, 22, 34, 45, 60];
const processado = arr.filter(n => n % 3 === 0).map(n => ({ original: n, metade: n / 2 
})).reduce((acc, obj) => acc + obj.metade, 0);
console.log(processado);*/

const arr = [10, 15, 22, 34, 45, 60];
let processado = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 3 === 0) {
        let metade = arr[i] / 2;
        processado = processado + metade;
    }
}
console.log(processado);

//saída 60

//explicação: O código utiliza um for para percorrer todos os números do array e 
// um if para verificar quais são divisíveis por 3, deois calcula a metade 
// de cada número selecionado e soma os resultados na variável processado. Os números 
// selecionados são 15, 45 e 60, e a soma de suas metades é 60.