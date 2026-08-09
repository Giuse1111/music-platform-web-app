// Memorizza i vari tag acquisiti dall'utente
let tagValuesArray = [];

// Funzione usata per la creazione di una nuova playlist
async function creaPlaylist() {
    // Recupero l'id del creatore dal sessionStorage
    const creator = sessionStorage.getItem('_id');

    // Recupera i valori degli input
    const titolo = document.getElementById('titolo');
    const descrizione = document.getElementById('descrizione');
    const switchValue = document.getElementById('visibilita').checked;
    const errorMessageContainer = document.getElementById('errorMessage');
    const errorMessage = errorMessageContainer.querySelector('.alert');    
    let tagvuoti = false;

    // Variabile usata per controllare se i campi sono validi
    let isError = false;

    // Titolo non può essere vuoto
    if (!titolo.value.trim()) {
        titolo.classList.add('is-invalid');
        isError = true;
    } else {
        titolo.classList.remove('is-invalid');
    }

    // Descrizione non può essere vuota
    if (!descrizione.value.trim()) {
        descrizione.classList.add('is-invalid');
        isError = true;
    }

    // Almeno un elemento nel campo tag
    if (tagValuesArray.length === 0) {
        tag.classList.add('is-invalid'); // Mancava l'elemento 'tag' da selezionare
        tagvuoti = true;
    }

    // Se c'è almeno un errore, esci senza inviare la richiesta
    if (isError) {
        errorMessage.textContent = "Devi riempire tutti i campi per poter aggiornare la playlist";
        errorMessageContainer.style.display = "block";

        // Nascondi il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
        return;
    }

    if (tagvuoti){
        errorMessage.textContent = "NON PUOI CREARE LA PLAYLIST SENZA AVER MESSO ALMENO UN TAG!";
        errorMessageContainer.style.display = "block";

        // Nascondi il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
        return;
    }

    // Costruzione dell'oggetto playlist con i dati ottenuti
    let playlist = {
        creator: creator,
        titolo: titolo.value.trim(),
        descrizione: descrizione.value.trim(),
        tag: tagValuesArray,
        pubblica: switchValue
    };

    // Effettua la richiesta POST al server
    fetch("http://127.0.0.1:3100/playlist", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(playlist)
    })
    .then(response => {
        switch (response.status) {
            case 200:
                // Se la richiesta è andata a buon fine, restituisci la risposta come JSON
                return response.json();

            case 400:
                // Se la richiesta è errata (status 400), restituisci il testo della risposta
                return response.text();

            case 401:
                // Se l'utente non è autenticato (status 401)
                alert("Non autorizzato");
            break;

            default:
                // Se si verifica un altro tipo di errore, lancia un'eccezione
                throw new Error("Errore durante la richiesta");
        }
    })
    .then(async response => {
        switch (typeof response) {
            case 'string':
                // Se la risposta è una stringa, mostra un alert con il messaggio di errore
                alert(response);
            break

            case 'object':
                // Se la risposta è un oggetto JSON, reindirizza alla pagina playlist.html
                window.location.href = "playlist.html?msg=playlistCreata";
            break;

            default:
                // Se si verifica un altro tipo di risposta, lancia un'eccezione
                throw new Error("Risposta non gestita");
        }
    })
    .catch(error => {
        // Gestione degli errori generici
        alert('Si è verificato un errore durante l\'elaborazione della richiesta.');
    });
}

// Questa funzione viene utilizzata per gestire l'aggiornamento di una playlist esistente
async function aggiornaPlaylist() {
    // Recupera i valori degli input del titolo e della descrizione
    const titolo = document.getElementById('titolo');
    const descrizione = document.getElementById('descrizione');
    const switchValue = document.getElementById('visibilita').checked;
    const errorMessageContainer = document.getElementById('errorMessage');
    const errorMessage = errorMessageContainer.querySelector('.alert');  
    let tagvuoti = false;  

    // Recupera l'ID della playlist dall'URL
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('playlist');

    // Validazione dei campi
    let isError = false;

    // Titolo non può essere vuoto
    if (!titolo.value.trim()) {
        titolo.classList.add('is-invalid');
        isError = true;
    } else {
        titolo.classList.remove('is-invalid');
    }

    // Descrizione non può essere vuota
    if (!descrizione.value.trim()) {
        descrizione.classList.add('is-invalid');
        isError = true;
    }

    // Almeno un elemento nel campo tag
    if (tagValuesArray.length === 0) {
        tag.classList.add('is-invalid');
        tagvuoti = true;
    }

    // Se c'è almeno un errore, esci senza inviare la richiesta
    if (isError) {
        errorMessage.textContent = "Devi riempire tutti i campi per poter aggiornare la playlist";
        errorMessageContainer.style.display = "block";

        // Nascondi il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
        return;
    }

    if (tagvuoti){
        errorMessage.textContent = "NON PUOI AGGIORNARE LA PLAYLIST SENZA AVER MESSO ALMENO UN TAG!";
        errorMessageContainer.style.display = "block";

        // Nascondi il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
        return;
    }

    // Costruzione dell'oggetto updatedPlaylist con i dati ottenuti
    let updatedPlaylist = {
        titolo: titolo.value.trim(),
        descrizione: descrizione.value.trim(),
        tag: tagValuesArray,
        pubblica: switchValue
    };

    try {
        // Invia una richiesta PUT al server per aggiornare la playlist
        const response = await fetch(`http://127.0.0.1:3100/playlist/${id}/update`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedPlaylist)
        });

        const data = await response.json();

        // Gestione della risposta in base allo status ottenuto dalla richiesta 
        switch (response.status) {
            case 200:
                alert(data.message);
                window.location.href = "schedaPlaylist.html?playlist=" + id;
                break;

            case 401:
            case 404:
            case 400:
                // Se si verifica un errore legato all'autenticazione, al reperimento della risorsa o alla validazione dei dati, mostra un alert con il messaggio della risposta
                alert(data.message);
            break;

            case 500:
                // Se si verifica un errore interno del server, mostra un alert con un messaggio generico
                alert("Errore interno del server: " + data.message);
                break;

            default:
                // Se si verifica un errore sconosciuto, mostra un messaggio di errore nella console
                console.error('Errore sconosciuto:', data.message);
        }
    } catch (error) {
        // Gestione degli errori generici
        if (error.status === 500) {
            console.error("Errore generico del server: " + error.message);
        } else {
            console.error("Errore sconosciuto:" + error.message);
        }
    }
}


// Funzione chiamata quando l'utente clicca sul pulsante "Inserisci" per aggiungere un tag
function aggiungiTag() {
    // Recupera il container degli elementi, l'input del tag e il messaggio di errore
    const elementContainer = document.getElementById("element-container-tag");
    const tagInput = document.getElementById('tag');
    const tagValueInput = tagInput.value.trim(); // Tag inserito dall'utente
    const errorMessageContainer = document.getElementById('errorMessage');
    const errorMessage = errorMessageContainer.querySelector('.alert');

    // Verifica se il tagValue non è vuoto
    if (tagValueInput !== "") {
        // Rimuovi eventuali messaggi di errore precedenti
        tagInput.classList.remove('is-invalid');
        errorMessageContainer.style.display = "none";

        // Confronta il tag in minuscolo con quelli presenti nell'array
        // In questo modo non potremo avere il tag "Ciao" e "ciao" in quanto corrisponde allo stesso tag
        const tagValueLower = tagValueInput.toLowerCase();
        if (!tagValuesArray.map(tag => tag.toLowerCase()).includes(tagValueLower)) { // Controlla se una parola c'è già o meno (magari scritta in minuscola/maiuscola)
            // Crea un nuovo elemento card
            const card = document.createElement('div');
            card.classList.add('col');

            // Aggiungi l'HTML della card con il tag inserito dall'utente
            card.innerHTML = `
                <div class="card mx-auto tag">
                    <div class="card-body d-flex justify-content-center align-items-center">
                        <div class="col-2 my-auto d-flex justify-content-center">
                            <i class="fas fa-times text-danger" style="cursor: pointer;" onclick="rimuoviTag(this)"></i>
                        </div>
                        <div class="col">
                            <h5 class="card-title my-auto d-flex justify-content-center">${tagValueInput}</h5>
                        </div>
                    </div>
                </div>
            `;

            // Aggiungi la card al container
            elementContainer.appendChild(card);

            // Aggiungi il valore all'array
            tagValuesArray.push(tagValueInput);

            // Pulisci l'input del tag
            tagInput.value = "";
        } else {
            // Mostra un messaggio di errore se il tag è già presente
            tagInput.classList.add('is-invalid');
            errorMessage.textContent = "Il tag è già presente.";
            errorMessageContainer.style.display = "block";

            // Pulisci l'input del tag
            tagInput.value = "";

            // Nascondi il messaggio di errore dopo 3 secondi
            setTimeout(() => {
                errorMessageContainer.style.display = "none";
            }, 3000);
        }
    } else {
        // Mostra un messaggio di errore se l'input è vuoto
        tagInput.classList.add('is-invalid');
        errorMessage.textContent = "Devi inserire un tag prima di poterlo aggiungere.";
        errorMessageContainer.style.display = "block";

        // Nascondi il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
    }
}


// Funzione chiamata quando l'utente clicca sull'icona "X" per rimuovere un tag
function rimuoviTag(element) {
    // Recupera il container delle card dal documento HTML
    const elementContainer = document.getElementById("element-container-tag");

    // Recupera la card che contiene l'elemento cliccato
    const card = element.closest('.col');

    // Rimuove la card dal DOM
    card.remove();

    // Recupera il valore del tag dalla card rimossa
    const tagValue = card.querySelector('.card-title').textContent.trim();

    // Trova l'indice del tag nel'array e lo rimuove
    const index = tagValuesArray.indexOf(tagValue);
    if (index !== -1) {
        tagValuesArray.splice(index, 1);
    }

    // Riordina le card in base all'ordine originale di inserimento
    elementContainer.innerHTML = ""; // Cancella tutti gli elementi
    tagValuesArray.forEach(tag => {
        const newCard = document.createElement('div');
        newCard.classList.add('col');
        newCard.innerHTML = `
            <div class="card mx-auto">
                <div class="card-body d-flex justify-content-center align-items-center">
                    <div class="col-2 my-auto d-flex justify-content-center">
                        <i class="fas fa-times text-danger" style="cursor: pointer;" onclick="rimuoviTag(this)"></i>
                    </div>
                    <div class="col">
                        <h5 class="card-title my-auto d-flex justify-content-center">${tag}</h5>
                    </div>
                </div>
            </div>
        `;
        elementContainer.appendChild(newCard);
    });
}


// Questa funzione ci permette di recuperare le informazioni di una playlist da Mongo e popolare i campi del form HTML
async function loadPlaylistInfo() {
    try {
        // Recupera l'ID della playlist dall'URL
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('playlist');

        // Recupera il container delle card dal documento HTML
        const elementContainer = document.getElementById("element-container-tag");
        
        // Verifica se l'ID della playlist è valido
        if (!id) {
            console.error("ID della playlist non valido.");
            return;
        }

        // Effettuo una richiesta per ottenere le informazioni della playlist (utilizzeremo la funzione getPlaylistInformation)
        const playlistInfoResponse = await fetch(`http://127.0.0.1:3100/playlist/${id}/info`);
        
        const data = await playlistInfoResponse.json();
        
        // Ora puoi gestire la risposta in base ai valori nel JSON restituito
        switch (playlistInfoResponse.status) {
            case 200:
                // Popola i campi del modulo con i dati ottenuti
                document.getElementById('titolo').value = data.titolo;
                document.getElementById('descrizione').value = data.descrizione;
                const pubblica = data.pubblica;

                // Copia i valori dell'array tag contenuti nel database nel nuovo array tagValuesArray
                tagValuesArray = [...data.tag];

                // Genero le card dei tag
                elementContainer.innerHTML = ""; // Cancella tutti gli elementi
                tagValuesArray.forEach(tag => {
                    const newCard = document.createElement('div');
                    newCard.classList.add('col');
                    newCard.innerHTML = `
                        <div class="card mx-auto">
                            <div class="card-body d-flex justify-content-center align-items-center">
                                <div class="col-2 my-auto d-flex justify-content-center">
                                    <i class="fas fa-times text-danger" style="cursor: pointer;" onclick="rimuoviTag(this)"></i>
                                </div>
                                <div class="col">
                                    <h5 class="card-title my-auto d-flex justify-content-center">${tag}</h5>
                                </div>
                            </div>
                        </div>
                    `;
                    elementContainer.appendChild(newCard);
                });

                // Logica condizionale per la visualizzazione del messaggio
                const tipoVisibilitaElement = document.getElementById('tipoVisibilita');
                const visibilitaSwitchElement = document.getElementById('visibilita');

                if (pubblica) {
                    tipoVisibilitaElement.textContent = "La playlist è ora pubblica.";
                    visibilitaSwitchElement.checked = true; // Se pubblica, checka il campo switch
                } else {
                    tipoVisibilitaElement.textContent = "La playlist è ora privata.";
                    visibilitaSwitchElement.checked = false; // Se privata, deseleziona il campo switch
                }
            break;

            case 404:
                alert(data.message); // Playlist non trovata, mostra un messaggio di avviso e ricarica la pagina
                location.reload();
            break;

            case 500:
                alert("Errore interno del server: " + data.message); //Se c'è un errore durante l'acquisizione delle informazioni, mostra un messaggio di errore
            break; 

            default:
                console.error('Errore sconosciuto:', data.message);
        }
    } catch (error) {
        if (error.status === 500) {
            console.error("Errore generico del server: " + error.message);
        } else{
            console.error("Errore sconosciuto:" + error.message);
        }
    }
}

// Controlla se l'utente inserisce l'invio per aggiungere un nuovo tag
function handleEnter(event) {
    // Verifica se il tasto premuto è "Enter"
    if (event.key === 'Enter') {
        // Impedisci il comportamento predefinito
        event.preventDefault();
        // Chiama la funzione aggiungiTag()
        aggiungiTag();
    }
}