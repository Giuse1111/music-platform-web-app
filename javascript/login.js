// Questa funzione gestisce il processo di login dell'utente
function login() {
    // Verifica se il form è stato validato correttamente
    if (!validazione()) {
        console.error('Qualcosa durante la validazione del form è andata storta...');
        return;
    }

    // Ottieni i valori inseriti dall'utente per email e password
    var email = document.getElementById('email').value
    var password = document.getElementById('password').value

    // Trasforma l'email in minuscolo
    email = email.toLowerCase();

    // Crea un oggetto 'user' contenente email e password
    user = {
        email: email,
        password: password
    }

    // Seleziona il container e aggiungi un elemento vuoto per visualizzare la conferma
    let container = document.getElementsByClassName('container')[0];
    container.innerHTML += ``

    // Effettua una richiesta POST al server per il login dell'utente
    fetch("http://127.0.0.1:3100/login", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    })
        .then(response => {
            if (response.status === 200) {
                // Se il login è avvenuto con successo, visualizza un messaggio di benvenuto
                response.json().then(logged_user => {
                    parameters = "BENVENUTO!"  //se parameters non è vuoto (e quindi sei qui dopo la registrazione) aggiungo questo testo alla conferma 
                    document.getElementById('alert-success').classList.remove('d-none')
                    document.getElementById('alert-success').innerHTML = parameters

                    // Salva i dati dell'utente nel Session Storage per utilizzi futuri
                    sessionStorage.setItem("_id", logged_user._id);
                    sessionStorage.setItem("username", logged_user.username);
                    setTimeout(() => { window.location.replace('/homepage.html') }, 1500); // Ritardiamo il reindirizzamento all'homepage
                });
            } else if (response.status === 401) {
                // Se le credenziali sono errate, visualizza un messaggio di errore
                parameters = "Login fallito: credenziali errate!"  
                document.getElementById('alert-failure').classList.remove('d-none')
                document.getElementById('alert-failure').innerHTML = parameters
                setTimeout(() => { location.reload() }, 2500); // Ricarica la pagina dopo 2.5 secondi
            } else if (response.status === 500) {
                // Se si verifica un errore interno del server, visualizza un messaggio di errore
                parameters = "Errore interno del server! Riprova più tardi"  
                document.getElementById('alert-failure').classList.remove('d-none')
                document.getElementById('alert-failure').innerHTML = parameters
                setTimeout(() => { location.reload() }, 2500); // Ricarica la pagina dopo 2.5 secondi
            } else {
                // Se si verifica un errore sconosciuto, visualizza un messaggio di errore nella console
                console.error('Errore sconosciuto:', response.status);
            }
        })
        .catch(error => {
            // Se si verifica un errore durante la richiesta di login, visualizza un messaggio di errore nella console
            console.error('Errore durante la richiesta di login:', error);
        });
}


// Questa funzione esegue la validazione dei campi email e password nel form di login
function validazione() {
    // Ottieni gli elementi HTML per email e password
    var email = document.getElementById('email');
    var password = document.getElementById('password');

    // Rimuovi eventuali classi di bordo rosso che indicano errori precedenti
    email.classList.remove('border', 'border-danger');
    password.classList.remove('border', 'border-danger');

    // Espressione regolare per controllare la validità dell'email
    const controlloEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Verifica se l'email inserita soddisfa il formato dell'espressione regolare
    const isValidEmail = controlloEmail.test(email.value);

    // Se l'email non è valida, aggiungi una classe di bordo rosso e lancia un'eccezione
    if (!isValidEmail) {
        email.classList.add('border', 'border-danger');
        throw new Error("Email non valida!");
    }

    // Verifica se la password è vuota o ha meno di 8 caratteri
    if (!password.value || password.value.length <= 7) {
        // Se la password è troppo corta, aggiungi una classe di bordo rosso e lancia un'eccezione
        password.classList.add('border', 'border-danger');
        throw new Error("La password deve contenere almeno 8 caratteri!");
    }

    // Restituisce true se entrambi i campi sono validi
    return true;
}

