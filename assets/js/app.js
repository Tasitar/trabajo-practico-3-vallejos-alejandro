const apiTodosLosPersonajes = "https://thesimpsonsapi.com/api/characters";
const urlApiIndiviaulPerso = "https://thesimpsonsapi.com/api/characters/1";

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
    console.log(personajes);
};


misPersonajes();



