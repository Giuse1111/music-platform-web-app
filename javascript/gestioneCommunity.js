// Memorizza i vari tag acquisiti dall'utente
let tagValuesArray = [];

// Memorizza i vari username acquisiti dall'utente
let usernameValuesArray = [];

// Memorizza i vari id degli utenti attualmente partecipanti alla community
let usernameIdArray = [];


// Funzione che ci permette di aggiornare le informazioni della community (Nome, Descrizione, Tag e Partecipanti)
async function aggiornaCommunity() {
    // Recupera i valori degli input del titolo e della descrizione
    const titolo = document.getElementById('titolo');
    const descrizione = document.getElementById('descrizione');
    const errorMessageContainer = document.getElementById('errorMessage');
    const errorMessage = errorMessageContainer.querySelector('.alert');  
    let tagvuoti = false;  

    // Recupera l'ID della community dall'URL
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('community');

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
        errorMessage.textContent = "Devi riempire tutti i campi per poter aggiornare la community";
        errorMessageContainer.style.display = "block";

        // Nascondi il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
        return;
    }

    // Se l'array tagvuoti dovesse essere vuoto mostra un mssaggio di errore e interrompe l'esecuzione
    if (tagvuoti){
        errorMessage.textContent = "NON PUOI AGGIORNARE LA COMMUNITY SENZA AVER INSERITO ALMENO UN TAG!";
        errorMessageContainer.style.display = "block";

        // Nascondi il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
        return;
    }

    // Creazione dell'oggetto updatecommunity utilizzato per aggiornare la community
    let updatedcommunity = {
        titolo: titolo.value.trim(),
        descrizione: descrizione.value.trim(),
        tag: tagValuesArray,
        membri: usernameIdArray // Array contenente gli ID degli utenti membri della community
    };

    try {
        // Effettua una richiesta PUT al server per aggiornare la community
        const response = await fetch(`http://127.0.0.1:3100/community/${id}/update`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedcommunity) // Invia i dati della community aggiornata
        });

        // Ottiene la risposta dal server come JSON
        const data = await response.json();

        // Gestione delle risposte del server
        switch (response.status) {
            case 200:
                // Se l'aggiornamento è avvenuto con successo, mostra un messaggio di successo e reindirizza alla scheda della community
                alert(data.message);
                window.location.href = "schedacommunity.html?community=" + id;
                break;

            case 401:
            case 404:
            case 400:
                // Se si verificano errori di autorizzazione, risorsa non trovata o richiesta errata, mostra un messagio di errore
                alert(data.message);
            break;

            case 500:
                // Se si verifica un errore interno del server, mostra un messaggio di errore specifico
                alert("Errore interno del server: " + data.message);
                break;

            default:
                // Se si verifica un errore sconosciuto, mostra un messaggio di errore generico
                console.error('Errore sconosciuto:', data.message);
        }
    } catch (error) {
        // Gestione degli errori durante l'esecuzione della richiesta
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

    // Trova l'indice del tag nel'array e rimuovilo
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


// Funzione chiamata quando l'utente clicca sull'icona "X" per rimuovere un tag
function rimuoviUsername(element) {
    // Recupera il container delle card dal documento HTML
    const elementContainer = document.getElementById("element-container-username");

    // Recupera la card che contiene l'elemento cliccato
    const card = element.closest('.col');

    // Rimuove la card dal DOM
    card.remove();

    // Recupera il valore del tag dalla card rimossa: GLI DOBBIAMO DARE L'ID
    const usernameValue = card.querySelector('.card-title').textContent.trim();

    // Trovo l'indice dell'username che devo cancellare e tanto sarà lo stesso dell'array di id
    let indice = usernameValuesArray.indexOf(usernameValue);

    // Sfruttiamo il fatto che i due array sono posizionali per ricavare l'id da rimuovere!
    const usernameRemove = usernameIdArray[indice];

    // Trova l'indice del tag nel'array e rimuovilo
    const index = usernameIdArray.indexOf(usernameRemove);
    if (index !== -1) {
        usernameValuesArray.splice(index, 1);
        usernameIdArray.splice(index, 1);
    }

    // Riordina le card in base all'ordine originale di inserimento
    elementContainer.innerHTML = ""; // Cancella tutti gli elementi
    for(let i = 0; i < usernameValuesArray.length; i++){
        const newCard = document.createElement('div');
        newCard.classList.add('col');
        newCard.innerHTML = `
            <div class="card mx-auto">
                <div class="card-body d-flex justify-content-center align-items-center">
                    <div class="col-2 my-auto d-flex justify-content-center">
                        <i class="fas fa-times text-danger" style="cursor: pointer;" onclick="rimuoviUsername(this)"></i>
                    </div>
                    <div class="col">
                        <h5 class="card-title my-auto d-flex justify-content-center">${usernameValuesArray[i]}</h5>
                    </div>
                </div>
            </div>
        `;
        elementContainer.appendChild(newCard); // Modificato da elementContainer2 a elementContainer
    }    
}

// Carica le informazioni della community 
async function loadcommunityInfo() {
    try {
        // Recupera l'ID della community dall'URL
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('community');

        // Recupera il container delle card per i tag dal documento HTML
        const elementContainer = document.getElementById("element-container-tag");

        // Recupera il container delle card per gli utenti dal documento HTML
        const elementContainer2 = document.getElementById("element-container-username");
        
        if (!id) {
            console.error("ID della community non valido.");
            return;
        }

        // Effettuo la fetch per ottenere le informazioni della community del server
        const communityInfoResponse = await fetch(`http://127.0.0.1:3100/community/${id}`);
        
        const d = await communityInfoResponse.json();
        const data = d.community;
        
        switch (communityInfoResponse.status) {
            case 200:
                // Ottiene gli username degli utenti appartenenti alla community
                for (let i = 0; i < data.membri.length; i++) {
                    usernameIdArray.push(data.membri[i]);
                    const username = await fetch(`http://127.0.0.1:3100/ottieniUsername/${data.membri[i]}`)  
                    
                    const response = await username.json();
                    usernameValuesArray.push(response.username);
                }

                // Genera le card degli utenti
                elementContainer2.innerHTML = ""; // Cancella tutti gli elementi

                for(let i = 0; i < usernameValuesArray.length; i++){
                    const newCard = document.createElement('div');
                    newCard.classList.add('col');
                    newCard.innerHTML = `
                        <div class="card mx-auto">
                            <div class="card-body d-flex justify-content-center align-items-center">
                                <div class="col-2 my-auto d-flex justify-content-center">
                                    <i class="fas fa-times text-danger" style="cursor: pointer;" onclick="rimuoviUsername(this)"></i>
                                </div>
                                <div class="col">
                                    <h5 class="card-title my-auto d-flex justify-content-center">${usernameValuesArray[i]}</h5>
                                </div>
                            </div>
                        </div>
                    `;
                    elementContainer2.appendChild(newCard);
                }

                // Popola i campi del modulo con i dati ottenuti
                document.getElementById('titolo').value = data.titolo;
                document.getElementById('descrizione').value = data.descrizione;


                tagValuesArray = [...data.tag]; // Copia i valori dell'array tag del database nel nuovo array tagValuesArray

                // Genera le card dei tag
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

            break;

            case 404:
                alert(data.message); // Community non trovata
                location.reload();
            break;

            case 500:
                alert("Errore interno del server: " + data.message); //Se ci dovesse essere un errore dovuto all'acquisizione delle informazioni, il codice sarà 500
            break; 

            default:
                console.error('Errore sconosciuto:', data.message);
        }
    } catch (error) {
        // Gestione degli errori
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

// Funzione che permette di cancellare una community
function eliminaCommunity() {
    try {
        // Ottieni l'ID della playlist dalla query string nell'URL
        var community = new URLSearchParams(window.location.search).get('community');

        // Effettua la richiesta DELETE al server
        fetch(`http://127.0.0.1:3100/community/${community}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            }
        })
            .then(response => {
                switch (response.status) {
                    case 200:
                        // Se la richiesta è andata a buon fine, reindirizza l'utente alla pagina delle community
                        window.location.href = "community.html";
                    break;

                    case 404:
                        // Se la community non è stata trovata (status 404), mostra un alert
                        response.text().then(text => alert(text));
                    break;

                    case 500:
                        // Se si verifica un errore lato server (status 500), mostra un alert
                        alert("Errore interno del server. Riprova più tardi.");
                    break;

                    default:
                        // Gestione di altri codici di stato
                        alert("Errore sconosciuto durante la cancellazione della community.");
                    break;
                }
            })
            .catch(error => alert("Si è verificato un errore durante la richiesta: ", error));
    } catch (error) {
        // Gestione di eventuali errori generici
        alert('Si è verificato un errore durante la cancellazione della playlist: ', error);
    }
}