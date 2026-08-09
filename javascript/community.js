// Funzione che mostra tutte le community dell'utente
async function mostraCommunity() {
    // Recupera l'ID dell'utente dal Session Storage
    var id = sessionStorage.getItem('_id');

    try {
        // Effettua la richiesta GET al server per le ottenere le informazioni sulle community dell'utente
        const response = await fetch(`http://127.0.0.1:3100/community/${id}/info`, { 
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione delle risposte del server
        switch (response.status) {
            case 200:
                // Se la richiesta ha successo (status 200), ottiene i dati dalla risposta JSON
                const community = await response.json();

                // Chiamata della funzione recuperaCommunity per mostrare le community ottenute dalla risposta
                recuperaCommunity(community);
                break;

            case 401:
                // Se l'utente non è autorizzato (status 401), mostra un alert
                alert("Non autorizzato");
                break;

            default:
                // Se si dovesse verificare un errore generico, genera un'eccezione
                throw new Error("Errore durante la richiesta delle community");
        }
    } catch (error) {
        // Gestione degli errori generici
        alert('Si è verificato un errore durante il recupero delle community');
    }
}

// Funzione che permette di visualizzare dinamicamente le card delle community
function recuperaCommunity(community) {
    // Ottiene l'elemento del DOM che conterrà le card delle community (container-community)
    const elementContainer = document.getElementById("container-community");
    
    // Crea un nuovo elemento div per rappresentare una riga di card, utilizzando Bootstrap per la formattazione
    const row = document.createElement('div');
    row.classList.add('row', 'justify-content-center');
    
    // Itera su tutte le community ricevute come parametro
    for (let i = 0; i < community.length; i++) {
        // Crea un nuovo elemento div per rappresentare una singola card della community, utilizzando Bootstrap per la formattazione
        const card = document.createElement('div');
        card.classList.add('col-lg-3', 'col-md-4', 'col-sm-6', 'col-9');
        
        // Popola il contenuto HTML della card con i dati della community
        card.innerHTML = `
            <div class="solution_cards_box">
                <div class="card solution_card mx-auto border-0">
                    <div class="hover_color_bubble"></div>
                    <div class="so_top_icon">
                        <svg id="Layer_1" enable-background="new 0 0 512 512" height="50" viewBox="0 0 512 512" width="40" xmlns="http://www.w3.org/2000/svg">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><!--!Font Awesome Free 6.5.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path d="M72 88a56 56 0 1 1 112 0A56 56 0 1 1 72 88zM64 245.7C54 256.9 48 271.8 48 288s6 31.1 16 42.3V245.7zm144.4-49.3C178.7 222.7 160 261.2 160 304c0 34.3 12 65.8 32 90.5V416c0 17.7-14.3 32-32 32H96c-17.7 0-32-14.3-32-32V389.2C26.2 371.2 0 332.7 0 288c0-61.9 50.1-112 112-112h32c24 0 46.2 7.5 64.4 20.3zM448 416V394.5c20-24.7 32-56.2 32-90.5c0-42.8-18.7-81.3-48.4-107.7C449.8 183.5 472 176 496 176h32c61.9 0 112 50.1 112 112c0 44.7-26.2 83.2-64 101.2V416c0 17.7-14.3 32-32 32H480c-17.7 0-32-14.3-32-32zm8-328a56 56 0 1 1 112 0A56 56 0 1 1 456 88zM576 245.7v84.7c10-11.3 16-26.1 16-42.3s-6-31.1-16-42.3zM320 32a64 64 0 1 1 0 128 64 64 0 1 1 0-128zM240 304c0 16.2 6 31 16 42.3V261.7c-10 11.3-16 26.1-16 42.3zm144-42.3v84.7c10-11.3 16-26.1 16-42.3s-6-31.1-16-42.3zM448 304c0 44.7-26.2 83.2-64 101.2V448c0 17.7-14.3 32-32 32H288c-17.7 0-32-14.3-32-32V405.2c-37.8-18-64-56.5-64-101.2c0-61.9 50.1-112 112-112h32c61.9 0 112 50.1 112 112z"/></svg>
                        </svg>
                    </div>

                    <div class="solu_title text-truncate">
                        <h3>${community[i].titolo}</h3>
                    </div>
                    <div class="solu_description">
                        <p>
                            ${community[i].descrizione}
                        </p>
                        <button type="button" class="btn-read-more">Visualizza</button>
                    </div>
                </div>
        `;
        
        // Aggiunta di un gestore di eventi onclick al bottone per reindirizzare l'utente alla pagina della community corrispondente
        const button = card.querySelector('.btn-read-more');
        button.onclick = function() {
            window.location.href = `schedaCommunity.html?community=${community[i]._id}`;
        };

        // Aggiunta della card alla riga
        row.appendChild(card);
    }

    // Aggiunta della riga con le card delle community all'elemento del DOM specificato
    elementContainer.appendChild(row);
}

