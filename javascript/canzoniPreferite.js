// Questa funzione prende l'ID della canzone come parametro e tenta di aggiungerla alla playlist preferiti
function aggiungiAiPreferiti(idCanzone) {
    try {
        // Recuperiamo l'ID dell'utente dal session storage
        var id = sessionStorage.getItem('_id');

        // Crea un oggetto data contenente l'ID della canzone che vogliamo aggiungere alla playlist preferiti
        var data = {
            preferiti: idCanzone
        };

        // Effettua la richiesta PUT al server per aggiungere la canzone alla playlist preferiti
        fetch(`http://127.0.0.1:3100/playlist/${id}/aggiungiAiPreferiti`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        })
            .then(response => {
                // Gestione delle risposte del server
                switch (response.status) {
                    case 200:
                        // Se la richiesta è andata a buon fine, mostra un alert con il messaggio di successo
                        alert("Canzone aggiunta alla playlist preferiti con successo");
                    break;

                    case 404:
                        // Se la canzone è già presente nella playlist preferiti, mostra un alert di errore
                        alert("Canzone già presente nella playlist preferiti");
                    break;

                    case 500:
                        // Se si verifica un errore generico sul server (status 500), mostra un alert di errore interno del server
                        alert("Errore interno del server");
                    break;

                    default:
                        // Gestione di altri codici di stato non previsti
                        throw new Error("Errore sconosciuto durante l'aggiunta della canzone alle preferite.");
                }
            })
            .catch(error => {
                // Gestione degli errori durante l'esecuzione della richiesta
                alert('Si è verificato un errore durante l\'aggiunta della canzone alle preferite: ', error);
            });
    } catch (error) {
        // Gestione di eventuali errori generici
        alert('Si è verificato un errore durante l\'aggiunta della canzone alle preferite.');
    }
}

// Questa funzione prende l'ID della canzone come parametro e tenta di rimuoverla dalla playlist preferiti
function rimuoviDaiPreferiti(idCanzone) {
    try {
        // Recupera l'ID dell'utente dalla sessione
        var id = sessionStorage.getItem('_id');

        // Crea un oggetto data contenente l'ID della canzone che vogliamo rimuovere dalla playlist preferiti
        var data = {
            preferiti: idCanzone
        };

        // Effettua una richiesta DELETE al server per rimuovere la canzone dai preferiti
        fetch(`/playlist/${id}/rimuoviDaiPreferiti`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        })
        .then(response => {
            // Gestione delle risposte del server
            switch (response.status) {
                case 200:
                    // Se la richiesta è andata a buon fine, mostra un alert con il messaggio di successo
                    alert("Canzone rimossa dalle preferite con successo");
                    break;

                case 400:
                    // Se la richiesta è errata (status 400), mostra un alert con il messaggio di errore restituito dal server
                    alert(response.text());
                    break;

                case 404:
                    // Se la risorsa non è stata trovata (status 404), mostra un alert
                    alert("Risorsa non trovata");
                    break;

                case 500:
                    // Se si verifica un errore generico sul server (status 500), mostra un alert
                    alert("Errore interno del server");
                    break;

                default:
                    // Gestione di altri codici di stato
                    alert("Errore sconosciuto durante la rimozione dalla playlist preferiti.");
                    break;
            }
        })
        .catch(error => {
            // Gestione degli errori durante l'esecuzione della richiesta
            alert('Si è verificato un errore durante la rimozione dalla playlist preferiti.');
        });
    } catch (error) {
        // Gestione di eventuali errori generici
        alert('Si è verificato un errore durante la rimozione dalla playlist preferiti.');
    }
}

// Questa funzione va a verificare se una determinata canzone fa parte della playlist preferiti
// Se la canzone dovesse far parte della playlist preferiti mostrerà l'icona del cuore pieno, vuoto altrimenti
async function preferita() {
    try {
        // Recupera l'ID dell'utente dal Session Storage
        let id = sessionStorage.getItem('_id');

        // Recupera l'ID della canzone dall'URL della pagina corrente
        let idCanzone = new URLSearchParams(window.location.search).get('id_canzone');

        // Effettua una richiesta GET al server per verificare se la canzone è nella playlist preferiti dell'utente
        const response = await fetch(`http://127.0.0.1:3100/playlist/${id}/preferita/${idCanzone}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        // Gestione delle risposte del server
        switch (response.status) {
            case 200:
                // Se la richiesta ha successo, ottiene i dati dalla risposta JSON
                const data = await response.json();

                // Estrae la variabile booleana che indica se la canzone è nei preferiti
                const isPreferita = data.isPreferita;

                // Modifica l'icona del cuore in base alla presenza della canzone nei preferiti
                let heartIcon = document.getElementById('preferita');

                if (isPreferita) {
                    // Se la canzone è nei preferiti, aggiorna l'icona del cuore a pieno
                    heartIcon.classList.remove('fa-regular');   // Rimuove la classe del cuore vuoto 
                    heartIcon.classList.add('fa-solid');        // Aggiunge la classe del cuore pieno 
                } else {
                    // Se la canzone non è nei preferiti, aggiorna l'icona del cuore a vuoto
                    heartIcon.classList.remove('fa-solid');     // Rimuove la classe del cuore pieno
                    heartIcon.classList.add('fa-regular');      // Aggiunge la classe del cuore vuoto
                }
            break;

            case 400:
                console.error('Richiesta errata durante il recupero dei preferiti');
            break;

            case 401:
                console.error('Non autorizzato durante il recupero dei preferiti');
            break;

            case 404:
                console.error('Risorsa non trovata durante il recupero dei preferiti');
            break;

            case 500:
                console.error('Errore del server durante il recupero dei preferiti');
                break;

            default:
                console.error('Errore sconosciuto durante il recupero dei preferiti');
            break;
        }
    } catch (error) {
        // Gestione di eventuali errori
        console.error('Si è verificato un errore durante la verifica dei preferiti:', error);
    }
}

// Questa funzione va a verificare se una determinata canzone fa parte della playlist preferiti
// Se la canzone dovesse far parte della playlist preferiti verrà restituito true, false altrimenti
// Viene richiamata da una funzione di un'altra pagina
async function isFavourite(idCanzone) {
    try {
        // Recupera l'ID dell'utente dal Session Storage
        let id = sessionStorage.getItem('_id');

        // Effettua una richiesta GET al server per verificare se la canzone è presente nella playlist preferiti dell'utente
        const response = await fetch(`http://127.0.0.1:3100/playlist/${id}/preferita/${idCanzone}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        // Gestione delle risposte del server
        switch (response.status) {
            case 200:
                // Se la richiesta ha successo, ottiene i dati dalla risposta JSON
                const data = await response.json();

                // Estrae la variabile booleana che indica se la canzone è nei preferiti
                const isPreferita = data.isPreferita;

                // Restituisce true se la canzone è nei preferiti, altrimenti false
                if (isPreferita) {
                    return true;
                } else {
                    return false;
                }

            case 400:
                console.error('Richiesta errata durante il recupero dei preferiti');
            break;

            case 401:
                console.error('Non autorizzato durante il recupero dei preferiti');
            break;

            case 404:
                console.error('Risorsa non trovata durante il recupero dei preferiti');
            break;

            case 500:
                console.error('Errore del server durante il recupero dei preferiti');
                break;

            default:
                console.error('Errore sconosciuto durante il recupero dei preferiti');
            break;
        }
    } catch (error) {
        // Gestione di eventuali errori
        console.error('Si è verificato un errore durante la verifica dei preferiti:', error);
    }
}