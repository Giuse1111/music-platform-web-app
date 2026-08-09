// Funzione per aggiornare le informazioni dell'utente
async function aggiornaUtente() {
    // Verifica la validazione dell'email
    if (!validazioneEmail()) {
        // Se l'email non è valida, mostra un messaggio di avviso e ricarica la pagina
        alert("Attenzione: la nuova email non rispetta il formato corretto!");
        location.reload();
        return;
    }

    // Ottieniamo i riferimenti agli elementi HTML per username, email, nome e cognome
    var username = document.getElementById('username');
    var email = document.getElementById('email').value;
    var nome = document.getElementById('nome');
    var cognome = document.getElementById('cognome');
    var id = sessionStorage.getItem('_id');

    // Converte l'email in caratteri minuscoli
    email = email.toLowerCase();

    // Costruiamo l'oggetto con le informazioni aggiornate dell'utente
    var updatedUser = {
        nome: nome.value,
        cognome: cognome.value,
        username: username.value,
        email: email
    };

    try {
        // Effettua una richiesta PUT al server per aggiornare le informazioni dell'utente
        const response = await fetch(`http://127.0.0.1:3100/users/${id}/profilo`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedUser)
        });

        // Ottieniamo i dati dalla risposta JSON
        const data = await response.json();

        // Gestione della risposta in base allo stato della risposta
        switch (response.status) {
            case 200:
                // Se l'aggiornamento è avvenuto con successo, controlla se il nome utente è cambiato e aggiorna il Session Storage se necessario, quindi mostra un messaggio di conferma e reindirizza alla pagina del profilo
                if (updatedUser.username != (sessionStorage.getItem('username'))) {
                    sessionStorage.setItem('username', updatedUser.username);
                }
                alert(data.message);
                window.location.href = "profilo.html?msg=aggiornato";
                break;

            case 401:
                // Se si verifica un errore di autorizzazione, mostra un messaggio di errore
                alert(data.message);
                break;

            case 404:
            case 400:
                // Se si verifica un errore utente non trovato o richiesta non valida, mostra un messaggio di errore e ricarica la pagina
                alert(data.message);
                location.reload();
                break;

            case 500:
                // Se si verifica un errore interno del server, mostra un messaggio di errore
                alert("Errore interno del server: " + data.message);
                break;

            default:
                // Se si verifica un errore sconosciuto, mostra un messaggio di errore nella console
                console.error('Errore sconosciuto:', data.message);
        }
    } catch (error) {
        // Se si verifica un errore durante la richiesta, gestisce l'errore
        if (error.status === 500) {
            console.error("Errore generico del server: " + error.message);
        } else {
            console.error("Errore sconosciuto:" + error.message);
        }
    }
}


// Funzione per la validazione dell'email
function validazioneEmail() {
    // Ottieniamo il riferimento all'elemento HTML per l'email
    var email = document.getElementById('email');
    
    // Espressione regolare per la validazione dell'email
    const controlloEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Verifica se l'email inserita corrisponde al formato dell'espressione regolare
    const isValidEmail = controlloEmail.test(email.value);

    // Se l'email non è valida, aggiungi una classe di bordo rosso e restituisci false
    if (!isValidEmail) {
        email.classList.add('border', 'border-danger');
        return false;
    }

    // Restituisci true se l'email è valida
    return true;
}

// Funzione per caricare le informazioni dell'utente
async function loadUserInfo() {
    // Ottieniamo l'ID dell'utente dal Session Storage
    var id = sessionStorage.getItem('_id');

    try {
        // Effettua una richiesta GET al server per ottenere le informazioni dell'utente
        const userInfoResponse = await fetch(`http://127.0.0.1:3100/users/${id}/info`);

        // Ottieniamo i dati dalla risposta JSON
        const data = await userInfoResponse.json();

        // Gestione della risposta in base allo stato della risposta
        switch (userInfoResponse.status) {
            case 200:
                // Se le informazioni dell'utente sono state ottenute con successo, popola i campi del modulo con i dati ottenuti
                document.getElementById('nome').value = data.nome;
                document.getElementById('cognome').value = data.cognome;
                document.getElementById('username').value = data.username;
                document.getElementById('email').value = data.email;
            break;

            case 404:
                // Se l'utente non è trovato, mostra un messaggio di errore e ricarica la pagina
                alert(data.message);
                location.reload();
            break;

            case 500:
                // Se si verifica un errore interno del server, mostra un messaggio di errore
                alert("Errore interno del server: " + data.message);
            break; 

            default:
                // Se si verifica un errore sconosciuto, mostra un messaggio di errore nella console
                console.error('Errore sconosciuto:', data.message);
        }
    } catch (error) {
        // Se si verifica un errore durante la richiesta, gestisce l'errore
        if (error.status === 500) {
            console.error("Errore generico del server: " + error.message);
        } else{
            console.error("Errore sconosciuto:" + error.message);
        }
    }
}