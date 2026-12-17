const pessoas = [ { nome: 'Ana', cidade: 'SP' }, 
    { nome: 'Lucas', cidade: 'RJ' }, 
    { nome: 'Bruna', cidade: 'SP' }, 
    { nome: 'Caio', cidade: 'MG' } ];

const agrupado = pessoas.reduce((acc, pessoa) => {
    if (!acc[pessoa.cidade]) {
        acc[pessoa.cidade] = [];
    }
    acc[pessoa.cidade].push(pessoa);
    return acc;
}, {});

console.log(agrupado);

/*saída: {
    SP: [{ nome: 'Ana', cidade: 'SP' },
        { nome: 'Bruna', cidade: 'SP' }],

    RJ: [{ nome: 'Lucas', cidade: 'RJ' }],
    
    MG: [{ nome: 'Caio', cidade: 'MG' }]
}*/

//explicação: podemos utilizar o reduce para percorrer o array de pessoas e 
// juntar pela propriedade cidade. O método verifica se já existe um grupo
// para aquela cidade e, caso não exista, cria um novo array. Depois utiliza push
// para adicionar cada pessoa ao grupo correspondente.
