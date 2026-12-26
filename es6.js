// Exercício módulo 25 — Recursos do ES6+

const alunos = [
    { nome: 'Ana', nota: 8 },
    { nome: 'Bruno', nota: 5 },
    { nome: 'Carla', nota: 6 },
    { nome: 'Diego', nota: 4 },
    { nome: 'Elisa', nota: 9 },
    { nome: 'Felipe', nota: 7 }
];

const aprovados = (lista) => lista.filter(({ nota }) => nota >= 6);

console.log('Todos os alunos:');
alunos.forEach(({ nome, nota }) => console.log(`${nome}: ${nota}`));

console.log('\nAlunos aprovados (nota >= 6):');
aprovados(alunos).forEach(({ nome, nota }) => console.log(`${nome}: ${nota}`));
