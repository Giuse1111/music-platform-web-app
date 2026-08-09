// Variabili per la gestione della riproduzione musicale
let isPlaying = false; // Flag per tenere traccia dello stato di riproduzione
let currentTime = 0; // Tempo corrente della canzone in secondi
let songDuration; // Durata totale della canzone in secondi
let progressInterval; // Intervallo di aggiornamento della barra

// Funzione per ottenere i dettagli di una canzone dall'API di Spotify utilizzando l'ID della canzone
function getCanzone(id) {
    // Ottiene il token di autenticazione salvato in localStorage
    var token = localStorage.getItem('TOKENSP');

    // Effettua una richiesta GET per ottenere i dettagli della canzone dall'API di Spotify
    fetch(`https://api.spotify.com/v1/tracks/${id}`, {
        headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token
        },
    })
        .then(response => {
            // Gestione della risposta in base allo stato della richiesta
            switch (response.status) {
                case 200:
                    // Se lo stato è 200, converti la risposta in formato JSON e passa la canzone alla funzione mostraCanzone per la visualizzazione
                    response.json().then(canzone => mostraCanzone(canzone)) // Procediamo con il secondo then che entra nell'altra funzione qui sotto 
                break;

                case 401:  
                    // Se lo stato è 401, il token è scaduto. Setta la conferma del token a false e ricarica la pagina per generare un nuovo token             
                    localStorage.setItem("funzioneEseguita", "false");
                    location.reload();
                    throw new Error("Token scaduto");
    
                case 403:
                    // Se lo stato è 403, la richiesta OAuth è errata
                    throw new Error("Bad OAuth request");
    
                case 429:
                    // Se lo stato è 429, è stato raggiunto il limite massimo di richieste
                    throw new Error("Limite di richieste raggiunto");
    
                default:
                    // Per qualsiasi altro stato, genera un errore generico con il codice di stato e il messaggio di stato
                    throw new Error(`Errore nella richiesta: ${response.status} ${response.statusText}`);
            }
        })
        .catch(error => console.error(error)) // Gestisce gli errori durante la richiesta
}


// Funzione per ottenere la durata di una canzone dall'API di Spotify utilizzando l'ID della canzone
function getDurataCanzone(id) {
    // Ottiene il token di autenticazione salvato in localStorage
    var token = localStorage.getItem('TOKENSP');

    // Restituisce una Promise che rappresenta il risultato della richiesta all'API di Spotify
    return fetch(`https://api.spotify.com/v1/tracks/${id}`, {
        headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token
        },
    })
        .then(response => {
            // Gestione della risposta in base allo stato della richiesta
            switch (response.status) {
                case 200:
                    // Se lo stato è 200, converte la risposta in formato JSON e restituisce la durata della canzone in secondi
                    return response.json().then(canzone => {
                        // Otteniamo la durata della canzone in millisecondi
                        const durationMs = canzone.duration_ms;

                        // Convertiamo la durata da millisecondi a secondi
                        const durationSeconds = durationMs / 1000;

                        // Restituiamo la durata in secondi
                        return durationSeconds;
                    });

                case 401:
                    // Se lo stato è 401, il token è scaduto. Setta la conferma del token a false e ricarica la pagina per generare un nuovo token
                    localStorage.setItem("funzioneEseguita", "false");
                    location.reload();
                    throw new Error("Token scaduto");

                case 403:
                    // Se lo stato è 403, la richiesta OAuth è errata
                    throw new Error("Bad OAuth request");

                case 429:
                    // Se lo stato è 429, è stato raggiunto il limite massimo di richieste
                    throw new Error("Limite di richieste raggiunto");

                default:
                    // Per qualsiasi altro stato, genera un errore generico con il codice di stato e il messaggio di stato
                    throw new Error(`Errore nella richiesta: ${response.status} ${response.statusText}`);
            }
        })
        .catch(error => {
            // Gestione degli errori durante la richiesta
            console.error(error);
        });
}


//Questa funzione, converte una durata in millisecondi (msDurata) nel formato "minuti:secondi".
function msToTime(msDurata) {
    // Calcola il numero di millisecondi, secondi, minuti e ore nella durata
    var secondi = parseInt((msDurata / 1000) % 60); // Ottiene i secondi
    var minuti = parseInt((msDurata / (1000 * 60)) % 60); // Ottiene i minuti
    var ore = parseInt((msDurata / (1000 * 60 * 60)) % 24); // Ottiene le ore

    // Aggiunge lo zero iniziale se l'ora, il minuto o il secondo sono inferiori a 10
    ore = (ore < 10) ? "0" + ore : ore;
    minuti = (minuti < 10) ? "0" + minuti : minuti;
    secondi = (secondi < 10) ? "0" + secondi : secondi;

    // Restituisce la durata nel formato "minuti:secondi"
    return minuti + ":" + secondi;
}


// Funzione per visualizzare i dettagli di una canzone nella pagina HTML
function mostraCanzone(canzone) {
    // Ottiene l'elemento della barra di avanzamento dalla pagina HTML
    var progressBar = document.getElementById("progress-bar");

    // Imposta il titolo della canzone nell'elemento della card HTML
    document.getElementById("card-titolo").innerHTML = canzone.name;

    // Crea una stringa degli artisti della canzone
    var artista = ""
    for (var i = 0; i < canzone.artists.length; i++) {
        artista = artista + canzone.artists[i].name + ", ";
    }

    // Rimuove l'ultima virgola e spazio dalla stringa degli artisti
    artista = artista.slice(0, -2);

    // Imposta gli artisti nella card HTML
    document.getElementById("card-artista").innerHTML = artista;

    // Imposta l'album della canzone nell'elemento della card HTML
    document.getElementById("card-album").innerHTML = canzone.album.album_type + " : " + canzone.album.name;
   
    // Imposta la data di rilascio dell'album nella card HTML
    document.getElementById("card-data").innerHTML = canzone.album.release_date;

     // Imposta la durata della canzone nella card HTML utilizzando la funzione msToTime per convertire i millisecondi in "minuti:secondi"
    document.getElementById("song-duration").innerHTML += msToTime(canzone.duration_ms);
    
    // Imposta l'immagine dell'album nella card HTML
    document.getElementById("card-img").src = canzone.album.images[0].url;

    // Imposta la massima durata della barra di avanzamento alla durata della canzone in secondi
    progressBar.max = ((canzone.duration_ms)/1000);

    // Imposta i generi dell'album nella card HTML
    var generi;
    if (canzone.album.genres != undefined) {
        for (var i = 0; i < canzone.album.genres; i++) {
            generi = generi + ", " + canzone.album.genres[i];
        }

        // Rimuove la virgola e spazio iniziali dalla stringa dei generi
        generi = generi.slice(2);
        document.getElementById("card-genere").innerHTML = generi;
    } else {
        document.getElementById("card-genere").innerHTML = " "; // Imposta una stringa vuota se non ci sono generi definiti
    }
    
    // Chiama la funzione preferita per controllare se la canzone è tra le preferite dell'utente
    preferita();
}


// Funzione per inizializzare la barra di avanzamento e i listener degli elementi di controllo del lettore multimediale
function visualizzaBarraTime(){
    // Ottiene l'id della canzone dalla query string nell'URL
    var idSong = new URLSearchParams(window.location.search).get('id_canzone');

    // Ottiene i dettagli della canzone utilizzando l'id e la funzione getCanzone
    getCanzone(idSong);
    
    // Ottieni la durata della canzone utilizzando la funzione getDurataCanzone
    getDurataCanzone(idSong)
    .then(duration => {
        // Assegna la durata ottenuta alla variabile songDuration
        songDuration = duration;
    
        // Imposta il valore massimo della barra di avanzamento alla durata della canzone
        document.getElementById('progress-bar').max = songDuration;
    
        // Listener per gestire il click sull'icona di play/pause
        document.getElementById('play-pause-icon').addEventListener('click', function () {
             // Chiama la funzione togglePlayback per gestire la riproduzione e la pausa della canzone
            togglePlayback();
        });
    
        // Listener per gestire il click sull'icona per riavvolgere indietro
        document.getElementById('rewind-icon').addEventListener('click', function () {
            // Chiama la funzione rewind per riavvolgere indietro la canzone
            rewind();
        });
    
        // Listener per gestire il click sull'icona per riavvolgere indietro
        document.getElementById('forward-icon').addEventListener('click', function () {
            // Chiama la funzione forward per avanzare avanti nella canzone
            forward();
        });
    })
    .catch(error => {
        // Gestione degli errori nell'ottenere la durata della canzone
        alert('Errore nell\'ottenere la durata della canzone:' + error);
    });
}


// Funzione per avviare o fermare la riproduzione della canzone
function togglePlayback() {
    // Controlla se la canzone è attualmente in riproduzione o meno
    if (!isPlaying) {
        // Se la canzone non è in riproduzione, inizia la riproduzione

        // Imposta il flag isPlaying a true per indicare che la canzone è in riproduzione
        isPlaying = true;

        // Avvia l'aggiornamento della barra di avanzamento della canzone ogni secondo
        progressInterval = setInterval(updateProgressBar, 1000);
    } else {
        // Se la canzone è in riproduzione, ferma la riproduzione

        // Imposta il flag isPlaying a false per indicare che la canzone non è più in riproduzione
        isPlaying = false;

        // Interrompe l'aggiornamento della barra di avanzamento della canzone
        clearInterval(progressInterval);
    }

    // Aggiorna l'icona di play/pause per riflettere lo stato attuale della riproduzione
    updatePlayPauseIcon();
}


// Funzione per riavvolgere indietro la canzone di 10 secondi
function rewind() {
    // Controlla se il tempo corrente della canzone è maggiore o uguale a 10 secondi
    if (currentTime >= 10) {
        // Se il tempo corrente è maggiore o uguale a 10 secondi, decrementa il tempo corrente di 10 secondi
        currentTime -= 10;
    } else {
        // Se il tempo corrente è inferiore a 10 secondi, imposta il tempo corrente a 0 per evitare valori negativi
        currentTime = 0;
    }

    // Aggiorna la barra di avanzamento della canzone per riflettere il nuovo tempo corrente
    updateProgressBar();
}


// Funzione per avanzare avanti la canzone di 10 secondi
function forward() {
    // Controlla se l'avanzamento di 10 secondi non supera la durata totale della canzone
    if (currentTime + 10 <= songDuration) {
        // Se l'avanzamento di 10 secondi non supera la durata totale della canzone,
        // incrementa il tempo corrente di 10 secondi
        currentTime += 10;

        // Aggiorna la barra di avanzamento della canzone per riflettere il nuovo tempo corrente
        updateProgressBar();
    } else {
        // Se l'avanzamento di 10 secondi supera la durata totale della canzone,
        // imposta il tempo corrente alla durata totale della canzone per evitare tempi oltre la fine della canzone
        currentTime = songDuration;
    }
}


// Funzione per aggiornare l'icona di play/pause in base allo stato di riproduzione della canzone
function updatePlayPauseIcon() {
    // Ottiene l'elemento dell'icona di play/pause dal documento HTML
    const playPauseIcon = document.getElementById('play-pause-icon');

    // Verifica se la canzone è attualmente in riproduzione
    if (isPlaying) {
        // Se la canzone è in riproduzione, aggiorna l'icona per mostrare il simbolo di pausa
        playPauseIcon.classList.remove('fa-circle-play');
        playPauseIcon.classList.add('fa-circle-pause');
    } else {
        // Se la canzone non è in riproduzione, aggiorna l'icona per mostrare il simbolo di play
        playPauseIcon.classList.remove('fa-circle-pause');
        playPauseIcon.classList.add('fa-circle-play');
    }
}


// Funzione per aggiornare la barra di avanzamento della canzone
function updateProgressBar() {
    // Ottiene l'elemento della barra di avanzamento dal documento HTML
    const progressBar = document.getElementById('progress-bar');

    // Verifica se il tempo corrente è inferiore alla durata totale della canzone
    if (currentTime < songDuration) {
        // Se il tempo corrente è inferiore alla durata totale della canzone, avanza di 1 secondo
        currentTime += 1;

        // Imposta il valore della barra di avanzamento al tempo corrente
        progressBar.value = currentTime;

        // Aggiorna l'elemento che visualizza la durata corrente della canzone rispetto alla durata totale
        document.getElementById('song-duration').innerText = formatTime(currentTime) + ' / ' + formatTime(songDuration);
    } else {
        // Se il brano è terminato:

        // Interrompe l'intervallo di aggiornamento della barra di avanzamento
        clearInterval(progressInterval);

        // Reimposta il tempo corrente a 0 e indica che la canzone non è in riproduzione
        currentTime = 0;
        isPlaying = false;

        // Aggiorna l'icona di play/pause per mostrare l'icona di play
        updatePlayPauseIcon();

        // Reimposta il valore della barra di avanzamento a 0
        progressBar.value = 0;

        // Aggiorna l'elemento che visualizza la durata corrente della canzone rispetto alla durata totale
        document.getElementById('song-duration').innerText = formatTime(currentTime) + ' / ' + formatTime(songDuration);
    }
}


// Funzione per formattare il tempo in formato "minuti:secondi"
function formatTime(time) {
    // Calcola il numero di minuti arrotondando per difetto il tempo diviso per 60
    const minutes = Math.floor(time / 60);

    // Calcola il numero di secondi rimanenti prendendo il resto della divisione per 60
    const seconds = Math.floor(time % 60);

    // Restituisce una stringa che combina minuti e secondi formattati correttamente
    // Se i secondi sono inferiori a 10, aggiunge uno zero per renderli a due cifre
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}


// Funzione per caricare le playlist dell'utente nella pagina
async function mostraPlaylist() {
    try {
        // Ottieni l'ID dell'utente dal sessionStorage
        const id = sessionStorage.getItem('_id');

        // Costruisci l'URL per la richiesta GET delle playlist dell'utente
        const url = new URL(`http://127.0.0.1:3100/playlistprivate/${id}`);
        
        // Esegui la richiesta GET al server
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione delle risposte in base al codice di stato HTTP
        switch (response.status) {
            case 200:
                // Se la richiesta è andata a buon fine (status 200), estrai e visualizza le playlist
                const searchResult = await response.json();
                var playlist = document.getElementById("playlist");

                // Popola il menu a tendina con le playlist ottenute
                searchResult.forEach(item => {
                    var opt = document.createElement("option");
                    opt.value = item._id;
                    opt.innerHTML = item.titolo;
                    playlist.appendChild(opt);
                });
            break;

            case 500:
                // Se si verifica un errore interno del server (status 500), estrai il messaggio di errore dal corpo della risposta JSON
                const errorResponse = await response.json();
                alert("Errore interno del server: " + errorResponse.error);
            break;

            default:
                // Gestione di altri codici di stato inaspettati
                console.error("Errore inaspettato:", response.status);
                break;
        }
    } catch (error) {
        // Gestione degli errori generici durante l'esecuzione della funzione
        alert("Qualcosa è andato storto");  
    }
}


// Funzionen per aggiungere una canzone all'interno di una playlist
function aggiungiCanzone() {
    try {
        // Otteniamo l'ID della playlist selezionata dal menu a tendina
        var id = document.getElementById("playlist").value;

        // Creare un oggetto con l'ID della canzone da aggiungere
        var data = {
            canzoni: new URLSearchParams(window.location.search).get('id_canzone')
        };

        // Effettua la richiesta PUT al server per aggiungere la canzone alla playlist
        fetch(`http://127.0.0.1:3100/playlist/${id}/canzone`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        })
            .then(response => {
                switch (response.status) {
                    case 200:
                        // Se la richiesta è andata a buon fine, mostra un alert con il messaggio di successo
                        alert("Canzone aggiunta alla playlist con successo");
                    break;

                    case 401:
                        // Se l'autenticazione fallisce (status 401), mostra un alert
                        alert("Non autorizzato");
                    break;

                    case 400:
                        // Se la richiesta è errata (status 400), mostra un alert con il messaggio di errore
                        alert("Canzone già presente nella playlist");
                    break;

                    default:
                        // Gestione di altri codici di stato
                        throw new Error("Errore sconosciuto durante l'aggiunta della canzone alla playlist.");
                }
            })
            .then(responseText => {
                if (responseText) {
                    alert(responseText);
                }
            })
            .catch(error => {
                // Gestione degli errori durante l'esecuzione della richiesta
                alert('Si è verificato un errore durante l\'aggiunta della canzone alla playlist.');
            });
    } catch (error) {
        // Gestione di eventuali errori generici
        alert('Si è verificato un errore durante l\'aggiunta della canzone alla playlist.');
    }
}