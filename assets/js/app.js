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
    console.log("aca estan los 10");
    console.log(mostrarPersonajes);
};


misPersonajes();









// misPersonajes.forEach(personaje => {
//     console.log(misPersonajes => {
//         console.log(`nombre del personaje ${personaje.name}`);
//     });
    
// });


// const misPersonajes = async () => {
//     try {

//         const misPersonajes = obtenerPersonajes();

//     } catch (error) {
//         console.error();
//     }
// };


// console.log(misPersonajes);