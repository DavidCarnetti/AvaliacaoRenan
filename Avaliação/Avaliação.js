// Peça o peso de 5 pessoas e calcule a média desses pesos


let totalPeso = 0;
const numeroDePessoas = 5;

for (let i = 1; i <= numeroDePessoas; i++) {
    let peso = parseFloat(prompt(`Digite o peso da pessoa ${i} em kg:`));
    totalPeso += peso;
}
let mediaPeso = totalPeso / numeroDePessoas;
alert(`A média dos pesos é: ${mediaPeso.toFixed(2)} kg`);




// / 11. Peça dois números e uma operação matemática (+, -, *, /). Calcule e mostre o resultado da operação escolhida.

let n1 = parseFloat(prompt("Digite o primeiro número:"));
let n2 = parseFloat(prompt("Digite o segundo número:"));
let op = prompt("Digite a operação (+, -, *, /):");

let resultado;

switch (op) {
    case "+":
        resultado = n1 + n2;
        break;
    case "-":
        resultado = n1 - n2;
        break;
    case "*":
        resultado = n1 * n2;
        break;
    case "/":
        if (n2 !== 0) {
            resultado = n1 / n2;
        } else {
            alert("Erro: divisão por zero!");
        }
        break;
    default:
        alert("Operação inválida!");
}

if (resultado !== undefined) {
    alert(`Resultado: ${resultado}`);
}




// 28. Peça 10 números e diga quantos deles são negativos.

let negativos = 0;
let positivos = 0;
let pares = 0;
let multiplos7 = 0;

// Pede 10 números
for (let i = 1; i <= 10; i++) {
    let numero = parseInt(prompt("Digite o número " + i + ":"));

    // Verifica negativos e positivos
    if (numero < 0) {
        negativos++;
    } else if (numero > 0) {
        positivos++;
    }

    // Verifica pares
    if (numero % 2 === 0) {
        pares++;
    }

    // Verifica múltiplos de 7
    if (numero % 7 === 0) {
        multiplos7++;
    }
}

// Mostra os resultados
alert(
    "Números negativos: " + negativos + "\n" +
    "Números positivos: " + positivos + "\n" +
    "Números pares: " + pares + "\n" +
    "Múltiplos de 7: " + multiplos7
);