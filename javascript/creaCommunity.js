// Memorizza i vari tag acquisiti dall'utente
let tagValuesArray = [];

// Funzione che permette la creazione di una community ad utente
function creaCommunity() {
    // Recupera l'ID dell'utente che diventerà il creator della nuova Community
    var creator = sessionStorage.getItem('_id');

    // Recupera le informazioni dal form HTML
    var titolo = document.getElementById('titolo');
    var descrizione = document.getElementById('descrizione');
    const errorMessageContainer = document.getElementById('errorMessage');
    const errorMessage = errorMessageContainer.querySelector('.alert');    
    let tagvuoti = false;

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

    // Se c'è almeno un errore, mostra un messaggio di errore e interrompe la richiesta
    if (isError) {
        errorMessage.textContent = "Devi riempire tutti i campi per poter creare la community";
        errorMessageContainer.style.display = "block";

        // Nasconde il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
        return;
    }

    // Se non sono stati inseriti tag, mostra un messaggio di errore e interrompe l'esecuzione
    if (tagvuoti){
        errorMessage.textContent = "NON PUOI CREARE LA COMMUNITY SENZA AVER INSERITO ALMENO UN TAG!";
        errorMessageContainer.style.display = "block";

        // Nascondi il messaggio di errore dopo 3 secondi
        setTimeout(() => {
            errorMessageContainer.style.display = "none";
        }, 3000);
        return;
    }

    // Crea l'oggetto community da inviare al server
    var community = {
        creator: creator,
        titolo: titolo.value.trim(),
        descrizione: descrizione.value.trim(),
        tag: tagValuesArray,
        playlists: [],
        membri: []
    };

    // Effettua una richiesta POST al server per creare la community
    fetch("http://127.0.0.1:3100/community", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(community)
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
                // Se l'utente non è autenticato (status 401), mostra un alert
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
                // Se la risposta è un oggetto JSON, reindirizza alla pagina community.html (pagina in cui appaiono tutte le community create dall'utente)
                window.location.href = "community.html?msg=communityCreata";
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
                <div class="card mx-auto">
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

// Funzione che controlla se l'utente inserisce l'invio per aggiungere un nuovo tag
function handleEnter(event) {
    // Verifica se il tasto premuto è "Enter"
    if (event.key === 'Enter') {
        // Impedisci il comportamento predefinito
        event.preventDefault();
        
        // Chiama la funzione aggiungiTag()
        aggiungiTag();
    }
}