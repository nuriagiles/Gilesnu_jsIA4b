/*Formulario*/
//input
let filas = ""
let tasca = document.querySelector("#tarea")
tasca.addEventListener("input", function(){
    if(tasca.value.trim()===""){
        filas += `<p>La tasca no pot estar buida.</p>`
        document.querySelector("#mensajeError").innerHTML = filas
    }else{
        filas = ""
        document.querySelector("#mensajeError").innerHTML = filas
    }

    previewTextos()
})

//prioridad
let prioridad = document.querySelector("#prioridad")
prioridad.addEventListener("input", function(){
    if(prioridad.value=="baja"){
        document.querySelector("#preview-div").classList.add("green")
        
    }else{
        document.querySelector("#preview-div").classList.remove("green")
    }

    if(prioridad.value=="media"){
        document.querySelector("#preview-div").classList.add("groc")
    }else{
        document.querySelector("#preview-div").classList.remove("groc")
    }

    if(prioridad.value=="alta"){
        document.querySelector("#preview-div").classList.add("vermell")
    }else{
        document.querySelector("#preview-div").classList.remove("vermell")
    }

    previewP()
})
//vista previa texto
let previews = document.querySelector("#previewTexto")
function previewTextos(){
    document.querySelector("#previewTexto").innerHTML = tasca.value.trim()
}

//Prioridad previa
let previewFila = ""
let previewsp = document.querySelector("#prioridad")
function previewP(){
    previewFila = `<p>Prioritat:</p>`
    previewFila += prioridad.value
    document.querySelector("#previewPrioridad").innerHTML = previewFila
}

//Array
let tareasFilas = ""
const tareas = [
  { tarea: "Preparar examen de JS", prioridad: "alta", estado: "pendiente" },
  { tarea: "Subir practica al campus", prioridad: "media", estado: "pendiente" },
  { tarea: "Revisar apuntes", prioridad: "baja", estado: "hecha" }
];

//Añadimos las tarjetas
for(let i=0; i<tareas.length; i++){
    //Colores bordes
    if(tareas[i].prioridad=="baja"){
        tareasFilas += `<div id="tarjeta${[i]}" class="verde`
    }

    if(tareas[i].prioridad=="media"){
        tareasFilas += `<div id="tarjeta${[i]}" class="amarillo`
    }

    if(tareas[i].prioridad=="alta"){
        tareasFilas += `<div id="tarjeta${[i]}" class="rojo`
    }

    if(tareas[i].estado=="hecha"){
        tareasFilas += ` hecha">`
    }else{
        tareasFilas += `">`
    }
    tareasFilas += `<h3>${tareas[i].tarea}</h3> <p>${tareas[i].prioridad}</p><p>${tareas[i].estado}</p></div>` 
    
}

document.querySelector("#listaTareas").innerHTML = tareasFilas

//Afegir tasca
document.querySelector("#btnAgregar").addEventListener("click", function(){
    tareas.push({tarea: tasca.value, prioridad: prioridad.value, estado: "pendiente"})
    //Añadir nuevo contenido
    for(let i=tareas.length-1; i<tareas.length; i++){
        //Colores bordes
        if(tareas[i].prioridad=="baja"){
            tareasFilas += `<div id="tarjeta${[i]}" class="verde`
        }

        if(tareas[i].prioridad=="media"){
            tareasFilas += `<div id="tarjeta${[i]}" class="amarillo`
        }

        if(tareas[i].prioridad=="alta"){
            tareasFilas += `<div id="tarjeta${[i]}" class="rojo`
        }

        if(tareas[i].estado=="hecha"){
            tareasFilas += ` hecha">`
        }else{
            tareasFilas += `">`
        }
        tareasFilas += `<h3>${tareas[i].tarea}</h3> <p>${tareas[i].prioridad}</p><p>${tareas[i].estado}</p></div>` 

    }
    document.querySelector("#listaTareas").innerHTML = tareasFilas
});

//Hecha o no
for(let y=0; y<tareas.length;y++){
    document.querySelector(`#tarjeta${[y]}`).addEventListener("click", function(){
        if(document.querySelector(`#tarjeta${[y]}`).classList.contains("hecha")==false){
            document.querySelector(`#tarjeta${[y]}`).classList.add("hecha")
        }else{
            document.querySelector(`#tarjeta${[y]}`).classList.remove("hecha")
        }
        
    })
}



console.log(tareas)
console.log(tareas.length)