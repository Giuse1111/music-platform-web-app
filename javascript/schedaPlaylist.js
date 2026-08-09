// Variabile globale per memorizzare se l'utente è il creatore della playlist
let creator;

// Funzione asincrona per ottenere le informazioni della playlist "preferiti" dell'utente
async function getPlaylistPreferiti() {
    try {
        // Recupera l'ID dell'utente dal Session Storage
        const id = sessionStorage.getItem('_id');

        // Controlla se l'ID è presente
        if (!id) {
            console.error('ID utente non trovato nel session storage.');
            throw new Error('ID utente non trovato nel session storage.');
        }

        // Costruisce l'URL per la richiesta
        const url = new URL(`http://127.0.0.1:3100/playlistPreferiti/${id}`);

        // Effettua la richiesta GET al server per la playlist "preferiti"
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Gestione della risposta
        switch (response.status) {
            case 200:
                // Se la risposta è OK

                // Estrae i dati JSON dalla risposta
                const preferitiData = await response.json();

                // Verifica se preferitiData è definito e contiene la proprietà preferiti
                if (preferitiData && preferitiData.preferiti && Array.isArray(preferitiData.preferiti)) {
                    // Crea l'array di canzoni
                    const canzoniArray = [];

                    // Imposta la variabile creator a true
                    creator = true;

                    // Utilizza un ciclo for per estrarre gli _id delle canzoni
                    for (let i = 0; i < preferitiData.preferiti.length; i++) {
                        const canzone = preferitiData.preferiti[i];
                        canzoniArray.push(canzone);
                    }

                    // Crea il nuovo oggetto con i campi desiderati
                    const nuovaPlaylistPreferiti = {
                        creator: id, // ID del creatore della playlist
                        descrizione: 'Questa playlist contiene i tuoi brani preferiti', // Descrizione della playlsit
                        pubblica: false, // La playlist "preferiti" è sempre privata
                        tag: [], // Array vuoto per contenere i tag
                        titolo: 'Preferiti', // Titolo della playlist
                        _id: '',  // Questa plaulista non ha un ID
                        canzoni: canzoniArray, // Array contenente gli ID delle canzoni
                    };

                    // Ritorna il nuovo oggetto
                    return nuovaPlaylistPreferiti;
                } else {
                    console.error("La risposta del server non contiene la proprietà 'preferiti'.", preferitiData);
                    throw new Error('Errore durante la richiesta');
                }

            case 404:
                // Se la playlist "preferiti" non è stata trovata, restituisci un array vuoto
                return { preferiti: [] };

            case 401:
                // Se l'utente non è autorizzato, mostra un alert e lancia un'eccezione
                alert('Non autorizzato');
                throw new Error('Non autorizzato');

            case 500:
                // Se si verifica un errore lato server, mostra un alert e lancia un'eccezione
                alert('Errore interno del server. Riprova più tardi.');
                throw new Error('Errore interno del server');

            default:
                // Se si verifica un altro tipo di errore, mostra un alert e lancia un'eccezione
                throw new Error('Errore durante la richiesta');
        }
    } catch (error) {
        // Gestione degli errori
        console.error('Si è verificato un errore:', error.message);
        throw error;
    }
}


// La funzione asincrona getCanzoniPlaylist viene chiamata nella pagina HTML con l'ID della playlist come parametro.
// Se l'ID è nullo, significa che si sta cercando la playlist dei brani preferiti dell'utente.
async function getCanzoniPlaylist(playlist) {
    try {
        // Recupera il contenitore HTML dove verranno visualizzati i brani
        const container = document.getElementById("element-container-brani");

        // Svuota il contenitore per prepararlo alla nuova lista di brani
        container.innerHTML = "";

        // Se l'ID della playlist è nullo, ottieni la playlist "preferiti"
        if (!playlist) {
            // Chiama la funzione getPlaylistPreferiti per ottenere la playlist dei brani preferiti
            const playlistPreferiti = await getPlaylistPreferiti();

            // Visualizza i dettagli della playlist utilizzando una funzione dedicata
            visualizzaDettagliPlaylist(playlistPreferiti);

            // Genera le card dei brani della playlist preferiti e le aggiunge al contenitore
            generaCardDaArray(playlistPreferiti.canzoni, container, true);
        } else {
            // Se l'ID della playlist è presente, ottieni le informazioni dalla playlist specifica
            const playlistData = await getPlaylistData(playlist);

            // Visualizza i dettagli della playlist specifica (primo elemento dell'array)
            visualizzaDettagliPlaylist(playlistData[0]);

            // Genera le card dei brani della playlist specifica e le aggiunge al contenitore
            generaCardDaArray(playlistData[0].canzoni, container, false);
        }

    } catch (error) {
        // Gestione degli errori
        console.error('Si è verificato un errore:', error.message);
        alert("Si è verificato un errore durante il recupero delle informazioni sulla playlist.");
    }
}


// Funzione asincrona per ottenere informazioni su una playlist specifica dato il suo ID
async function getPlaylistData(playlistId) {
    // Effettua una richiesta GET al server per ottenere i dati della playlist specificata
    const response = await fetch(`http://127.0.0.1:3100/playlist/utente/${playlistId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json", // Imposta l'header della richiesta per indicare che il contenuto è in formato JSON
        }
    });

    // Gestione della risposta in base allo stato HTTP
    switch (response.status) {
        case 200:
            // Se la richiesta è andata a buon fine, restituisce i dati della playlist in formato JSON
            return await response.json();

        case 404:
            // Se la playlist non è stata trovata
            alert("Playlist non trovata"); // Mostra un avviso all'utente 
            throw new Error("Playlist non trovata"); // Lancia un'eccezione con un messaggio di erore

        default:
            // Per qualsiasi altro codice di stato, mostra un avviso all'utente e lancia un'eccezione
            alert("Errore durante il recupero delle informazioni sulla playlist");
            throw new Error("Errore durante il recupero delle informazioni sulla playlist");
    }
}


// Funzione asincrona per visuallizare le informazioni sulla playlist
async function visualizzaDettagliPlaylist(playlistData) {
    // Popola i campi della playlist nella pagina HTML
    document.getElementById('card-titolo').innerHTML = playlistData.titolo; // Imposta il titolo della playlist
    document.getElementById('card-descrizione').innerHTML = playlistData.descrizione; // Imposta la descrizione della playlist
    let cardVisibilita = document.getElementById('card-visibilita'); // Seleziona l'elemento HTML per la visibilità della playlist
    let visibilita = playlistData.pubblica; // Ottiene lo stato di visibilità della playlist (pubblica/privata)

    // Seleziona il container per i tag della playlist
    const tagContainer = document.getElementById('card-tag');

    // Rimuove eventuali tag precedenti nel container
    tagContainer.innerHTML = "";

    // Genera dinamicamente i tag
    playlistData.tag.forEach((tag, index) => {
        const tagElement = document.createElement('span'); // Crea un nuovo elemento 'span' per ogni tag
        tagElement.className = 'tag'; // Imposta la classe CSS del tag
        tagElement.textContent = '#' + tag; // Imposta il testo del tag con il prefisso '#'
    
        // Se non si tratta dell'ultimo elemento, aggiungi una virgola
        if (index < playlistData.tag.length - 1) {
            tagElement.textContent += ", ";
        }
    
        // Aggiungi il tag al container
        tagContainer.appendChild(tagElement);
    });

    // Imposta il testo della visibilità della playlist in base al valore booleano
    if(visibilita) {
        cardVisibilita.innerHTML = "La playlist è pubblica"; // Se la playlist è pubblica
    } else {
        cardVisibilita.innerHTML = "La playlist è privata"; // Se la playlist è privata
    }

    // Ricava l'username del creatore della playlist tramite una richiesta asincrona
    const username = await fetch(`http://127.0.0.1:3100/ottieniUsername/${playlistData.creator}`); // Effettua una richiesta GET per ottenere l'username del creatore
    const response = await username.json(); // Estrae i dati JSON dalla risposta
    document.getElementById('nomeCreatore').textContent += response.username; // Imposta l'username del creatore nel campo 'nomeCreatore'
}

// Genera le card delle canzoni a partire da un array di ID
function generaCardDaArray(canzoniArray, container, miaCondizione) {
    // Pulisce il contenuto del container
    container.innerHTML = '';

    // Verifica se l'array è vuoto
    if (!canzoniArray || canzoniArray.length === 0) {
        // Crea un elemento div
        const customAlertDiv = document.createElement('div');

        // Aggiunge classi per lo stile dell'alert Bootstrap e per centrare l'elemento
        customAlertDiv.classList.add("alert", "alert-info", "fade", "show", "custom-alert", "d-flex", "justify-content-center", "align-items-center");
        
        // Aggiunge testo al div
        customAlertDiv.innerHTML = `
            <strong>La playlist non contiene alcuna canzone</strong>
        `;

        // Aggiunge il div al contenitore
        container.appendChild(customAlertDiv);
    } else {
        // Assegna il numero di tracce all'array di canzoni
        NroTracce = canzoniArray.length;

        // Itera su ogni ID di canzone nell'array
        canzoniArray.forEach(id => {
            // Recupera il token di autenticazione dall'archiviazione locale
            const token = localStorage.getItem('TOKENSP');

            // Costruisce l'URL dell'API di Spotify per ottenere i dettagli della canzone
            const url = `https://api.spotify.com/v1/tracks/${id}`;

            // Effettua una richiesta fetch all'API di Spotify
            fetch(url, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + token
                },
            })
            .then(response => {
                // Gestisce le diverse risposte HTTP
                switch (response.status) {
                    case 200:
                        // Se la risposta è OK, restituisce i dati JSON
                        return response.json();

                    case 401:
                        // Se non autorizzato, salva lo stato e ricarica la pagina
                        localStorage.setItem("funzioneEseguita", "false");
                        location.reload();
                        break;

                    case 403:
                        // Se proibito, lancia un errore specifico
                        throw new Error("Bad OAuth request. Re-authenticating won't help.");

                    case 429:
                        // Se il limite di richieste è superato, lancia un errore
                        throw new Error("The app has exceeded its rate limits.");

                    default:
                        // Per altri errori, lancia un errore generico
                        throw new Error("Errore durante il recupero dei dettagli della canzone");
                }
            })
            .then(canzone => {
                // Chiama una funzione per visualizzare i dettagli della canzone
                visualizzaDettagliCanzone(canzone, container, miaCondizione);
            })
            // Gestione degli errori
            .catch(error => alert(error));
        });
    }
}


// Funzione per visualizzare i dettagli di una canzone
function visualizzaDettagliCanzone(canzone, container, miaCondizione) {
    // Crea il link per l'intera card
    var cardLink = document.createElement("a");
    cardLink.href = "infoSong.html?id_canzone=" + canzone.id;
    cardLink.className = "card-link text-decoration-none";

    // Crea l'elemento card
    var card = document.createElement("div");
    card.className = "card mb-3 mx-auto"; // Classe per margini e allinemaneto al centro
    card.style.minWidth = "200px";
    card.style.maxWidth = "100%";

    // Crea il corpo della card
    var cardBody = document.createElement("div");
    cardBody.className = "card-body row"; // Classe per il layout a griglia

    // Prima colonna: Immagine
    var colImg = document.createElement("div");
    colImg.className = "col-sm-2 d-flex align-items-center justify-content-center"; // Classe per il layout e allineamento

    // Crea l'elemento immagine
    var img = document.createElement("img");
    if (canzone.album && canzone.album.images && canzone.album.images.length > 0 && canzone.album.images[0].url) {
        img.src = canzone.album.images[0].url;
    } else {
        img.src = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
    }

    img.className = "img-fluid rounded max-height-200";
    img.alt = canzone.name;

    // Aggiunge l'immagine alla colonna
    colImg.appendChild(img);

    // Seconda colonna: Testo
    var colText = document.createElement("div");
    colText.className = "col-sm-8"; // Classe per layout della colonna

    // Titolo della canzone
    var title = document.createElement("h3");
    title.className = "card-title fs-2 text-start m-0";
    title.textContent = canzone.name;

    // Desccrizione della canzone (+ artisti)
    var description = document.createElement("p");
    description.className = "card-text fs-5";

    // Costruzione della stringa degli artisti
    var artists = "";
    for (var j = 0; j < canzone.artists.length; j++) {
        artists = artists + canzone.artists[j].name + ", ";
    }

    // Rimuove l'ultima virgola e spazio dalla stringa
    artists = artists.slice(0, -2);

    description.textContent = artists;

    // Aggiunge il titolo alla colonna del testo
    colText.appendChild(title);

    // Aggiunge la descrizione alla colonna del testo
    colText.appendChild(description);

    // Terza colonna: Pulsante di eliminazione (solo se l'utente è il creatore della playlist)
    if(creator) {
        var trashButtonColumn = document.createElement("div");
        trashButtonColumn.className = "col-sm-2 text-center d-flex align-items-center justify-content-center"; // Classe per layout e allineamento
    
        // Crea il pulsante di eliminazione
        var deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-danger delete-button';
        deleteButton.textContent = 'Elimina';

        // Aggiunge l'evento di click al pulsante di eliminazione
        deleteButton.addEventListener('click', (event) => {
            event.preventDefault();    // Impedisce il comportamento predefinito del clck, evita il link che c'è imposto nella card 
            event.stopPropagation();   // Impedisce la propagazione dell'evento a div superiori legati sempre a questo bottone
        
            // Chiama la funzione per rimuovere la canzone e aggiornare la pagina
            rimuoviCanzone(canzone.id, miaCondizione);
        });    

        // Aggiunge il pulsante di eliminazione alla colonna
        trashButtonColumn.appendChild(deleteButton);
    } else {
        // Se il creatore non è autenticato, espande la colonna di testa
        colText.className = "col-sm-10";
    }
    // Aggiunge le colonne al corpo della card
    cardBody.appendChild(colImg);
    cardBody.appendChild(colText);

    if (creator) {
       cardBody.appendChild(trashButtonColumn); 
    }

    // Aggiunta del corpo della card alla card
    card.appendChild(cardBody);

    // Aggiunta della card al contenitore specificato
    container.appendChild(card);

    // Aggiungi la card al link
    cardLink.appendChild(card);

    // Aggiungi il link al container
    container.appendChild(cardLink);
}


// Funzione per rimuovere la canzone dalla playlist
function rimuoviCanzone(canzone, condizione) {
    // Ottieni l'ID della playlist dalla query string nell'URL
    var id = new URLSearchParams(window.location.search).get('playlist');

    // Effettua la richiesta DELETE al server
    if (condizione) {   //se condizione è true significa che abbiamo la playlist preferiti
        userId = sessionStorage.getItem('_id');

        fetch(`http://127.0.0.1:3100/playlistPreferiti/${userId}/${canzone}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        })
            .then(response => {
                switch (response.status) {
                    case 200:
                        // Se la richiesta è andata a buon fine, restituisci la risposta come JSON
                        return response.json();

                    case 400:
                        // Se la richiesta è errata (status 400), restituisci il testo della risposta
                        return response.text();

                    default:
                        // Se si verifica un altro tipo di errore, lancia un'eccezione
                        throw new Error("Errore durante la richiesta");
                }
            })
            .then(response => gestisciRisposta(response))
            .catch(error => gestisciErrore(error));
    } else {
        fetch(`http://127.0.0.1:3100/playlist/${id}/${canzone}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then(response => {
            switch (response.status) {
                case 200:
                    // Se la richiesta è andata a buon fine, restituisci la risposta come JSON
                    return response.json();

                case 400:
                    // Se la richiesta è errata (status 400), restituisci il testo della risposta
                    return response.text();
                    
                default:
                    // Se si verifica un altro tipo di errore, lancia un'eccezione
                    throw new Error("Errore durante la richiesta");
            }
        })
        .then(response => gestisciRisposta(response))
        .catch(error => gestisciErrore(error));
    } 
}
// ----------------------BOTTONI PLAYLIST------------------------
// Funzione per cancellare una playlist
function cancellaPlaylist() {
    try {
        // Ottieni l'ID della playlist dalla query string nell'URL
        var playlist = new URLSearchParams(window.location.search).get('playlist');

        // Effettua la richiesta DELETE al server
        fetch(`http://127.0.0.1:3100/playlist/${playlist}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            }
        })
            .then(response => {
                // Gestione della risposta
                switch (response.status) {
                    case 200:
                        // Se la richiesta è andata a buon fine, reindirizza l'utente alla pagina delle playlist
                        window.location.href = "playlist.html";
                    break;

                    case 401:
                        // Errore di autorizzazione
                        alert("Non autorizzato");
                    break;

                    case 403:
                        // Se l'utente non ha i permessi (status 403), mostra un alert
                        alert("Accesso negato. Non hai i permessi necessari.");
                    break;

                    case 404:
                        // Se la playlist non è stata trovata (status 404), mostra un alert
                        response.text().then(text => alert(text));
                    break;

                    case 500:
                        // Se si verifica un errore lato server (status 500), mostra un alert
                        alert("Errore interno del server. Riprova più tardi.");
                    break;

                    default:
                        // Gestione di altri codici di stato
                        alert("Errore sconosciuto durante la cancellazione della playlist.");
                    break;
                }
            })
            .catch(error => alert("Si è verificato un errore durante la richiesta."));
    } catch (error) {
        // Gestione di eventuali errori generici
        alert('Si è verificato un errore durante la cancellazione della playlist.');
    }
}


// Funzione per convertire millisecondi in formato di tempo HH:MM:SS
function msToTime(msDurata) {
    // Calcola il numero di millisecondi, secondi, minuti e ore
    var secondi = parseInt((msDurata / 1000) % 60); // Divisione per 1000 per ottenere i secondi
    var minuti = parseInt((msDurata / (1000 * 60)) % 60); // Divisione per (1000*60) per ottenere i minuti
    var ore = parseInt((msDurata / (1000 * 60 * 60)) % 24); // Divisione per (1000*60*60) per ottenere le ore

    // Aggiunge uno zero davanti se il valore è inferiore a 10
    ore = (ore < 10) ? "0" + ore : ore;
    minuti = (minuti < 10) ? "0" + minuti : minuti;
    secondi = (secondi < 10) ? "0" + secondi : secondi;

    // Restituisce una stringa nel formato HH:MM:SS
    return minuti + ":" + secondi;
}


// Funzione asincrona per importare una playlist
async function importaPlaylist(){
    // Ottieni l'ID della playlist dalla query string nell'URL
    const playlistId = new URLSearchParams(window.location.search).get('playlist');
    
    // Ottieni l'ID dell'utente dalla sessione
    const userId = sessionStorage.getItem('_id');

    try{
        // Controlla se l'ID utente è presente nella sessione
        if (!userId) {
            console.error('ID utente non trovato nel session storage.');
            throw new Error('ID utente non trovato nel session storage.');
        }

        // Ottieni i dati della playlist da importare
        const playlistData = await getPlaylistData(playlistId);

        // Effettua la richiesta POST al server per importare la playlist
        const response = await fetch(`http://127.0.0.1:3100/playlist/${userId}/${playlistId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(playlistData) // Dati della playlist da importare
        });

        // Gestione delle risposte
        switch (response.status) {
            case 200:
                // Se la richiesta è andata a buon fine (status 200), reindirizza alla pagina playlist.html con un messaggio
                window.location.href = "playlist.html?msg=playlistImportata";
            break;

            case 400:
                // Se la richiesta è errata (status 400), mostra un errore con il testo della risposta
                throw new Error("Errore: ");

            case 404:
                // Se l'utente o la playlist non è stata trovata (status 404), mostra un errore
                throw new Error("Errore: ");

            default:
                // Se si verifica un altro tipo di errore, lancia un'eccezione
                throw new Error("Errore durante la richiesta");
        }
    } catch(error){
        // Gestione degli errori
        alert(error);
    }
}


// Funzione asincrona per verificare se l'utente è il creatore della playlist
async function verificaCreator(){   
    // Ottieni l'ID della playlist dalla query string nell'URL
    const playlistId = new URLSearchParams(window.location.search).get('playlist');

    // Ottieni l'ID dell'utente dalla sessione
    const userId = sessionStorage.getItem('_id');
    
    try{
        // Controlla se l'ID utente è presente nella sessione
        if (!userId) {
            console.error('ID utente non trovato nel session storage.');
            throw new Error('ID utente non trovato nel session storage.');
        }

        // Se l'ID della playlist non è presente nella query string, l'utente è il creatore per impostazione predefinita
        if(!playlistId) {
            creator = true;
            return true;
        }

        // Effettua una richiesta GET al server per verificare se l'utente è il creatore della playlist
        const response = await fetch(`http://127.0.0.1:3100/playlist/${userId}/${playlistId}/verificaCreator`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        // Gestione delle risposte
        switch (response.status) {
            case 200:
                // Se la richiesta ha successo (status 200), l'utente è il creatore della playlist
                creator = true; // Imposta la variabile creator a true
            return true; // Restituisce true per indicare che l'utente è il creatore

            case 201:
                // Se la richiesta ha successo ma l'utente non è il creatore (status 201)
                creator = false; // Imposta la variabile creator a false
            return false; // Restituisce false per indicare che l'utente non è il creatore

            case 404:
                // Se l'utente o la playlist non è stata trovata (status 404), mostra un errore
                throw new Error("Errore: ");

            default:
                // Se si verifica un altro tipo di errore, mostra un messaggio generico
                throw new Error("Errore durante la richiesta: ");
        }
    } catch(error){
        // Gestisce gli errori mostrando un alert con il messaggio di errore
        alert(error);
    }
}


// Funzione per gestire la risposta della richiesta
function gestisciRisposta(response) {
    switch (typeof response) {
        case 'string':
            // Se la risposta è una stringa, mostra un alert con il messaggio di errore
            alert(response);
        break;

        case 'object':
            // Se la risposta è un oggetto JSON, ricarica la pagina
            alert("La canzone è stata rimossa con successo");
            window.location.reload();
        break;

        default:
            // Se si verifica un altro tipo di risposta, lancia un'eccezione
            throw new Error("Risposta non gestita");
    }
}


// Funzione per gestire gli errori durante la richiesta
function gestisciErrore(error) {
    // Mostra un errore dettagliato nella console e un alert all'utente
    console.error('Si è verificato un errore durante la rimozione della canzone:', error);
    alert('Si è verificato un errore durante la rimozione della canzone.');
}
