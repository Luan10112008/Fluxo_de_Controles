function ex01() {
    let n = Number(prompt("Número: "));
    if (n > 0) console.log("Positivo");
}

function ex02() {
    let n = Number(prompt("Número: "));
    console.log(n % 2 === 0 ? "Par" : "Ímpar");
}

function ex03() {
    let t = prompt("Turno (M/T/N): ");
    if (t === "M") console.log("Bom dia");
    else if (t === "T") console.log("Boa tarde");
    else console.log("Boa noite");
}

function ex04(){
     let a = Number(prompt("A: "));
    let b = Number(prompt("B: "));
    console.log("Maior:", a > b ? a : b);
}

function ex05() {
    let n = Number("Número: ");
    console.log(n >= 0 ? "Positivo" : "Negativo");
}
 
function ex06() {
let op = Number(prompt("1-Início 2-Sobre 3-Sair: "));
    switch (op) {
        case 1: console.log("Início"); break;
        case 2: console.log("Sobre"); break;
        case 3: console.log("Sair"); break;
    }
}

function ex07() {
    let i = 1;
    while (i <= 5) console.log(i++);
}

function ex08() {
    let i = 5;
    do console.log(i--);
    while (i >= 1);
}

function ex09() {
    for (let i = 1; i <= 10; i++) console.log(i);
}

function ex10() {
    let soma = 0;
    for (let i = 1; i <= 10; i++) soma += i;
    console.log("Soma:", soma);
}

function ex11() {
    let arr = [1, 2, 3];
    for (let i = 0; i < arr.length; i++) console.log(arr[i]);
}

function ex12() {
    let arr = [1, 2, 3];
    for (let num of arr) console.log(num);
}

function ex13() {
     let obj = { nome: "Luan", idade: 17, cidade: "Sorocaba" };
    for (let chave in obj) console.log(chave, obj[chave]);
}

function ex14() {
    for (let i = 1; i <= 10; i++) {
        if (i === 5) break;
        console.log(i);
    }
}

function ex15() {
    for (let i = 1; i <= 10; i++) {
        if (i === 7) continue;
        console.log(i);
    }
}

function ex16() {
      let nota = Number(prompt("Nota: "));
    if (nota < 6) console.log("Reprovado");
    else if (nota < 8) console.log("Recuperação");
    else console.log("Aprovado");

}

function ex17() {
    let n = Number(prompt("Número: "));
    for (let i = 1; i <= 10; i++) {
        console.log(`${n} x ${i} = ${n * i}`);
    }
}

function ex18() {
    let arr = [1, "a", 2, true, 3];
    let count = 0;
    for (let item of arr) {
        if (typeof item === "number") count++;
    }
        console.log("Quantidade:", count);
}

function ex19() {
    let palavra = prompt("Palavra: ");
    let invertida = palavra.split("").reverse().join("");
    console.log(palavra === invertida ? "Palíndromo" : "Não é");
}

function ex20() {
    let n =Number(prompt("Nùmero:"));
    let fatorial = 1;
    for (let i = 1; i <= n; i++) fatorial *= i;
    console.log("Fatorial:", fatorial);
}
