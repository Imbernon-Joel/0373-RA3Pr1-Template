// Variables: Agafem els elements HTML que necessitem
 
let formulari = document.getElementById("formulariAlumne")
let inputNom = document.getElementById("nom")
let inputExamen = document.getElementById("examen")
let inputPractiques = document.getElementById("practiques")
let inputActitud = document.getElementById("actitud")
let missatgeDiv = document.getElementById("missatge")
let cosTaula = document.getElementById("cosTaula")
let botoOrdenarAsc = document.getElementById("ordenarAsc")
let botoOrdenarDesc = document.getElementById("ordenarDesc")
 
// Array on guardarem tots els alumnes
let alumnes = []
 
 

// Funció validarFormulari el que fa es comprova que les dades del formulari siguin correctes
 
function validarFormulari(event) {
    event.preventDefault()
 
    let nom = inputNom.value.trim()
    let examen = parseFloat(inputExamen.value)
    let practiques = parseFloat(inputPractiques.value)
    let actitud = parseFloat(inputActitud.value)
 
    // Comprovem el nom
    if (nom === "") {
        mostrarError("El nom no pot estar buit.")
        return
    }
 
    // Comprovem que les notes siguin números
    if (isNaN(examen) || isNaN(practiques) || isNaN(actitud)) {
        mostrarError("Totes les notes han de ser números.")
        return
    }
 
    // Comprovem que les notes estiguin entre 0 i 10
    if (examen < 0 || examen > 10) {
        mostrarError("La nota de l'examen ha d'estar entre 0 i 10.")
        return
    }
 
    if (practiques < 0 || practiques > 10) {
        mostrarError("La nota de pràctiques ha d'estar entre 0 i 10.")
        return
    }
 
    if (actitud < 0 || actitud > 10) {
        mostrarError("La nota d'actitud ha d'estar entre 0 i 10.")
        return
    }
 
    // Si tot és correcte, amaguen l'error i afegim l'alumne
    missatgeDiv.innerHTML = ""
    missatgeDiv.className = ""
 
    let notaFinal = calcularNotaFinal(examen, practiques, actitud)
    afegirAlumne(nom, examen, practiques, actitud, notaFinal)
}
 
 
//Funció mostrarError el que fa es mostrar un missatge d'error a la pàgina
 
function mostrarError(missatge) {
    missatgeDiv.innerHTML = "⚠️ " + missatge
    missatgeDiv.className = "error"
}
 
 

// Funció calcularNotaFinal el que fa es calcula la nota final amb la ponderació correcta:
// Examen 60% + Pràctiques 30% + Actitud 10%
 
function calcularNotaFinal(examen, practiques, actitud) {
    let notaFinal = (examen * 0.6) + (practiques * 0.3) + (actitud * 0.1)
    return notaFinal
}
 
 
// Funció afegirAlumne el que fa es crear un objecte alumne i l'afegeix a l'array d'alumnes
 
function afegirAlumne(nom, examen, practiques, actitud, notaFinal) {
    let alumne = {
        nom: nom,
        examen: examen,
        practiques: practiques,
        actitud: actitud,
        notaFinal: notaFinal
    }
 
    alumnes.push(alumne)
 
    // Netejem el formulari
    inputNom.value = ""
    inputExamen.value = ""
    inputPractiques.value = ""
    inputActitud.value = ""
 
    mostrarAlumnes()
}
 
 
//Funció mostrarAlumnes el que fa es buidar la taula i la torna a omplir amb tots els alumnes
 
function mostrarAlumnes() {
    cosTaula.innerHTML = ""
 
    for (let i = 0; i < alumnes.length; i++) {
        let alumne = alumnes[i]
 
        let estat = ""
        if (alumne.notaFinal >= 5) {
            estat = "Aprovat"
        } else {
            estat = "Suspès"
        }
 
        let fila = `
            <tr class="${alumne.notaFinal >= 5 ? 'aprovat' : 'suspes'}">
                <td>${alumne.nom}</td>
                <td>${alumne.examen.toFixed(2)}</td>
                <td>${alumne.practiques.toFixed(2)}</td>
                <td>${alumne.actitud.toFixed(2)}</td>
                <td>${alumne.notaFinal.toFixed(2)}</td>
                <td>${estat}</td>
            </tr>
        `
 
        cosTaula.innerHTML += fila
    }
}
 
 
//Funció ordenarAlumnes el que fa es Ordenar l'array d'alumnes per nota final
 
function ordenarAlumnes(ordre) {
    if (ordre === "asc") {
        alumnes.sort(function(a, b) {
            return a.notaFinal - b.notaFinal
        })
    } else {
        alumnes.sort(function(a, b) {
            return b.notaFinal - a.notaFinal
        })
    }
 
    mostrarAlumnes()
}
 
 
//Aixo son els event listeners i el que fa es escoltar els events dels botons
 
formulari.addEventListener("submit", validarFormulari)
 
botoOrdenarAsc.addEventListener("click", function() {
    ordenarAlumnes("asc")
})
 
botoOrdenarDesc.addEventListener("click", function() {
    ordenarAlumnes("desc")
})