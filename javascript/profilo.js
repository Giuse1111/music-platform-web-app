function eliminaUtente() {
    // Ottieniamo l'ID dell'utente dalla Session Storage
    var id = sessionStorage.getItem('_id')
    
    // Effettua una richiesta DELETE per eliminare l'utente
    fetch(`http://127.0.0.1:3100/users/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    }).then(response => {
        // Gestione della risposta del server
        switch (response.status) {
            case 200:
                // Se la risposta è OK (status 200), eseguire il logout
                logout();
            break;
    
            case 401:
                // Se la risposta è Unauthorized (status 401), mostra un messaggio di errore
                response.json().then(data => {
                    alert(data.error);
                });
            break;
    
            case 404:
                // Se la risposta è Not Found (status 404), mostra un messaggio di errore
                alert("Utente non trovato");
            break;
    
            case 500:
                // Se la risposta è Internal Server Error (status 500), mostra un messaggio di errore generico
                alert("Errore interno del server. Riprova più tardi.");
            break;

            default:
                // Gestione di altri stati HTTP
                console.error(`Errore sconosciuto: ${response.status}`);
            break;
        }
    }).catch(error => alert(error))
}