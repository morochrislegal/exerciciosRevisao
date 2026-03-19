//criar um programa para exibir : se a nota for maior que 9 "excelente" se a nota estiver entre 8 e 7 "Otimo" se a nota estiver entre 6 e 5 "bom" se a nota estiver entre 4 e 2 "regular" se a nota for menor que 1 "ruim"
let nota = 5;
if (nota > 9) {
    console.log(`A nota ${nota} é excelente`);
} else if (nota >= 8 && nota <= 9) {
    console.log(`A nota ${nota} é ótima`);
} else if (nota >= 6 && nota <= 7) {
    console.log(`A nota ${nota} é boa`);
} else if (nota >= 4 && nota <= 5) {
    console.log(`A nota ${nota} é regular`);
} else if (nota < 1) {
    console.log(`A nota ${nota} é ruim`);
}