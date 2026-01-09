const gastos = [50, 120, 80, 200, 30, 150];

let total = 0;

for (let i = 0; i < gastos.length; i++) {
  total += gastos[i];
}

const media = total / gastos.length;

const gastosAltos = [];

for (let i = 0; i < gastos.length; i++) {
  if (gastos[i] > 100) {
    gastosAltos.push(gastos[i]);
  }
}

console.log("Gastos do mês:", gastos);
console.log("Total gasto:", total);
console.log("Média de gastos:", media);
console.log("Gastos acima de R$100:", gastosAltos);
