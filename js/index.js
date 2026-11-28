import { obtenerDatos } from "./fetch.js";

const datos = await obtenerDatos('./data/bd.json')
const datosArray = datos.hiragana;

const body = document.getElementById('body')

const copiaDatosArray = [...datosArray];

// console.log(copiaDatosArray.length-1)

function barajar(copia){
    for(let i = copia.length-1; i > 0; i--){
        const numRandom = Math.random() * (i+1);
        const j = Math.floor(numRandom);

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }
}

// console.log(copiaDatosArray)
// console.log(copiaDatosArray.length);                              // sigue siendo 46
// console.log(new Set(copiaDatosArray.map(d => d.caracter)).size);  // 46 → no hay repetidos ni perdidos

let index = 0;
let tagP = document.createElement('p');

const btn = document.createElement('button');
btn.textContent = 'Mostrar';

btn.addEventListener('click', () => {
  if (index >= copiaDatosArray.length) {
    barajar(copiaDatosArray);
    index = 0;
  }
  tagP.textContent = copiaDatosArray[index].caracter;
  index++;
  console.log(index)
});

barajar(copiaDatosArray)
body.append(tagP)
body.append(btn)