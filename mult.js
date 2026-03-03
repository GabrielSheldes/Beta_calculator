export function multiplicar() {
    const a = parseFloat(document.querySelector("#a").value)
    const b = parseFloat(document.querySelector("#b").value)
    document.querySelector("#resultado").innerText = a * b;
}