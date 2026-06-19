//Mensagem no console 
//console.log("Seja bem vindo")

//comentarios de 1 linha //
//comentarios multi-linhas /* */

/*
variaveis
var - variavel global legada=antiga
let - variaveis que mudam de valor
const - variaveis que não mudanm de valor
typeof -retorna qual o tipo de variavel

let num1 = 10
let num2 = 10.5
let nome = "Take"
let verdade = true
let numero
let numero2 = null
console.log(typeof num1)
console.log(typeof num2)
console.log(typeof nome)
console.log(typeof verdade)
console.log(typeof numero)
console.log(typeof numero2)
Contatenando (juntando um com o outro)


//conversão de tipo de dados
let num1 = Number(prompt("Escveva o primeiro numero"))
let num2 = Number(prompt("Escreva o segundo numero"))
let soma = num1 + num2
console.log(soma)

let texto = String(soma)
console.log(typeof texto)
//operadores matematicos
+ soma
- subtracao
* multiolicacao
/ divisao
% mod ou resto da divisao
** potenciacao


let num1 = 10
let num2 = 5

let soma = num1 + num2
let sub =  num1 - num2
let mult = num1*num2
let div =  num1 / num2
let porc = num1 *(num2/100)
let exp = num1 ** num2
let rest =num1 % num2

console.log(soma,sub,multi,porcentagem,exp,res)

operadores relacionais
== igual
=== extritamente igual
!= diferente
> maior
< menor
>= maior igual
<= menor igual

exemplos

let num1 = 10 (number)
let num2 = '5' (string)

console.log (num1==num2)
console.log (num1===num2)
console.log (num1>num2)
console.log (num1<num2)
console.log (num1>=num2)
console.log (num1!=num2)

//operadores logicos

&& and ou e
|| ou
! nao

exemplos

let logado = true
let admin = false

console.log (logado && admin)



//if/else

    let idade = 17
    if(idade >=18){
    console.log ("maior de idade")
    }else{
        console.log("menor de idade")
    }

    //switch
    let dia = 2
    switch(dia){
    case 1: 
        console.log ("domingo")
    break
    case 2: 
       console.log ("segunda")
    default: console.log ("entrada invalida")
    }

    
   //lacos de repeticao
   for(para) = quando voce sabe quantas vezes repete
   while (enquanto) sai do loop quando atender uma condicao
   do while = entra no loop ao menos uma vezes

   
    for (lei i = 0; i <= 5 i++){
       console.log ("o valor d i é: "+i)

    }

    let condicao = 0
    while (condicao <=5){
         console.log ("contagem progressiva:" + condicao)
        condicao++
    }

    let numero = 0
    do{
       console.log(numero)
       numer--
    }while(numero >-1)
  
    /funcao simples
    pode retornar um valor ou nao poder ser direta ou com retorno
    *sempre uma funcao tem que abrir e fechar parenteses, para ser executada Precisa chamar

    //funcao simples
    function saudacao(){
        console.log ("seja bem vindo")

    }
    saudacao ()

        //funcao com retorno (argumentos)
        function somar (num1,num2){
            let soma = num1+num2
            return console.log (soma)
        }
        somar (20,35)

        //function % com retorno
        function rest (num1,num2){
            let rest = num1%num2
        return console.log (rest)

        }
       rest(10,4)

       //arrays
       sao listas ou estruturas que armazenam diversos valores em uma variavel organizadas por posicao de indices
        //exemplo

        
       let frutas = ["maca","banana","laranja"]

       frutas[0] = maca
       frutas[1] = banana
       frutas[2] = laranja

       /*
       console.log(frutas)
       console.log (frutas.lenght)

       //principais metodos

       //metodo de funcao

       /*
       push() adiciona
       pop() remove o final
       shift() remove o inicio
       unshift() adiciona no inicio
       lenght (faz a contagem do tamanho do array)

       
      //exemplos
      frutas.push ('morango')
      console.log (frutas)


      //objetos
      objetos armazenam dados organizados,
      objetos tem propriedade e valor

      //exemplos

      
     let aluno = {
        nome: "ana"
        funcao: "professor"
        turno:"noturno"
     }
     console.log(typeof aluno)
     console.log(aluno)
     */

     /*Document object model
     O navegador transforma o html em uma arvore de elementos que o js consegue manipular
     getElementbyId()=busca valor por
     querySelector()=seleciona o primeiro seletor
     querySelectorAll() pega todos os valores

     //Exemplos de manipulacao de conteudos

     
    let titulo = document.querySelector('.titulo')
    titulo.innerHtml="Novo Titulo"
    titulo.computedStyleMap.color