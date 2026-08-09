// Definizione delle variabili client_id e client_secret per l'autenticazione su Spotify
var client_id = "YOUR_SPOTIFY_CLIENT_ID";
var client_secret = "YOUR_SPOTIFY_CLIENT_SECRET";

var generato // Variabile per gestire un eventuale errore durante la generazione del token

// Funzione per generare il token di accesso a Spotify
function generaToken(){
    // URL per ottenere il token dell'API di Spotify
    var url = "https://accounts.spotify.com/api/token";
    var token;  // Variabile in cui verrà memorizzato il token

    try {
        fetch(url, {
            method: "POST",
            headers: {
                Authorization: "Basic " + btoa(`${client_id}:${client_secret}`),
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({ grant_type: "client_credentials" }),
        })
        .then((response) => response.json())
        .then((tokenResponse) => {
            token = tokenResponse.access_token; // Salva il token ottenuto dalla risposta
            localStorage.setItem('TOKENSP', token); // Memorizza il token nella localStorage del browser
            localStorage.setItem("funzioneEseguita", "true"); // Imposta il flag per confermare che la funzione è stata eseguita correttamente
        });
    } catch (e) {    
        // Se si verifica un errore durante la generazione del token, imposta il flag per segnalare l'errore
        localStorage.setItem("funzioneEseguita", "false");
    };
}

// Funzione per verificare se l'utente è loggato
function loggedUser(){
    // Verifica se il campo '_id' è presente in sessionStorage
    // Se si, l'utente ha già effettuato l'accesso e può accedere alle pagine riservate
    // Se no, l'utente non ha fatto l'accesso e NON può accedere alle pagine riservate
    if (!(sessionStorage.getItem('_id'))) {
        // Se l'utente non è loggato, reindirizza alla pagina di avviso
        window.location.href = 'alert.html'
        return false;
    }

    // Se l'utente è loggato, restituisce true
    return true;
}

  



