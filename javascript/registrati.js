// Funzione per ottenere i generi musicali disponibili
async function getGeneri() {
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

        // Controlla se la risposta è OK (status 200)
        if (response.ok) {
            // Estrai i dati JSON dalla risposta e restituisci l'array dei generi musicali
            const data = await response.json();
            return data.genres;
        } else {
            // Se la risposta non è OK, gestisci gli errori
            if (response.status == 401) {   // Token scaduto
                // Setto la conferma del token a false per generare un nuovo token ricaricando la pagina
                localStorage.setItem("funzioneEseguita", "false");

                // Ricarico la pagina per generare un nuovo token
                location.reload();
            }

            // Lancia un errore generico in caso di errore nella richiesta
            throw new Error('FETCH GENERI FALLITA');
       }

    } catch (error) {
        // Gestione degli errori
        console.error('Errore:', error);
        throw error; // Rilancia l'errore per gestirlo altrove, se necessario
    };
 }

//Funzione per riempire la lista dei generi e gestirla
async function listaGeneri() {
    // Ottieni i generi musicali da Spotify tramite la funzione getGeneri
    const genres = await getGeneri();
    // Ottieni l'elemento select per le preferenze musicali dal documento HTML
    const preferenze = document.getElementById('preferenze_musicali');
 
    // Itera attraverso tutti i generi musicali ottenuti
    genres.forEach(genre => {
        // Crea un'opzione per ciascun genere e aggiungila all'elemento select
        const option = document.createElement('option');
        option.value = genre;
        option.text = genre;
        preferenze.appendChild(option);
    });
 
    //Per abilitare la selezione multipla per il dropdown
    preferenze.setAttribute('multiple', 'multiple');
 }


//Funzione per la gestione della registrazione 
function registrati() {
    // Ottieni i valori dei campi di input dal documento HTML
    let nome = document.getElementById('nome');
    let cognome = document.getElementById('cognome');
    let username = document.getElementById('username');

    let nome_utente = document.getElementById('nome_utente').value; //Combinato alla variabile dominio indica la mail
    let dominio = document.getElementById('dominio').value;
    let email = '';

    let password = document.getElementById('password');
    let conferma_password = document.getElementById('conferma_password');

    let campoMancante = false;
    let troppoCorto = false;

    // Costruisci l'indirizzo email combinando il nome utente e il dominio
    if((nome_utente != '') && (dominio != '')) {
        email = nome_utente + "@" + dominio;
        email = email.toLowerCase();
    }
    
    // Array contenente i nomi dei campi obbligatori
    const campiObbligatori = ['nome', 'cognome', 'username', 'nome_utente', 'dominio', 'password', 'conferma_password', 'preferenze_musicali'];

    // Controlla se tutti i campi obbligatori sono stati compilati correttamente
    campiObbligatori.forEach(campo => {
        const campoInput = document.getElementById(campo);
    
        if (!campoInput.value) {
            campoInput.classList.add('border'); // Applica lo stile di evidenziazione
            campoInput.classList.add('border-danger');
            campoMancante = true;
        } else {
            campoInput.classList.remove('border'); // Rimuovi lo stile se il campo è stato riempito
    
            if (campoInput.value.length < 3) {
                alert(`Il campo ${campo} deve avere almeno tre caratteri`);
                troppoCorto = true;
            }
        }
    });
    
    // Se manca uno dei campi obbligatori, mostra un messaggio di errore
    if (campoMancante) {
        alert('Compila tutti i campi obbligatori');
        return;
    }

    // Se ci sono campi troppo corti, esce dalla funzione senza eseguire la richiesta fetch
    if (troppoCorto) {
        return;
    }

    // Controlla se le due password inserite corrispondono
    if(password.value != conferma_password.value) {
        alert("Le due password non coincidono")

        // Svuota i campi password e conferma_password
        document.getElementById('password').value = '';
        document.getElementById('conferma_password').value = '';

        // Applica lo stile di evidenziazione ai campi password e conferma_password
        password.classList.add('border');
        password.classList.add('border-danger');

        conferma_password.classList.add('border');
        conferma_password.classList.add('border-danger');

        // Sposta il focus sul campo password
        document.getElementById('password').focus();
        return;
    }

    // Controlli sulle preferenze musicali
    let preferenze_musicali_selezionate = document.querySelectorAll("#preferenze_musicali :checked");
    let preferenze_musicali_values = [];

    for (i = 0; i < preferenze_musicali_selezionate.length; i++) {
        preferenze_musicali_values.push(preferenze_musicali_selezionate[i].value);
    }

    //Controlli sui gruppi musicali
    let gruppi_musicali_selezionati = document.querySelectorAll("#gruppi_musicali :checked");

    let gruppi_musicali_values = []
    for (i = 0; i < gruppi_musicali_selezionati.length; i++) {
        gruppi_musicali_values.push(gruppi_musicali_selezionati[i].value)
    }

    let artisti_preferiti_values = []; // Array vuoto per gli artisti preferiti
    let preferiti = []; // Array vuoto per i brani preferiti

    // Oggetto contenente i dati dell'utente da inviare al server
    var utente = {
        nome: nome.value,
        cognome: cognome.value,
        username: username.value,
        email: email,
        password: password.value,
        preferenze_musicali: preferenze_musicali_values,
        artisti: artisti_preferiti_values,
        preferiti: preferiti
    }

    // Effettua una richiesta POST per registrare l'utente nel server
    fetch("http://127.0.0.1:3100/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(utente) // Viene specificato il corpo della richiesta
    }).then(response => {
        // Gestione delle risposte del server
        switch (response.status) {
            case 200:
                // Se la risposta è OK (status 200), reindirizza a "login?msg=Registrato"
                window.location.href = "login?msg=Registrato";
            break;

            case 401:
                // Se la risposta è Unauthorized (status 401), gestisci l'errore
                response.json().then(data => {
                    alert(data.error);
                });
            break;

            case 400:
                // Se la risposta è Bad Request (status 400), gestisci l'errore
                response.json().then(data => {
                    alert(data.error);
                });
            break;

            case 500:
                // Se la risposta è Internal Server Error (status 500), mostra un alert con il messaggio d'errore
                alert("Errore interno del server. Riprova più tardi.");
            break;

            default:
                // Gestione di altri stati HTTP
                console.error(`Errore sconosciuto: ${response.status}`);
        }
    }).catch(error => alert(error)) // Cattura e mostra eventuali errori durante la richiesta fetch
}