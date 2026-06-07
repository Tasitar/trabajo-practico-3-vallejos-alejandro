const apiTodosLosPersonajes = "https://thesimpsonsapi.com/api/characters";
const urlApiIndiviaulPerso = "https://thesimpsonsapi.com/api/characters/1";

let personajes = [];

const obtenerPersonajes = async () => {
    try {
        const response = await fetch(apiTodosLosPersonajes)

        const data = await response.json()


        return data.slice(0, 10);

    } catch (error) {
        console.error();
    }
} 

