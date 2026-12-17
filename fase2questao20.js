const valores = [5, 8, 12, 8, 3];
const a = valores.find(v => v === 8);
const b = valores.filter(v => v === 8);
const c = valores.some(v => v === 8);
console.log(a, b, c);

//explicação: O find retorna só o primeiro elemento que atende à condição,
// nesse caso, 8. O filter retorna todos os elementos que atendem à condição, 
// resultando em [8, 8]. Já o some verifica se pelo menos um elemento atende à 
// condição e retorna true ou false, já existe o número 8 no array ele retorna true.