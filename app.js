/************************************************************************************************************
 * objetivo: Criar um sistema que realiza calculos de médias escolares
 *                    (variáveis, condicional, funções)
 * Autor: Vinicius
 * Data: 01/08/2025
 * Versão 1.0
 ************************************************************************************/

const MESSAGE_ERROR_EMPTY        = 'ERRO: É obrigatorio o preencimento de todas as informações'
const MESSAGE_ERROR_OUT_OF_RANGE = 'ERRO: Dados inválidos. Você deve entrar com valores entre 0 a 10'
const MESSAGE_ERROR_NAN          = 'ERRO: Digite somente numeros'


//Import da biblioteca do readline para manipular entrada de dados no terminal
var readline = require('readline')


//Criando um objeto de entrada a saída de dados no terminal
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


//Entrada de dados do nome do aluno
entradaDeDados.question('Digite seu nome: ', function (nome) {
    //recebe o argumento da função e guarda em variavel local, em MAIUSCULO
    let nomeAluno = String(nome).toLowerCase()
    if(!isNaN(nomeAluno)){
        console.log('ERRO: Não é permitido a entrada de números ')
        entradaDeDados.close()
    }else{

         //Entrada de dados da nota1
    entradaDeDados.question('Digite a nota1: ', function (valor1) {
        let nota1 = valor1

        //Entrada de dados da nota2
        entradaDeDados.question('Digite a nota2: ', function (valor2) {
            let nota2 = valor2


            //Entrada de dados da nota3
            entradaDeDados.question('Digite a nota3: ', function (valor3) {
                let nota3 = valor3


                //Entrada de dados da nota4
                entradaDeDados.question('Digite a nota4: ', function (valor4) {
                    let nota4 = valor4


                    //validação de entrada vazia
                    if (nomeAluno == '' || nota1 == "" || nota2 == "" || nota3 == "" || nota4 == "") {
                        console.log(MESSAGE_ERROR_EMPTY)
                    // validação para bloquear a entrada de letras
                    } else if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)) {
                        console.log(MESSAGE_ERROR_NAN)
                    //Validação de valores entre 0 até 10
                    } else if ( Number(nota1) < 0 || Number(nota1) > 10 || 
                                Number(nota2) < 0 || Number(nota2) > 10 || 
                                Number(nota3) < 0 || Number(nota3) > 10 || 
                                Number(nota4) < 0 || Number(nota4) > 10) {
                        console.log(MESSAGE_ERROR_OUT_OF_RANGE)
                    } else {
                        let media = (Number(nota1) + Number(nota2) + Number(nota3) + Number(nota4)) / 4
                        let statusAluno


                        if (media >= 7 && media <= 10) {
                            statusAluno = 'APROVADO'
                        } else if (media < 7 && media >= 5) {
                            statusAluno = 'EXAME'
                        } else if (media < 5 && media >= 0) {
                            statusAluno = 'REPROVADO'
                        }
                        console.log(`O aluno(a) ${nomeAluno} teve a média ${media.toFixed(1)} e esta ${statusAluno}`)
                    }

                })// Fecha a entrada do Nome nota4
            })// Fecha a entrada do Nome nota3
        })// Fecha a entrada do Nome nota2
    })// Fecha a entrada da nota1
    }

   
})// Fecha a entrada do Nome