export function dividir() {
    const a = parseFloat(document.querySelector("#a").value)
    const b = parseFloat(document.querySelector("#b").value)
    document.querySelector("#resultado").innerText = b !== 0 ? a / b : "Erro: divisão por 0";
}