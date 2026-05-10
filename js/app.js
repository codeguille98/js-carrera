
const clasificaciones = [
    "Ana", "Oswaldo", "Raul", "Celia", "Maria", "Antonio", 
]


const ARRAY = document.getElementById("array");
ARRAY.innerHTML = clasificaciones.join(" ")




function concursar (){

    // 1. Celia adelanta a Raúl
    let posRaul = clasificaciones.indexOf("Raul");
    let posCelia = clasificaciones.indexOf("Celia");

    // intercambiar posiciones
    [clasificaciones[posRaul], clasificaciones[posCelia]] = 
    [clasificaciones[posCelia], clasificaciones[posRaul]];


    // 2. Eliminar a Antonio
    let posAntonio = clasificaciones.indexOf("Antonio");
    clasificaciones.splice(posAntonio, 1);


    // 3. Insertar Roberto y Amaya después de Ana
    let posAna = clasificaciones.indexOf("Ana");
    clasificaciones.splice(posAna + 1, 0, "Roberto", "Amaya");


    // 4. Añadir Marta al inicio
    clasificaciones.unshift("Marta");


    // Mostrar resultado
    document.getElementById("resultados").innerHTML = 
        "<strong>Clasificación actualizada:</strong><br>" + 
        clasificaciones.join(", ");
}





