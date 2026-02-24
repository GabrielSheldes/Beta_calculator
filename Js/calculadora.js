function somar(){
    let a = parseInt(document.querySelector("#a").value)
    let b = parseInt(document.querySelector("#b").value)
    let valor = a + b
    document.querySelector("#resultado").innerText =  + valor
}

function dividir (){
    let a = parseInt(document.querySelector("#a").value)
    let b = parseInt(document.querySelector("#b").value)
    let valor = a / b 
    document.querySelector("#resultado").innerText =  + valor}

function multiplicar (){
    let a = parseInt(document.querySelector("#a").value)    
    let b = parseInt(document.querySelector("#b").value)
    let valor = a * b 
    document.querySelector("#resultado").innerText =  + valor
}

function subtrair(){
     let a = parseInt(document.querySelector("#a").value)
    let b = parseInt(document.querySelector("#b").value)
    let valor = a - b 
    document.querySelector("#resultado").innerText =  + valor
}