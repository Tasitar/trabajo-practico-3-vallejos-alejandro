const apiTodosLosPersonajes = "https://thesimpsonsapi.com/api/characters";
const urlApiIndiviaulPerso = "https://thesimpsonsapi.com/api/characters/1";
const sectionCard = document.querySelector("#section-card")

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
    const  urlImagenCompleta = `https://cdn.thesimpsonsapi.com/500/character/${personaje.image}`

    personajesRender =  personajes;

    personajesRender.forEach(personaje => {
        sectionCard.innerHTML += `
            <div class="col-md-4">
                <div class="card">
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



