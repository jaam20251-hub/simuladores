const variableInput = document.getElementById('variable');
const valorVariable = document.getElementById('valorVariable');
const resultadoSpan = document.getElementById('resultado');
const resultadosDiv = document.getElementById('resultados');

let constante = 10;

function actualizar() {
  const valor = parseFloat(variableInput.value);
  valorVariable.textContent = valor.toFixed(1);
}

function mostrarResultados() {
  const valor = parseFloat(variableInput.value);
  const resultado = valor * constante;
  resultadoSpan.textContent = resultado.toFixed(2);
  resultadosDiv.style.display = 'block';
}

function nuevoDesafio() {
  const metas = [50, 70, 90];
  const desafio = metas[Math.floor(Math.random() * metas.length)];
  alert('🎯 Ajusta la variable para alcanzar un resultado cercano a: ' + desafio + ' unidades.');
}

variableInput.addEventListener('input', actualizar);
actualizar();