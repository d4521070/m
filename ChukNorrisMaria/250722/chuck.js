//petición básica
const url = 'https://api.chucknorris.io/jokes/random'
const cita = document.querySelector('.cita')

//petición por categorías
const urlCategorias = 'https://api.chucknorris.io/jokes/categories'

// https://api.chucknorris.io/jokes/random?category={category}

function actualizarCategorias(categoria) {
    const cat = `${url}?category=${categoria}`
    fetch(cat)
    .then(respuesta => respuesta.json())
    .then(json => {
        cita.innerHTML = json.value
    })
}

//declaración de elementos para el menu
const burger = document.getElementById('burger')
const menu = document.querySelector('nav')
const capaBurger = document.querySelector('.burger')
const cerrar = document.getElementById('cerrar')

//gestión del burger menu
burger.addEventListener('click', ()=>{
    menu.classList.add('mostrar')
    capaBurger.classList.add('ocultar')
})

cerrar.addEventListener('click', ()=>{
    menu.classList.remove('mostrar')
    capaBurger.classList.remove('ocultar')
})

fetch(urlCategorias)
    .then(respuesta => respuesta.json())
    .then(lista => {
        // console.log(lista)
        // lista.forEach(item => console.log(item))
        lista.forEach(item => {
            let li = document.createElement('li')
            li.innerHTML = item
            let ul = document.querySelector('.menu')
            ul.appendChild(li)
            //añadir un listener a cada item
            li.addEventListener('click', ()=> {
                actualizarCategorias(item)
            })
        })
    })


// ::::::petición inicial (básica) solo random:::::
// fetch(url)
//     // .then(respuesta => console.log(respuesta))
//     .then(respuesta => respuesta.json())
//     .then(json => imprimirCita(json))

// function imprimirCita(json) {
//     cita.innerHTML = json.value
// }
