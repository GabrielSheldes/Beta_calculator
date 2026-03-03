import { somar } from './soma.js';
import { subtrair } from './subtrair.js';
import { multiplicar } from './mult.js';
import { dividir } from './div.js';

// Função anônima para chamar corretamente
document.querySelector("btnSomar").addEventListener("click", somar);
document.querySelector("btnSubtrair").addEventListener("click", subtrair);
document.querySelector("btnMultiplicar").addEventListener("click", multiplicar);
document.querySelector("btnDividir").addEventListener("click", dividir);