// Variabile per memorizzare il tag HTML del menu
var menuHTML = "";

// Variabile per memorizzare il tag HTML del dropdown del menu
var dropdown = "<div></div>";

// Ottieni il nome utente dal Session Storage
var username = sessionStorage.getItem('username');

// Verifica se l'utente è loggato
if(username != null) {
    // Se l'utente è loggato, costruisci il dropdown del menu con le opzioni utente
    var dropdown = `
        <div class="d-flex" id="opzioni">
            <ul class="navbar-nav">
                <li class="nav-item" id="home"><a class="nav-link" href="homepage.html"><i class="fa-solid fa-house"></i> Home</a></li>
                <li class="nav-item" id="cerca"><a class="nav-link" href="ricerca.html"><i class="fa-solid fa-magnifying-glass"></i> Ricerca</a></li>
                <li class="nav-item" id="libreria"><a class="nav-link" href="playlist.html"><i class="fas fa-music"></i> Playlist</a></li>
                <li class="nav-item" id="preferiti"><a class="nav-link" href="preferiti.html"><i class="fa-solid fa-star"></i> Preferiti</a></li>
                <li class="nav-item" id="comunita"><a class="nav-link" href="community.html"><i class="fas fa-users"></i> Community</a></li>
                <li class="nav-item dropdown">
            
                    <button class="btn dropdown-toggle ps-0 pb-1 ms-md-2 ms-0 nav-link" data-bs-toggle="dropdown">
                        <i class="fa-solid fa-user"></i> ${username}
                    </button>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item p-0 ps-3 mb-2 nav-link" href="profilo.html"><i class="fa-regular fa-address-card"></i> Area Personale</li>
                        <li><a class="dropdown-item p-0 ps-3 nav-link" href="#" onclick="logout()"><i class="fa-solid fa-right-from-bracket"></i> Logout</a></li>
                    </ul>
                </li> 
            </ul>
        </div>
        `;
}

// Seleziona l'elemento del menu
const menuElement = document.getElementById('menu');

// Aggiungi il tag HTML del menu al suo elemento
menuElement.innerHTML = `
<nav class="navbar navbar-expand-md bg-body-tertiary">
        <div class="container-fluid">
            <a class="navbar-brand" href="homepage.html" id="index"><b>SNM</b></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    ${menuHTML}

                </ul>
                ${dropdown}
            </div>
        </div>
    </nav>
`;

// Funzione per il logout dell'utente
function logout(){
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("_id");
    window.location.href = "login.html";
}


// Funzione che disabilita il pulsante SNM quando ci troviamo nella pagina login o registrati
function disabilitaHome() {
    // Verifica la pagina corrente e la inserisce nella variabile paginaCorrente
    var paginaCorrente = window.location.pathname;
     
    // Verifichiamo se la variabile paginaCorrente corrisponde a "/" o "/login", se si sostiuiamo il contenuto
    // della variabile pagina corrente con "login.html" poiché ci servirà nel controllo successivo
    if(paginaCorrente === "/" || paginaCorrente ==="/login") {
        paginaCorrente = "";
        paginaCorrente += "login.html";
    } 
     

    // Verifichiamo se la variabile paginaCorrente corrisponde a "registrati", se si sostiuiamo il contenuto
    // della variabile pagina corrente con "registrati.html" poiché ci servirà nel controllo successivo
    if(paginaCorrente === "/registrati") {
        paginaCorrente = "";
        paginaCorrente += "registrati.html";
    } 
     
    // Se la pagina corrente include "login.html" o "registrati.html", andiamo a disabilitare l'elemento il logo SNM 
    if (paginaCorrente.includes("login.html") || paginaCorrente.includes("registrati.html")) {
        // Selezioniamo l'elemento SNM per disabilitarlo disabilitare
        var elementoIndex = document.getElementById("index");
     
        // Aggiunge la classe "disabled" all'elemento con id="index" (Logo SNM)
        elementoIndex.classList.add("disabled");

        // Rimuove l'attributo href dall'elemento con id="index" (Logo SNM)
        elementoIndex.removeAttribute("href");

        // Nasconde il blocco con id "opzioni"
        document.addEventListener('DOMContentLoaded', function () {
            var opzioniElement = document.getElementById('opzioni');
            
            if (opzioniElement) {
                opzioniElement.style.display = 'none';
            }
        });
    }
}