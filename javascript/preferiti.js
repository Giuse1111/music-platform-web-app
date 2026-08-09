 // GESTIONE ARTISTI PREFERITI:

// Funzione che gestisce la ricerca dell'artista
function gestioneSearch() { 
    // Aggiungi un listener per il cambiamento dell'input di ricerca dell'artista
    document.getElementById("cercaArtista").addEventListener("change", function () {

        // Controlla se il valore dell'input non è vuoto  
        if (this.value !== "") {
            // Abilita il pulsante di aggiunta dell'artista e mostra il campo di ricerca dell'artista
            document.getElementById("addArt").disabled = false;
            document.getElementById("artista").style.display = "block";
        } else {
            // Disabilita il pulsante di aggiunta dell'artista e nasconde il campo di ricerca dell'artista
            document.getElementById("addArt").disabled = true;
            document.getElementById("artista").style.display = "none";
        }
    })

    // Ottenere riferimenti agli elementi di input e selezione per la ricerca dell'artista
    let inputCercaArtista = document.getElementById('cercaArtista')
    let selectArtista = document.getElementById('artista')
    let timeout;

    // Aggiungi un listener per l'input dell'utente
    inputCercaArtista.addEventListener('input', function () {
        // Cancella il timeout esistente, se presente
        clearTimeout(timeout);

        // Imposta un nuovo timeout per effettuare la ricerca dopo 100 millisecondi dall'ultimo input
        timeout = setTimeout(function () {
            cercaArtista(inputCercaArtista.value);

            // Mostra la barra di selezione degli artisti se il campo di ricerca non è vuoto
            if (inputCercaArtista.value !== "") {
                document.getElementById("artista").style.display = "block";
            } else {
                // Nasconde la barra di selezione degli artisti se il campo di ricerca è vuoto
                document.getElementById("artista").style.display = "none";
            }
        }, 100);
    })

    // Aggiungi un listener per il cambiamento nella selezione dell'artista
    selectArtista.addEventListener('change', function () {
        // Imposta il valore dell'input di ricerca con il valore selezionato dalla lista
        inputCercaArtista.value = selectArtista.value;
    });
}


// Funzione per aggiungere un artista preferito all'utente
function aggiungiArtistaUtente() {
    // Ottieni l'elemento <select> che contiene l'artista selezionato dall'utente
    var selectElement = document.getElementById("artista");

    // Ottieni l'artista selezionato dall'utente
    var artista = selectElement.value;

    // Ottieni l'ID dell'utente memorizzato nel Session Storage
    var id = sessionStorage.getItem('_id');

    // Crea un oggetto con i dati da inviare al server
    var data = {
        artisti: artista
    };

    // Effettua una richiesta PUT al server per aggiungere l'artista preferito dell'utente
    fetch(`http://127.0.0.1:3100/users/${id}/artista`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data) // Converte l'oggetto dati in formato JSON
    }).then(response => {
        // Gestione della risposta del server
        switch (response.status) {
            case 200:
                // Se la richiesta ha successo, ricarica la pagina per aggiornare i dati
                window.location.reload();
            break;

            case 401:
                // Se l'utente non è autorizzato, mostra un messaggio di avviso
                window.alert("Non autorizzato");
            break;

            case 400:
                // Se c'è un errore di validazione, restituisci la risposta come JSON
                return response.json();

            case 404:
                // Se l'artista è già presente tra i preferiti dell'utente, mostra un messaggio di avviso
                window.alert("Artista già presente");
            break;

            case 500:
                // Se c'è un errore interno del server, mostra un messaggio di avviso
                window.alert("Errore interno del server");
            break;

            default:
                // Se si verifica un errore sconosciuto, mostra un messaggio di errore
                console.error('Errore sconosciuto:', response.statusText);
                window.alert("Errore sconosciuto");
            break;
        }
    })
    .then(errorData => {
        // Gestione degli errori di validazione
        if (errorData) {
            // Se ci sono errori di validazione, mostra il messaggio di errore restituito dal server
            window.alert(`Errore 400: ${errorData.message}`);
        }
    })
    .catch(error => {
        // Gestione degli errori di rete o di connessione
        window.alert("Errore durante la richiesta: ", error);
    });
}


// Funzione per eliminare un artista preferito dall'utente
function eliminaArtistaUtente(index) {
    // Ottieni l'ID dell'utente memorizzato nella sessione
    var id = sessionStorage.getItem('_id');

    // Artista da eliminare (indice ricevuto come parametro)
    var artista = index;

    // Crea un oggetto con i dati da inviare al server
    var data = {
        artisti: artista
    };

    // Effettua una richiesta DELETE al server per eliminare l'artista preferito dell'utente
    fetch(`http://127.0.0.1:3100/users/${id}/artista`, {
        method: "DELETE",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data) // Converte l'oggetto dati in formato JSON
    }).then(response => {
        // Gestione della risposta del server
        switch (response.status) {
            case 200:
                // Se la richiesta ha successo, ricarica la pagina per aggiornare i dati
                window.location.reload();
                break;

            case 404:
                // Se l'artista non è trovato, mostra un messaggio di avviso
                alert("Errore 404: Artista non trovato");
            break;

            case 500:
                // Se c'è un errore interno del server, mostra un messaggio di avviso
                alert("Errore 500: Errore interno del server");
            break;

            default:
                // Se si verifica un errore sconosciuto, mostra un messaggio di errore
                console.error('Errore sconosciuto:', response.statusText);
                alert("Errore sconosciuto");
            break;
        }
    }).catch(error => {
        // Gestione degli errori di rete o di connessione
        alert("Errore durante la richiesta: ", error);
    });
}


// Funzione per cercare un artista su Spotify
async function cercaArtista(query) {
    // Ottieni il token JWT memorizzato nel localStorage
    var tokenJwt = localStorage.getItem('TOKENSP');

    if (query.trim() != "") { 
        try {
            // Effettua una richiesta GET all'API di Spotify per cercare gli artisti corrispondenti alla query specificata
            const response = await fetch(`https://api.spotify.com/v1/search?q=${query}&type=artist`, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${tokenJwt}`
                },
            });

            // Gestione della risposta del server
            switch (response.status) {
                case 200:
                    // Se la richiesta ha successo, ottieni i risultati della ricerca sotto forma di JSON
                    const searchResult = await response.json();
                    
                    // Ottieni l'elemento HTML dell'input per l'artista
                    var artista = document.getElementById("artista");

                    // Imposta il valore dell'elemento "artista" con i dati dell'artista
                    artista.value = searchResult.artists;

                    // Imposta il contenuto HTML dell'elemento "artista" con i dati dell'artista
                    artista.innerHTML = searchResult.artists;

                    // Questo ciclo crea le opzioni del menu a discesa (mostra 20 opzioni alla volta)
                    for (let i = 0; i < 20; i++) {
                        // Crea un nuovo elemento option per l'artista
                        var opt = document.createElement("option");                    
                        
                        // Imposta il valore dell'elemento option (corrisponde all'ID dell'artista)
                        opt.value = searchResult.artists.items[i].id;

                        // Imposta il testo dell'opzione del menu a tendina (nome dell'artista)
                        opt.innerHTML = searchResult.artists.items[i].name;

                        // Aggiunge l'elemento option al menu a tendina degli artisti
                        artista.appendChild(opt);
                    }
                break;

                case 401:
                    // Se non autorizzato, reimposta la conferma del token a false e ricarica la pagina
                    localStorage.setItem("funzioneEseguita", "false");
                    location.reload();  
                    break;

                case 403:
                    // Se c'è un errore di autorizzazione, mostra un messaggio di avviso
                    alert("Errore 403: Bad OAuth request");
                    break;

                case 429:
                    // Se superati i limiti di rate, mostra un messaggio di avviso
                    alert("Errore 429: Exceeded rate limits");
                    break;

                default:
                    // Se si verifica un errore sconosciuto, mostra un messaggio di errore
                    console.error('Errore sconosciuto:', response.statusText);
                    alert("Errore sconosciuto");
                break;
            }

        } catch (error) {
            // Gestione degli errori durante la richiesta
            alert("Errore durante la richiesta");
        }
    }

    // Ottiene gli elementi DOM per l'input di ricerca e il menu a discesa degli artisti
    let input = document.getElementById('cercaArtista');
    let select = document.getElementById('artista');

    select.addEventListener('change', function () {
        let selectedIndex = select.selectedIndex; // Ottieni l'indice dell'opzione selezionata
        let selectedOption = select.options[selectedIndex]; // Ottieni l'opzione selezionata
        let artistName = selectedOption.textContent; // Ottieni il testo dell'opzione selezionata
        input.value = artistName; // Imposta il valore dell'input con il nome dell'artista selezionato
    });
}


// Funzione per ottenere gli artisti preferiti dell'utente
async function getArtistiUtente() {
    // Ottieni l'ID dell'utente dalla sessionStorage
    var id = sessionStorage.getItem('_id');
    // Ottieni il token JWT memorizzato nel localStorage
    var tokenJwt = localStorage.getItem('TOKENSP');

    try {
        // Effettua una richiesta GET al server per ottenere le informazioni sull'utente
        const responseUtente = await fetch(`http://127.0.0.1:3100/users/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione della risposta del server per le informazioni sull'utente
        switch (responseUtente.status) {
            case 200:
                console.log('Utente restituito correttamente');
            break;

            case 400:
                console.error('Errore nella richiesta:', data.message);
            break;

            case 404:
                console.error('Utente non trovato');
            break;
            
            default:
                console.error('Errore sconosciuto:', data.message);
        }

        // Estrai i dati JSON dalla risposta relativa all'utente
        const art = await responseUtente.json();

        // Array per memorizzare i nomi degli artisti preferiti
        var popArt = [];

        // Array per memorizzare le immagini degli artisti preferiti
        var immaginiArtisti = [];

        // Seconda fetch per ottenere i dati degli artisti associati all'utente
        for (var i = 0; i < art[0].artisti.length; i++) {
            const responseArtista = await fetch(`https://api.spotify.com/v1/artists/${art[0].artisti[i]}`, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + tokenJwt
                },
            });

            // Gestione della risposta del server per le informazioni sull'artista
            switch (responseArtista.status) {
                case 200:
                    console.log('Artista aggiunto con successo:');
                break;

                case 400:
                    console.error('Errore nella richiesta:', data.message);
                break;

                case 401:
                    // Se non autorizzato, reimposta la conferma del token a false e ricarica la pagina
                    localStorage.setItem("funzioneEseguita", "false");
                    location.reload();  
                break; // Passa all'artista successivo in caso di errore

                case 404:
                    console.error('Artista non trovato');
                break;

                default:
                    console.error('Errore sconosciuto:', data.message);
                break;
            }

            const data = await responseArtista.json();

            popArt.push(data.name);

            if (data.images && data.images.length > 0 && data.images[0].url != null) {
                immaginiArtisti.push(data.images[0].url);
            } else {
                immaginiArtisti.push("https://picturesofmaidenhead.files.wordpress.com/2019/01/image-not-found.jpg");
            }
        }

        // Ottieni il container degli elementi per gli artisti
        const elementContainer = document.getElementById("element-container-artisti");

        // Crea una riga per contenere le card degli artisti preferiti
        const row = document.createElement('div');
        row.classList.add('row', 'row-cols-1', 'row-cols-sm-2', 'row-cols-md-3', 'row-cols-lg-4', 'row-cols-xl-5', 'row-cols-xxl-6', 'g-4', 'justify-content-center');

        // Itera sugli artisti preferiti dell'utente per creare le card
        for (let i = 0; i < art[0].artisti.length; i++) {
            const card = document.createElement('div');
            card.classList.add('col');

            const artistImage = immaginiArtisti[i]; 

            // Costruisci la struttura HTML per la card dell'artista
            card.innerHTML = `
                <div class="card mx-auto">
                    <img src="${artistImage}" class="card-img-top artist-img" alt="Immagine Artista">
                    <div class="card-body">
                        <h5 class="card-title overflow-hidden" style="height: 2.5em; overflow: hidden; text-overflow: ellipsis;">
                            ${popArt[i]}
                        </h5>
                        <button class="btn btn-danger" onclick="eliminaArtistaUtente('${art[0].artisti[i]}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            row.appendChild(card);
        }

        // Aggiungi la riga al contenitore degli elementi
        elementContainer.appendChild(row);
    } catch (error) {
        // Gestione degli errori
        console.error("Stato dell'errore:", error.status);
        if (error.status === 500) {
            console.error("Errore generico:", error.message);
        } else {
            console.error("Errore sconosciuto:", error.message);
        }
    }
}

/*----------------------------GESTIONE GENERI PREFERITI----------------------------*/

// Funzione per ottenere i generi preferiti dell'utente
function getGeneriUtente() {
    // Ottieni l'ID dell'utente dalla sessionStorage
    var id = sessionStorage.getItem('_id');

    // Effettua una richiesta GET al server per ottenere le informazioni sull'utente
    fetch(`http://127.0.0.1:3100/users/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        }
    }).then(response => {
        // Gestione della risposta del server
        switch (response.status) {
            case 200:
                return response.json(); // Estrai i dati JSON dalla risposta

            case 404:
                throw new Error("Utente non trovato");

            case 500:
                throw new Error("Errore interno del server");

            default:
                throw new Error(`Errore nella richiesta: ${response.status} ${response.statusText}`);
        }
    }).then(gen => {
        // Callback per gestire i dati ottenuti dall'utente
        const contPlay = document.getElementById('card-generi');

        // Crea una riga per contenere le card dei generi musicali preferiti
        const row = document.createElement('div');
        row.classList.add('row', 'row-cols-1', 'row-cols-sm-2', 'row-cols-md-3', 'row-cols-lg-4', 'row-cols-xl-5', 'row-cols-xxl-6', 'g-4', 'justify-content-center');

        // Itera sui generi musicali preferiti dell'utente per creare le card
        for (let i = 0; i < gen[0].preferenze_musicali.length; i++) { // Puoi cambiare il numero di card da generare
            const card = document.createElement('div');
            card.classList.add('col');
            card.innerHTML = `
                            <div class="card text-center mx-auto" style="height: 120px;"> 
                                <div class="card-body d-flex flex-column justify-content-between">
                                    <h5 class="card-title "> ${gen[0].preferenze_musicali[i]}</h5>
                                    <button class="btn btn-danger" onclick="eliminaGenereUtente('${gen[0].preferenze_musicali[i]}')">
                                        <i class="fas fa-trash-alt"></i> <!-- Icona del cestino -->
                                    </button>
                                </div>
                            </div>
                            `;
                row.appendChild(card);
        }
        
        // Aggiungi la riga al contenitore dei generi musicali preferiti
        contPlay.appendChild(row);
    }).catch(error => {
        // Gestione degli errori
        if (error.message) {
            console.error('Errore:', error);
        } else {
            console.error("Si è verificato un errore durante il recupero dei generi utente. Si prega di riprovare.");
        }
    });
}


// Funzione per ottenere i generi musicali disponibili su Spotify
async function fetchGeneri() {
    // Ottieni il token JWT memorizzato nel localStorage
    var tk = localStorage.getItem('TOKENSP');

    try {
        // Effettua una richiesta GET per ottenere i generi musicali disponibili
        const response = await fetch("https://api.spotify.com/v1/recommendations/available-genre-seeds", {
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + tk,
                }
        });

        // Gestione della risposta del server
        switch (response.status) {
            case 200:
                // Estrai i dati JSON dalla risposta
                const data = await response.json();
                return data.genres; // Restituisci l'array dei generi musicali

            case 401:        
                // Se il token è scaduto, reimposta la conferma del token a false e ricarica la pagina per generare un nuovo token        
                localStorage.setItem("funzioneEseguita", "false"); 
                location.reload();
                throw new Error("Token scaduto");

            case 403:
                throw new Error("Bad OAuth request");

            case 429:
                throw new Error("Limite di richieste raggiunto");

            default:
                throw new Error(`Errore nella richiesta: ${response.status} ${response.statusText}`);
        }

    } catch (error) {
        // Gestione degli errori
        console.error('Errore:', error);
        throw error;
    };
 }


// Funzione per ottenere i generi musicali disponibili su Spotify
async function getGeneriSpotify() {
    // Ottieni i generi musicali da Spotify tramite la funzione fetchGeneri
    const genres = await fetchGeneri();
    // Ottieni l'elemento select per i generi musicali dal documento HTML
    const preferenze = document.getElementById('generi');

    // Itera attraverso tutti i generi musicali ottenuti
    genres.forEach(genre => {
        // Crea un'opzione per ciascun genere e aggiungila all'elemento select
        const option = document.createElement('option');
        option.value = genre;
        option.text = genre;
        preferenze.appendChild(option);
     });
  
     // Per abilitare la selezione multipla per il dropdown
     preferenze.setAttribute('multiple', 'multiple');
}


// Funzione per cercare i generi musicali disponibili su Spotify
function cercaGeneri(genres) {
    // Ottieni l'elemento input per la ricerca
    var input = document.getElementById('cercaGenere');

    // Ottieni l'elemento select per i generi musicali
    var select = document.getElementById('generi');

    // Ottieni tutte le opzioni all'interno dell'elemento select
    var options = select.getElementsByTagName('option');

    // Aggiungi un listener per l'evento input sull'elemento di input per la ricerca
    input.addEventListener('input', function () {
        // Converti il valore di ricerca in minuscolo
        var searchValue = input.value.toLowerCase();

        // Itera su tutte le opzioni nell'elemento select
        for (var i = 0; i < options.length; i++) {
            // Converti il testo dell'opzione corrente in minuscolo per una corrispondenza case-insensitive
            var optionText = options[i].text.toLowerCase();

            // Controlla se il testo dell'opzione include il valore di ricerca
            if (optionText.includes(searchValue)) {
                // Se l'opzione corrente corrisponde alla ricerca, mostrala
                options[i].style.display = 'block';
            } else {
                // Altrimenti, nascondi l'opzione
                options[i].style.display = 'none';
            }
        }
    });

    // Aggiungi un listener per l'evento change sull'elemento select per sincronizzare il valore di input con l'opzione selezionata
    select.addEventListener('change', function () {
        // Imposta il valore dell'input sul valore selezionato nell'elemento select
        input.value = select.value;
    });
}


// Funzione per aggiungere un genere musicale preferito all'utente
function aggiungiGenereUtente() {
    // Ottieni l'elemento select per i generi musicali dal documento HTML
    var selectElement = document.getElementById("generi");

    // Ottieni il genere selezionato dall'utente
    var genere = selectElement.value;
    // Ottieni l'ID dell'utente dalla sessionStorage
    var id = sessionStorage.getItem('_id');

    // Crea l'oggetto da inviare nel corpo della richiesta PUT
    var data = {
        preferenze_musicali: genere
    };
   
    // Effettua una richiesta PUT per aggiungere il genere musicale preferito dell'utente
    fetch(`http://127.0.0.1:3100/users/${id}/genere`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    })
        .then(response => { 
            // Gestione delle risposte
            switch (response.status) {
                case 200:
                    // Se la richiesta è stata elaborata con successo, ricarica la pagina
                    window.location.reload();
                break;

                case 400:
                    alert("Genere già presente");
                break;

                case 404:
                    alert("Risorsa non trovata");
                break;

                case 500:
                    alert("Errore interno del server");
                break;

                default:
                    alert("Errore sconosciuto");
            }
        })
        .then(responseText => {
            if (responseText) {
                alert(responseText);
            }
        })
        .catch(error => alert(error))
}


// Funzione per eliminare un genere musicale preferito dall'utente
function eliminaGenereUtente(index) {
    // Ottieni l'ID dell'utente dalla Session Storage
    var id = sessionStorage.getItem('_id');
    
    // Ottieni il genere musicale da eliminare
    var genere = index
    var data = {
        preferenze_musicali: genere
    }

    // Effettua una richiesta DELETE per eliminare il genere musicale preferito dell'utente
    fetch(`http://127.0.0.1:3100/users/${id}/genere`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    }).then(response => { 
        // Gestione delle risposte
        switch (response.status) {
            case 200:
                // Se la richiesta è stata elaborata con successo, ricarica la pagina
                window.location.reload();
                break;
    
            case 400:
                return response.text();
    
            case 401:
                alert("Errore 401: Non autorizzato");
                break;
    
            case 404:
                alert("Errore 404: Risorsa non trovata");
            break;
    
            case 500:
                alert("Errore 500: Errore del server");
            break;
    
            default:
                alert("Errore sconosciuto");
            break;
            }
        })
        .then(response => {
            if (typeof response === 'string') {
                alert(response);
            }
        })
        .catch(error => alert(error))
}
