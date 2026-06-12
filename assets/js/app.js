const apiTodosLosPersonajes = "https://thesimpsonsapi.com/api/characters";
const urlApiIndiviaulPerso = "https://thesimpsonsapi.com/api/characters/1";
const sectionCard = document.querySelector("#section-card")
const inputFiltrarPersonajes = document.querySelector("#input-busqueda")
const botonBuscar = document.querySelector("#boton-busqueda")

let personajes = [];

const obtenerPersonajes = async () => {
    try {
        const response = await fetch(apiTodosLosPersonajes)

        const data = await response.json()


        return data.results.slice(0, 10);


    } catch (error) {
        console.error("error al obteber personajes", error);
    }
} 


const misPersonajes = async () => {
    const mostrarPersonajes = await obtenerPersonajes();
    personajes = mostrarPersonajes
    renderizarPersonajes(personajes);
    // console.log(personajes);
};



const renderizarPersonajes = (personajesRender) => {
sectionCard.innerHTML = " ";


    personajesRender.forEach(personaje => {
            const  urlImagenCompleta = `https://cdn.thesimpsonsapi.com/500${personaje.portrait_path}`
             
        sectionCard.innerHTML += `
            <div class="col-md-4">
                <div class="card h-100">
                    <img src="${urlImagenCompleta}" class="card-img-top" alt="${personaje.name}">
                    <div class="card-body">
                        <h5 class="card-title">${personaje.name}</h5>
                        <p>Ocupación: ${personaje.occupation}</p>
                        <p>Estado: ${personaje.status}</p>
                        <button class="btn btn-primary" data-id="${personaje.id}">Ver detalle</button>
                    </div>
                </div>
            </div>
  
        `;
    });
}

misPersonajes();



const filtrarPersonajes = () => {
    const texto = inputFiltrarPersonajes.value.toLowerCase().trim();

    if (texto === "") {
        renderizarPersonajes(personajes); 
        return;
    }

    const filtrados = personajes.filter(personaje => 
        personaje.name.toLowerCase().includes(texto)
    );

    if (filtrados.length === 0) {
        sectionCard.innerHTML = `<p class="text-center w-100">No se encontraron personajes con el nombre "${texto}"</p>`;
    } else {
        renderizarPersonajes(filtrados);
    }
};


botonBuscar.addEventListener("click", filtrarPersonajes);
inputFiltrarPersonajes.addEventListener("keyup", (event) => {
    if (event.key === "Enter") filtrarPersonajes();
});