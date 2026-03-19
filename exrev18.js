//criar um progama para verificar se uma pessoa tem menos de 12 anos é "Criança", se tem entre 13 e 17 é "Adolescente", se tem entre 18 e 59 é "Adulto" e se tem mais de 18 é "Adulto" 
let idade = 25;
if (idade < 12) {
    console.log(`A pessoa com ${idade} anos é considerada Criança`);
} else if (idade >= 13 && idade <= 17) {
    console.log(`A pessoa com ${idade} anos é considerada Adolescente`);
} else if (idade >= 18 && idade <= 59) {
    console.log(`A pessoa com ${idade} anos é considerada Adulto`);
} else {
    console.log(`A pessoa com ${idade} anos é considerada Idoso`);  
}