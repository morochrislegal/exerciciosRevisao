//criar um programa para verificar se um a temperatura quando menor que 15 é frio, quando entre 16 e 25 é agradavel e quando maior que 26 é quente.
let temperatura = 20;
if (temperatura < 15) {
    console.log(`A temperatura de ${temperatura}°C é considerada fria`);
} else if (temperatura >= 16 && temperatura <= 25) {
    console.log(`A temperatura de ${temperatura}°C é considerada agradável`);
} else {
    console.log(`A temperatura de ${temperatura}°C é considerada quente`);
}