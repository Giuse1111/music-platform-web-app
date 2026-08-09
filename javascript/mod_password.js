// Funzione per modificare la password dell'utente
async function modificaPassword() {
    // Ottieni i riferimenti agli elementi HTML per la vecchia password, la nuova password e la conferma della nuova password
    var passwordVecchia = document.getElementById('oldPsw');
    var nuovaPassword = document.getElementById('newPsw');
    var confPassword = document.getElementById('confPsw');
    
    // Rimuovi eventuali classi di bordo rosso che indicano errori precedenti
    passwordVecchia.classList.remove('border', 'border-danger');
    nuovaPassword.classList.remove('border', 'border-danger');
    confPassword.classList.remove('border', 'border-danger');
    
    // Verifica la validazione dei campi del form
    try {
        validazione(passwordVecchia, nuovaPassword, confPassword);
    } catch (error) {
        console.error('Qualcosa è andato storto durante la validazione del form');
        alert(error.message);
        return;
    }

    // Ottieni l'ID dell'utente dal Session Storage
    var id = sessionStorage.getItem('_id');

    // Costruisci l'oggetto con i dati da inviare al server
    var dati = {
        vecchia: passwordVecchia.value,
        nuova: nuovaPassword.value,
    }

    try {
        // Effettua una richiesta PUT al server per modificare la password dell'utente
        const response = await fetch(`http://127.0.0.1:3100/users/${id}/password`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dati)
        });

        // Ottieni i dati dalla risposta JSON
        const data = await response.json();

        // Gestione della risposta in base allo stato della risposta
        switch (response.status) {
            case 200:
                // Se la modifica della password è avvenuta con successo, visualizza un messaggio di conferma e reindirizza alla pagina del profilo
                alert(data.message);
                window.location.href = "profilo.html?msg=aggiornato";
                break;

            case 404:
            case 400:
                // Se si verifica un errore a livello utente (ad esempio, utente non trovato o richiesta non valida), visualizza un messaggio di errore e ricarica la pagina
                alert(data.message);
                location.reload();
                break;

            case 500:
                // Se si verifica un errore interno del server, visualizza un messaggio di errore
                alert("Errore interno del server: " + data.message);
                break;

            default:
                // Se si verifica un errore sconosciuto, visualizza un messaggio di errore nella console
                console.error('Errore sconosciuto:', data.message);
                break;
        }
    } catch (error) {
        // Se si verifica un errore durante la richiesta, gestisce l'errore.
        console.error("Errore durante la richiesta:", error);
        alert("Si è verificato un errore durante la richiesta. Si prega di riprovare più tardi.");
    }
}

// Questa funzione esegue la validazione dei campi del form per la modifica della password
function validazione(passwordVecchia, nuovaPassword, confPassword) {
    // Verifica se la password vecchia è vuota o ha meno di 8 caratteri
    if (!passwordVecchia.value || passwordVecchia.value.length < 8) {
        // Se la password vecchia è vuota o troppo corta, aggiungi una classe di bordo rosso e lancia un'eccezione
        passwordVecchia.classList.add('border', 'border-danger');
        throw new Error("La password attuale non è corretta!");
    }

    // Verifica se la nuova password è vuota, ha meno di 8 caratteri, non contiene almeno un numero o un carattere speciale
    if (!nuovaPassword.value || nuovaPassword.value.length < 8) {
        // Se la nuova password è vuota o troppo corta, aggiungi una classe di bordo rosso e lancia un'eccezione
        nuovaPassword.classList.add('border', 'border-danger');
        confPassword.classList.add('border', 'border-danger');
        throw new Error("La nuova password deve contenere almeno 8 caratteri!");
    } else if (!/[0-9]/.test(nuovaPassword.value)) {
        // Se la nuova password non dovesse contenere alcun numero, aggiungi una classe di bordo rosso e lancia un'eccezione
        nuovaPassword.classList.add('border', 'border-danger');
        confPassword.classList.add('border', 'border-danger');
        throw new Error("La nuova password deve contenere almeno un numero!");
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(nuovaPassword.value)) {
        // Se la nuova password non dovesse contenere alcun carattere speciale, aggiungi una classe di bordo rosso e lancia un'eccezione
        nuovaPassword.classList.add('border', 'border-danger');
        confPassword.classList.add('border', 'border-danger');
        throw new Error("La nuova password deve contenere almeno un carattere speciale!");
    }

    // Verifica se la conferma della nuova password coincide con la nuova password
    if (confPassword.value != nuovaPassword.value) {
        // Se la conferma della nuova password è diversa dalla nuova password, aggiungi una classe di bordo rosso ai campi e mostra un messaggio di errore
        nuovaPassword.classList.add('border', 'border-danger');
        confPassword.classList.add('border', 'border-danger');
        throw new Error("La nuova password e la conferma password sono diverse!");
    }

    // Restituisce true se tutti i controlli sono stati superati
    return true;
}
