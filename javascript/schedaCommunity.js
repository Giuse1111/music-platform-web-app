// Ottieni l'ID della community dall'URL
var communityID = new URLSearchParams(window.location.search).get('community');

// Inizializza una variabile booleana per indicare se l'utente è il creatore della community
var creator = false;

// Funzione per permettere all'utente di entrare nella community
async function entraCommunity() {
    // Ottieni l'ID dell'utente dalla Session Storage
    let id = sessionStorage.getItem('_id');

    // Crea un oggetto con l'ID dell'utente per passarlo come corpo della richiesta
    let body = { membri: id }; // Passiamo l'id dell'utente dentro l'oggetto enter

    try {
        // Effettua una richiesta PUT per aggiungere l'utente alla community
        const response = await fetch(`http://127.0.0.1:3100/entraCommunity/${communityID}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body)
        });

        // Gestisci la risposta in base allo status code
        switch (response.status) {
            case 200:
                // Se l'utente è stato aggiunto con successo, mostra un messaggio di conferma e ricarica la pagina
                alert("Ora fai parte di questa community!");
                location.reload();
            break;

            case 404:
                // Se la community non è stata trovata, mostra un messaggio di errore e lancia un'eccezione
                alert("Community non trovata");
                throw new Error("Community non trovata");
    
            default:
                // Se si verifica un errore inaspettato, mostra un messaggio di errore e lancia un'eccezione
                alert("Errore durante il recupero delle informazioni sulla community");
                throw new Error("Errore durante il recupero delle informazioni sulla community");
        }

    } catch (error) {
        // Gestisci gli errori qui, mostrando un messaggio in console
        console.error(error.message);
    }
}

// Funzione per ottenere le informazioni sulla community
async function getCommunityData() {
    // Effettua una richiesta GET per ottenere i dati della community
    const response = await fetch(`http://127.0.0.1:3100/community/${communityID}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        }
    });

    // Gestisci la risposta in base allo status code
    switch (response.status) {
        case 200:
            // Se la richiesta ha avuto successo, ottieni i dati della community come JSON
            const communityData = await response.json();

            // Visualizza i dettagli della community utilizzando la funzione visualizzaDettagliCommunity
            visualizzaDettagliCommunity(communityData);
            break;

        case 404:
            // Se la community non è stata trovata, mostra un messaggio di errore e lancia un'eccezione
            alert("Community non trovata");
            throw new Error("Community non trovata");

        default:
            // Se si verifica un errore inaspettato, mostra un messaggio di errore e lancia un'eccezione
            alert("Errore durante il recupero delle informazioni sulla community");
            throw new Error("Errore durante il recupero delle informazioni sulla community");
    }
}


// Funzione per visualizzare i dettagli della community
async function visualizzaDettagliCommunity(communityData) {
    // Popola i campi della community con i dati forniti
    document.getElementById('nome').textContent = communityData.community.titolo;
    document.getElementById('descrizione').textContent = communityData.community.descrizione;

    // Ottieni il riferimento al container dei tag nella pagina HTML
    const tagContainer = document.getElementById('tag');

    // Genera dinamicamente i tag della community
    communityData.community.tag.forEach((tag, index) => {
        // Crea un nuovo elemento <span> per il tag
        const tagElement = document.createElement('span');

        // Aggiungi una classe al tag, se necessario, per applicare stili CSS
        tagElement.className = 'tag';

        // Aggiungi il testo del tag, con un "#" davanti
        tagElement.textContent = '#' + tag;

        // Se non è l'ultimo tag, aggiungi una virgola dopo il testo del tag
        if (index < communityData.community.tag.length - 1) {
            tagElement.textContent += ", ";
        }

        // Aggiungi il tag al container nella pagina HTML
        tagContainer.appendChild(tagElement);
    });

    // Mostra il numero totale di membri nella community
    // Aggiungi uno all'attributo nMembri ricevuto per includere anche il creatore
    let cont = 1 + communityData.nMembri;
    document.getElementById('nMembri').textContent = cont;

    // Ottieni l'username del creatore della community
    const username = await fetch(`http://127.0.0.1:3100/ottieniUsername/${communityData.community.creator}`);
    
    // Estrai l'username dalla risposta JSON
    const response = await username.json();

    // Mostra l'username del creatore nella pagina HTML
    document.getElementById('nomeCreatore').textContent = response.username;
}


// Funzione che verifica se un utente è il creatore della community o è solo un partecipante
async function verificaCreator(){
    // Ottieni i riferimenti agli elementi HTML per i bottoni
    const entraCommunityButton = document.getElementById('entraCommunity');
    const abbandonaCommunityButton = document.getElementById('abbandonaCommunity');
    const aggiungiPlaylistButton = document.getElementById('aggiungiPlaylist');
    const modificaCommunityButton = document.getElementById('modificaCommunity');
    
    // Ottieni l'ID dell'utente dalla sessionStorage
    const userId = sessionStorage.getItem('_id');
    
    try{
        // Controlla se l'ID è presente
        if (!userId) {
            console.error('ID utente non trovato nel session storage.');
            throw new Error('ID utente non trovato nel session storage.');
        }

        // Effettua una richiesta GET al server per verificare se l'utente è il creatore della community
        const response = await fetch(`http://127.0.0.1:3100/community/${userId}/${communityID}/verificaCreator`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        // Gestisci la risposta in base allo status code
        switch (response.status) {
            case 200:
                // Se l'utente è il creatore della community, nascondi i bottoni "Entra" e "Abbandona" e mostra i bottoni per modificare la community e aggiungere una playlist
                entraCommunityButton.style.display = 'none';
                abbandonaCommunityButton.style.display = 'none';
                
                modificaCommunityButton.style.display = 'block';
                aggiungiPlaylistButton.style.display = 'block';

                creator = true;
            break;

            case 201: 
                // Se l'utente non è il creatore, esegui un'altra verifica
                verificaPartecipanti();
            break;

            case 404:
                // Se l'utente o la community non è stata trovata (status 404), mostra un messaggio di errore
                throw new Error("Errore");

            default:
                // Se si verifica un altro tipo di errore, lancia un'eccezione con un messaggio generico
                throw new Error("Errore durante la richiesta: ");
        }
    } catch(error){
        // Gestione degli errori mostrando un alert con il messaggio di errore
        alert(error);
    }
}

// Funzione che verifica se un utente è un partecipante della community
async function verificaPartecipanti(){
    // Ottenere i riferimenti agli elementi HTML per i bottoni
    const entraCommunityButton = document.getElementById('entraCommunity');
    const abbandonaCommunityButton = document.getElementById('abbandonaCommunity');
    const aggiungiPlaylistButton = document.getElementById('aggiungiPlaylist');
    const modificaCommunityButton = document.getElementById('modificaCommunity');
    
    // Ottieniamo l'ID dell'utente dalla Session Storage
    const userId = sessionStorage.getItem('_id');
    
    try{
        // Controlla se l'ID utente è presente nella sessionStorage
        if (!userId) {
            console.error('ID utente non trovato nel session storage.');
            throw new Error('ID utente non trovato nel session storage.');
        }

        // Effettua una richiesta GET al server per verificare se l'utente è un partecipante della community
        const response = await fetch(`http://127.0.0.1:3100/community/appartiene/${communityID}/${userId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        // Gestisci la risposta in base allo status code
        switch (response.status) {
            case 200:
                // Se l'utente è un partecipante della community, nascondi il bottone "Entra" e il bottone "Modifica"
                entraCommunityButton.style.display = 'none';
                modificaCommunityButton.style.display = 'none';

                // Mostra i bottoni per aggiungere una playlist e abbandonare la community
                aggiungiPlaylistButton.style.display = 'block';
                abbandonaCommunityButton.style.display = 'block';
            break;

            case 201: 
                // Se l'utente non è un partecipante della community, mostra il bottone "Entra"
                entraCommunityButton.style.display = 'block';
            break;

            case 404:
                // Se l'utente o la community non è stata trovata (status 404), mostra un messaggio di errore                
                throw new Error("Errore");
                
            default:
                // Se si verifica un altro tipo di errore, lancia un'eccezione con un messaggio generico
                throw new Error("Errore durante la richiesta");
        }
    } catch(error){
        // Gestisci gli errori mostrando un alert con il messaggio di errore
        alert(error);
    }
}


// Funzione che consente all'utente di abbandonare la community
async function abbandonaCommunity() {
    // Ottieniamo l'ID dell'utente dalla Session Storage
    let id = sessionStorage.getItem('_id');

    try {
        // Effettua una richiesta DELETE per rimuovere l'utente dalla community
        const response = await fetch(`http://127.0.0.1:3100/community/${id}/${communityID}/abbandona`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione della risposta in base allo status code
        switch (response.status) {
            case 200:
                // Se l'utente è stato rimosso con successo dalla community, mostra un messaggio di conferma e ricarica la pagina
                alert("Hai abbandonato la community con successo!");
                location.reload();
            break;

            case 404:
                // Se l'utente o la community non è stata trovata (status 404), mostra un messaggio di errore
                const errorMessage = await response.text();
                throw new Error(`Errore durante la rimozione dell'utente dalla community: ${errorMessage}`);
                
            default:
                // Se si verifica un errore inaspettato, mostra un messaggio di errore generico
                alert("Errore durante il recupero delle informazioni sulla community");
                throw new Error("Errore durante il recupero delle informazioni sulla community");
        }
    } catch (error) {
        // Gestisci gli errori mostrando un messaggio in console        
        console.error(error.message);
    }
}

// Funzione utilizzata per caricare le playlist dell'utente nella pagina
async function mostraPlaylist() {
    try {
        // Ottieniamo l'ID dell'utente dalla Session Storage
        const id = sessionStorage.getItem('_id');

        // Crea l'URL per la richiesta GET delle playlist create dall'utente
        const url = new URL(`http://127.0.0.1:3100/playlistprivate/${id}`);

        // Effettua una richiesta GET al server per ottenere le playlist dell'utente
        const response = await fetch(url, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });

        // Gestisci la risposta in base allo status code
        switch (response.status) {
            case 200:
                // Se la richiesta ha avuto successo, ottieni i risultati come JSON
                const searchResult = await response.json();
                var playlistDropdown = document.getElementById("playlistDropdown");
            
                // Rimuovi eventuali elementi precedenti prima di aggiungere quelli nuovi
                playlistDropdown.innerHTML = '';

                // Itera attraverso le playlist restituite e crea gli elementi HTML corrispondenti
                searchResult.forEach(item => {
                    var li = document.createElement("li");
                    var a = document.createElement("a");
                    a.classList.add("dropdown-item");
                    a.href = "#"; // Aggiungi un collegamento reale o gestisci il click tramite JavaScript
                    a.textContent = item.titolo;
                    a.dataset.playlistId = item._id; // Utile per identificare la playlist quando viene cliccata

                    // Gestione del click sull'elemento della playlist
                    a.addEventListener('click', async function() {
                        try {
                            await aggiungiPlaylist(this.dataset.playlistId, communityID);
                        } catch (error) {
                            console.error("Errore nell'aggiunta della playlist:", error);
                            alert("Errore nell'aggiungere la playlist alla community");
                        }
                    });

                    li.appendChild(a);
                    playlistDropdown.appendChild(li);
                });
            break;

            case 500:
                // Se si verifica un errore interno del server (status 500), mostra un messaggio di errore con il messaggio restituito dal server
                alert("Errore interno del server: " + response.message);
            break;

            default:
                // Se si verifica un altro tipo di errore, mostra un messaggio di errore generico
                console.error("Errore inaspettato:", response.status);
            break;
        }
    } catch (error) {
        // Gestione degli errori mostrando un messaggio di errore generico
        alert("Qualcosa è andato storto");
    }
}


// Funzione utilizzata per aggiungere una playlist alla community
async function aggiungiPlaylist(idPlaylist){
    try {
        // Effettua una richiesta PUT per aggiungere la playlist alla community
        const response = await fetch(`http://127.0.0.1:3100/community/aggiungiPlaylist/${idPlaylist}/${communityID}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestisci la risposta in base allo status code
        switch (response.status) {
            case 200:
                // Se la playlist è stata aggiunta con successo, mostra un messaggio di conferma e ricarica la pagina
                alert("La playlist è stata aggiunta con successo alla community")
                location.reload()
            break;

            case 201:
                // Se la playlist è già presente nella community, mostra un messaggio informativo
                alert("La playlist è già presente nella community")
            break;

            case 404:
                // Se l'ID della playlist o della community non è stata trovata (status 404), mostra un messaggio di errore con il messaggio restituito dal server
                const errorMessage = await response.text();
                throw new Error(`Errore: ${errorMessage}`);
                
            default:
                // Se si verifica un errore inaspettato, mostra un messaggio di errore generico
                alert("Errore durante il recupero delle informazioni sulla community");
                throw new Error("Errore durante il recupero delle informazioni sulla community");
        }
    } catch (error) {
        // Gestione degli errori mostrando un messaggio in console
        console.error(error.message);
    }
}

// Funzione che mostra tutte le playlist della community
async function mostraPlaylistCommunity() {
    try {
        // Costruisci l'URL per la richiesta delle playlist della community
        const urlPlaylistCommunity = new URL(`http://127.0.0.1:3100/mostraPlaylistCommunity/${communityID}`);

        // Effettua una richiesta GET al server per ottenere le playlist della community
        const responsePlaylistCommunity = await fetch(urlPlaylistCommunity, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione della risposta delle playlist ottenute (è un array di stringhe dove ogni elemento è un ID di una playlist)
        switch (responsePlaylistCommunity.status) {
            case 200:
                // Se la richiesta ha avuto successo, ottieni le playlist come JSON
                const playlistCommunity = await responsePlaylistCommunity.json();

                let playlists = []; // Crea un array per le playlist

                // Itera attraverso gli ID delle playlist ottenuti
                for (var i = 0; i < playlistCommunity.length; i++) {
                    // Effettua una richiesta GET al server per ottenere le informazioni della playlist corrente
                    var response = await fetch(`http://127.0.0.1:3100/playlist/${playlistCommunity[i]}/info`, {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                        },
                    });

                    // Se la richiesta ha successo (codice 200), aggiungi la playlist all'array
                    if (response.status === 200) {
                        const playlist = await response.json();
                        playlists.push(playlist);
                    }
                }

                // Mostra le playlist ottenute dalla risposta
                mostraPC(playlists);
                break;

            case 401:
                // Se l'utente non è autorizzato (status 401), mostra un messaggio di avviso
                alert("Non autorizzato");
                break;

            default:
                // Se si verifica un altro tipo di errore, lancia un'eccezione con un messaggio generico
                throw new Error("Errore durante la richiesta delle playlist private");
        }
    } catch (error) {
        // Gestione degli errori mostrando un messaggio di errore generico
        alert('Si è verificato un errore durante il recupero delle playlist');
    }
}


// Funzione utilizzata per mostrare le card delle playlist della community
async function mostraPC(playlists) {
    // Ottengo l'ID dell'utente dal Session Storage
    var userId = sessionStorage.getItem('_id');

    const elementContainer = document.getElementById('container-playlist');

    const row = document.createElement('div');
    row.classList.add('row', 'justify-content-center');

    // Popola il container con le playlist ottenute dalla risposta
    for (let i = 0; i < playlists.length; i++) {
        const card = document.createElement('div');
        card.classList.add('col-10','col-sm-6','col-lg-4','col-xl-3','d-flex','justify-content-center');

        let tracce;

        if (playlists[i].canzoni == undefined || playlists[i].canzoni == 0) {
            tracce = "Playlist vuota"
        } else {
            tracce = "Tracce totali: " + playlists[i].canzoni.length
        }

        card.innerHTML = `
            <div class="mb-4">
                <div class="profile-box">
                    <div class="d-flex justify-content-center">
                        <div class="container-img">
                            <img src="https://static.vecteezy.com/ti/foto-gratuito/p1/22005420-colorato-musica-appunti-sfondo-con-foglio-musica-disco-e-triplo-chiave-illustrazione-ai-generativo-gratuito-foto.jpg">
                        </div>
                    </div>
                    
                    <p class="playlistTitle">${playlists[i].titolo}</p>
                    <p class="playlistInfo">
                        <span class="creatorFollowerPl" id="seguiti${i}"> follower </span>  <span class="trackCount"><br> ${tracce}</span> 
                    </p>
                    <div class="tagPlaylistBox">
                    </div>
                </div>
                
                <div class="d-flex justify-content-center">
                    <button class="btnFollow" id="seguirePlaylistBtn${i}" onclick="toggleSeguirePlaylist('${playlists[i].id}', ${i})"><label id="segui${i}"></label></button>
                </div>
                
                <div class="pagePlBox ${userId === playlists[i].creator || creator ? 'with-delete-button' : ''}">
                    <p class="moreInfoPl">Vai alla pagina della playlist</p>
                    <div class="row">
                        <div class="col-12 ${userId === playlists[i].creator || creator ? 'col-md-6' : 'd-flex justify-content-center'}">
                            <a href="${`schedaPlaylist.html?playlist=` + playlists[i].id}" class="arrowMoreInfoPl"><i class="fa-solid fa-circle-info"></i></a>
                        </div>
                        ${userId === playlists[i].creator || creator ? `
                            <div class="col-12 col-md-6">
                                <button class="btn btn-danger" onclick="cancellaPlaylist('${playlists[i].id}')"><i class="fas fa-trash"></i></button>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;

        artists = "";
        tracce = "";

        var tagPlBox = card.querySelectorAll(".tagPlaylistBox");

        // Ciclo for per scorrere gli elementi dell'array tag
        for (let j = 0; j < playlists[i].tag.length; j++) {
            var span = document.createElement('span');
            span.classList.add("tagStyle")
            span.innerHTML = "#" + playlists[i].tag[j]
            tagPlBox[0].appendChild(span)
        }

        row.appendChild(card);
        elementContainer.appendChild(row);

        // Utilizzo di await per garantire che una funzione sia completata prima di passare all'esecuzione della successiva
        await contaFollower(playlists[i].id, i);
        await verificaSegui(playlists[i].id, i);
    }
}


// Funzione utilizzata per eliminare una playlist (solo se l'utente è il creatore della playlist o della community)
function cancellaPlaylist(playlistId) {
    try {
        // Effettua una richiesta DELETE al server per rimuovere la playlist dalla community
        fetch(`http://127.0.0.1:3100/community/rimuoviPlaylist/${playlistId}/${communityID}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            }
        })
            .then(response => {
                switch (response.status) {
                    case 200:
                        // Se la richiesta ha successo (status 200), mostra un messaggio di conferma e ricarica la pagina
                        alert("La playlist è stata rimossa con successo")
                        location.reload();
                    break;

                    case 404:
                        // Se la playlist non è stata trovata (status 404), mostra un alert con il messaggio restituito dal server
                        response.text().then(text => alert(text));
                    break;

                    case 500:
                        // Se si verifica un errore lato server (status 500), mostra un alert generico
                        alert("Errore interno del server. Riprova più tardi.");
                    break;

                    default:
                        // Gestione di altri codici di stato
                        alert("Errore sconosciuto durante la cancellazione della playlist.");
                    break;
                }
            })
            .catch(error => alert("Si è verificato un errore durante la richiesta."));
    } catch (error) {
        // Gestione di eventuali errori generici
        alert('Si è verificato un errore durante la cancellazione della playlist.');
    }
}

// Funzione utilizzata per verificare il numero di follower di una playlist
async function contaFollower(playlistId, index) {  
    var idUtente = sessionStorage.getItem('_id');  
    let seguiti = document.getElementById(`seguiti${index}`);

    // Prendiamo il bottone che eventualmente nasconderemo se si tratta della playlist dell'utente loggato
    var bottone = document.getElementById(`seguirePlaylistBtn${index}`);
    
    try {
        // Effettua una richiesta GET al server per ottenere il numero di follower della playlist
        const response = await fetch(`http://127.0.0.1:3100/playlist/${idUtente}/${playlistId}/Nseguiti`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Estrai il corpo della risposta JSON
        const responseBody = await response.json();

        // Accedi al campo 'data'
        const numeroFollower = responseBody.data;
        

        switch(response.status) {
            case 200: 
                // Aggiorna il numero di follower nella pagina
                seguiti.innerHTML = numeroFollower + " follower";
            break;

            case 202:
                // Nascondi il bottone se l'utente segue già la playlist
                bottone.style.visibility = 'hidden';
                seguiti.innerHTML = numeroFollower + " follower";
            break;

            case 400:
                throw new Error("Errore 400");

            case 404:
                throw new Error("Errore 404");

            case 500: 
                throw new Error("Errore 500");
        }
    } catch (error) {
        // Gestione degli errori
        console.error(error.message);
    }
}


// Funzione utilizzata per verificare se l'utente segue già una playlist
async function verificaSegui(playlistId, index){
    var idUtente = sessionStorage.getItem('_id');
    
    // Prendiamo il bottone
    let segui = document.getElementById(`segui${index}`);

    try {
        // Effettua una richiesta GET al server per verificare se l'utente segue già la playlist
        const response = await fetch(`http://127.0.0.1:3100/playlist/${playlistId}/${idUtente}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });
        switch(response.status) {
            case 200: 
                // Se l'utente segue già la playlist, mostra il testo "Segui già"
                segui.innerHTML = "&nbsp; Segui già";
            return true;
            
            case 201: 
                // Se l'utente non segue la playlist, mostra il testo "Segui"
                segui.innerHTML = "&nbsp; Segui";
            return false;

            case 404:
                throw new Error("Errore 404: ");

            case 500: 
                throw new Error("Errore 500: ");
        }
    } catch (error) {
        // Gestione degli errori
        console.error(error.message);
    }
}


// Funzione utilizzata per gestire il click sul bottone per iniziare a seguire o smettere di seguire una playlist
async function toggleSeguirePlaylist(playlistId, index) {
    try {
        // Esegui l'azione di "like" sulla playlist
        await likePlaylist(playlistId)

        // Verifica e aggiorna l'aspetto del bottone di "Segui"
        verificaSegui(playlistId, index)

       // Aggiorna il contatore dei follower della playlist
        contaFollower(playlistId, index);

    } catch (error) {
        // Gestione degli errori, mostrando un messaggio di errore nella console
        console.error(error);
    }
}


// Funzione utilizzata per iniziare a seguire o smettere di seguire una playlist
async function likePlaylist(playlistID) {
    var id = sessionStorage.getItem('_id');
    var body = { like: id }; // Passiamo l'id dell'utente dentro l'oggetto "like"

    try {
        // Effettua una richiesta PUT al server per iniziare a "Seguire" o smettere di "Seguire" una playlist
        const response = await fetch(`http://127.0.0.1:3100/like/${playlistID}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body)
        });

        // Verifica il codice di stato della risposta
        if (response.status === 200) {
            // Se restituisce 200, l'utente ha iniziato a seguire la playlist 
            return true;     
        } else if (response.status === 201) {
            // Se restituisce 201, l'utente ha smesso di seguire la playlist 
            return false;
        } else if (response.status === 400) {
            throw new Error("Errore 400: ");
        } else if (response.status === 500) {
            throw new Error("Errore 500: ");
        }

    } catch (error) {
        // Gestione degli errori
        console.error(error.message);
    }
}