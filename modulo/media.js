/**************************************************************************
 * Objetivo: Arquivo responsavel pro calcular e validar médias escolares
 * Autor: Vinicius
 * Data: 05/08/2025
 * Versão: 1.0
 * 
***************************************************************************/

//Função para calcular a media
function calcularMedia(valor1, valor2, valor3, valor4){
    let nota1 = Number(valor1)
    let nota2 = Number(valor2)
    let nota3 = Number(valor3)
    let nota4 = Number(valor4)

    let media = (nota1 + nota2 +  nota3 +  nota4) /4

    return Number(media).toFixed(1)

}

//Função para retornar o status da medía esolar (APROVADO, EXAME, REPROVADO)
function validarStatuMedia(valorMedia) {

    let media = Number(valorMedia)
    let statusAluno


    if (media >= 7 && media <= 10) {
        statusAluno = 'APROVADO'
    } else if (media < 7 && media >= 5) {
        statusAluno = 'EXAME'
    } else if (media < 5 && media >= 0) {
        statusAluno = 'REPROVADO'
    }

    if(statusAluno != undefined){
        return statusAluno
    }else{
        return false
    }

    
}

//let mediaAluno = calcularMedia('8', '10', '9.6', '8.9')
//console.log(mediaAluno)
//console.log(validarStatuMedia(mediaAluno))

//Permite torna public uma função, variavel, constante, objeto
module.exports = {
    calcularMedia,
    validarStatuMedia
}