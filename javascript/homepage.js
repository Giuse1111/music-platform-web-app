// Questa funzione verifica se un utente segue già una determinata playlist
async function verificaSegui(playlistId, index){
    // Recupera l'ID dell'utente dalla sessione
    var idUtente = sessionStorage.getItem('_id');
    
    // Recupera l'icona e il testo relativo al "Segui" dalla pagina HTML utilizzando gli indici specificati
    let segui = document.getElementById(`segui${index}`);

    try {
        // Effettua una richiesta GET al server per verificare se l'utente segue già la playlist specificata
        const response = await fetch(`http://127.0.0.1:3100/playlist/${playlistId}/${idUtente}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione della risposta in base allo status della richiesta
        switch(response.status) {
            // Se lo status è 200, vuol dire che l'utente segue già la playlist
            case 200: 
                // Modifica il testo del bottone "Segui" per indicare che l'utente segue già la playlist
                segui.innerHTML = "&nbsp; Segui già";
            return true; // Restituisce true per indicare che l'utente segue già la playlist
            
            // Se lo status è 201, vuol dire che l'utente non segue ancora la playlist
            case 201: 
                // Modifica il testo del bottone "Segui" per indicare che l'utente non sta seguendo la playlist e che può iniziare a seguirla
                segui.innerHTML = "&nbsp; Segui";
            return false; // Restituisce false per indicare che l'utente non segue ancora la playlist

            // Se lo status è 404, la playlist o l'utente non sono stati trovati
            case 404:
                throw new Error("Errore 404: ");

            // Se lo status è 500, si è verificato un errore interno del server
            case 500: 
                throw new Error("Errore 500: ");
        }
    } catch (error) {
        // Gestione degli errori
        console.error(error.message);
    }
}


// Questa funzione verifica quanti utenti seguono una determinata playlist
async function contaFollower(playlistId, index) {  
    // Recupera l'ID dell'utente dalla sessione
    var idUtente = sessionStorage.getItem('_id');  

    // Recupera l'elemento HTML dove verrà mostrato il numero di follower
    let seguiti = document.getElementById(`seguiti${index}`);

    // Recupera il bottone che verrà eventualmente nascosto se si tratta della playlist dell'utente loggato in quel momento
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

        // Accedi al campo 'data' che contiene il numero di follower
        const numeroFollower = responseBody.data;
        
        // Gestione della risposta in base allo status della richiesta
        switch(response.status) {
            // Se lo status è 200, la richiesta è andata a buon fine
            case 200: 
                // Mostra il numero di follower nell'elemento HTML
                seguiti.innerHTML = numeroFollower + " follower";
            break;

            // Se lo status è 202, la richiesta è andata a buon fine ma la playlist è stata creata dall'utente loggato
            case 202:
                // Nasconde il bottone per seguire la playlist
                bottone.style.visibility = 'hidden';

                // Mostra il numero di follower nell'elemento HTML
                seguiti.innerHTML = numeroFollower + " follower";
            break;

            // Se lo status è 400, si è verificato un errore a livello di richiesta
            case 400:
                throw new Error("Errore 400");

            // Se lo status è 404, la playlist non è stata trovata
            case 404:
                throw new Error("Errore 404");

            // Se lo status è 500, si è verificato un errore interno del server
            case 500: 
                throw new Error("Errore 500");
        }
    } catch (error) {
        // Gestione degli errori: stampa l'errore nella console
        console.error(error.message);
    }
}

// Questa funzione permette di ottenere e visualizzare le playlist pubbliche in homepage
async function playlistPubblicheHome() {
    try {
        // Effettua una richiesta GET al server per ottenere le playlist pubbliche
        const response = await fetch(`http://127.0.0.1:3100/playlist/public`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        // Controlla se la richiesta ha avuto successo
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Estrae i dati delle playlist dalla risposta JSON
        const playlist = await response.json();

        // Recupera il container delle playlist dall'HTML
        const elementContainer = document.getElementById('container-playlist');

        // Crea una nuova riga per ogni gruppo di playlist
        const row = document.createElement('div');
        row.classList.add('row', 'justify-content-center', 'container-playlist');

        // Itera attraverso ogni playlist ottenuta
        for (let i = 0; i < playlist.length; i++) {
            const card = document.createElement('div');
            card.classList.add('col-10','col-sm-6','col-lg-4','col-xl-3','d-flex','justify-content-center');
            
            // Controlla se la playlist ha delle tracce o è vuota
            let tracce;

            if (playlist[i].canzoni == undefined || playlist[i].canzoni == 0) {
                tracce = "Playlist vuota"
            } else {
                tracce = "Tracce totali: " + playlist[i].canzoni.length
            }

            // Popola la card con le informazioni della playlist
            card.innerHTML = `
                <div>
                    <div class="profile-box">
                    <div class="d-flex justify-content-center">
                        <div class="container-img">
                            <img src="https://static.vecteezy.com/ti/foto-gratuito/p1/22005420-colorato-musica-appunti-sfondo-con-foglio-musica-disco-e-triplo-chiave-illustrazione-ai-generativo-gratuito-foto.jpg">
                        </div>
                    </div>
                    
                    
                    <p class="playlistTitle">${playlist[i].titolo}</p>
                    <p class="playlistInfo">
                        <span class="creatorFollowerPl" id="seguiti${i}">5 follower </span>  <span class="trackCount"><br> ${tracce}</span> 
                    </p>
                    <div class="tagPlaylistBox">
                    </div>
                    
                    </div>
                    <div class="d-flex justify-content-center" style=" max-width: 330px !important;">
                        <button class="btnFollow" id="seguirePlaylistBtn${i}" onclick="toggleSeguirePlaylist('${playlist[i]._id}', ${i})"><label id="segui${i}"></label></button>
                    </div>
                    
                    <div class="pagePlBox">
                        <p class="moreInfoPl">Vai alla pagina della playlist</p>
                        <a href="${`schedaPlaylist.html?playlist=` + playlist[i]._id}" class="arrowMoreInfoPl"><i class="fa-solid fa-circle-info"></i></a>
                    </div>
                </div>
            `;

            artists = "";
            tracce = "";

            // Aggiunge i tag della playlist alla card
            var tagPlBox = card.querySelectorAll(".tagPlaylistBox");

            // Ciclo for per scorrere gli elementi dell'array tag
            for (let j = 0; j < playlist[i].tag.length; j++) {
                var span = document.createElement('span');
                span.classList.add("tagStyle")
                span.innerHTML = "#" + playlist[i].tag[j]
                tagPlBox[0].appendChild(span)
            }

            row.appendChild(card); // Aggiunge la card alla riga
            elementContainer.appendChild(row); // Aggiunge la riga al container delle playlist

            // Utilizziamo await per garantire che le funzioni vengano eseguite completamente prima di passare all'esecuzione della successiva
            contaFollower(playlist[i]._id, i); // Conta i follower della playlist
            verificaSegui(playlist[i]._id, i); // Verifica se l'utente segue la playlist
        }

    } catch (error) {
        // Gestione degli errori: stampa l'errore nella console
        console.error('Errore durante la fetch delle playlist pubbliche:', error);
    }
}

async function toggleSeguirePlaylist(playlistId, index) {
    try {
        // Attendiamo il completamento della funzione likePlaylist prima di eseguire le altre funzioni
        await likePlaylist(playlistId)

        // Controlla se l'utente segue la playlist e modifica il testo del bottone passando da "Segui" a "Segui già" e viceversa
        verificaSegui(playlistId, index)

        // Aggiorna il contatore dei follower della playlist
        contaFollower(playlistId, index);

    } catch (error) {
        // Gestisce eventuali errori stampando un messaggio nella console
        console.error(error);
    }
}


// Funzione che ci ritorna true se un determinato utente inizia a seguire una determinata playlist, altrimenti ritorna false
// Questa funzione viene utilizzata per aggiornare lo stato del bottone "Segui" in homepage
async function likePlaylist(playlistID) {
    // Recupera l'ID dell'utente dalla sessione
    var id = sessionStorage.getItem('_id');

    // Crea un oggetto con l'ID dell'utente per passarlo come corpo della richiesta (dentro l'oggetto like)
    var body = { like: id };   

    try {
        // Effettua una richiesta HTTP PUT per aggiornare lo stato del bottone della playlist
        const response = await fetch(`http://127.0.0.1:3100/like/${playlistID}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body)
        });

        // Verifica lo status della risposta
        if (response.status === 200) {
            // Se la risposta è 200, significa che l'utente ha iniziato a seguire la playlist
            return true;
        } else if (response.status === 201) {
            // Se la risposta è 201, significa che l'utente ha smesso di seguire la playlist
            return false;
        } else if (response.status === 400) {
            // Se la risposta è 400, significa che c'è stato un errore nella richiesta (lato client)
            throw new Error("Errore 400: ");
        } else if (response.status === 500) {
            // Se la risposta è 500, significa che c'è stato un errore nella richiesta (lato server)
            throw new Error("Errore 500: ");
        }

    } catch (error) {
        // Gestione degli errori, stampa l'errore nella console
        console.error(error.message);
    }
}


// Questa funzione recupera i dati dell'utente attualmente loggato.
// I dati verranno quindi passati alla funzione componiSuggeriti per creare le card dei brani suggeriti.
function suggeriti(){
    // Recupera l'ID dell'utente dalla sessione
    var id = sessionStorage.getItem('_id');
    
    try {
        // Effettua una richiesta GET per ottenere i dati dell'utente dal backend
        fetch(`http://127.0.0.1:3100/users/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        }
        })
        .then(response => {
            // Gestiamo la risposta in base allo stato della richiesta
            switch (response.status) {
                case 200:
                    // Se lo stato è 200, converte la risposta in formato JSON e passa alla prossima then
                    return response.json()

                case 400:
                    // Se lo stato è 400, si è verificato un errore lato client
                    console.error('Errore nella richiesta:', data.message);
                break;

                case 404:
                    // Se lo stato è 404, l'utente non è stato trovato
                    console.error('Utente non trovato');
                break;
                
                default:
                    // Se lo stato è diverso da 200, 400 o 404, si è verificato un errore sconosciuto e lo stampa nella console
                    console.error('Errore sconosciuto:', data.message);
            }
            
        })
        .then(response => {
            // Passa i dati dell'utente alla funzione componiSuggeriti per comporre le card dei brani suggeriti
            componiSuggeriti(response) 
        });    
    } catch (error) {
        // Gestione degli errori che si verificano durante il processo
        console.error("Stato dell'errore:", error.status);
        if (error.status === 500) {
            // Se lo stato è 500, si è verificato un errore generico e lo stampa nella console
            console.error("Errore generico:", error.message);
        } else {
            // Se lo stato è diverso da 500, si è verificato un errore sconosciuto e lo stampa nella console
            console.error("Errore sconosciuto:", error.message);
        }
    }
}


// Funzione che crea le card dei brani suggeriti in base ai generi e agli artisti preferiti dall'utente
function componiSuggeriti(query) {
    // Variabili utilizzate per memorizzare i parametri delle richieste
    var artisti;
    var generi;
    var url;
    var token = localStorage.getItem('TOKENSP'); // Token per effettuare la fetch a Spotify

    // Array utilizzato per creare l'url nel caso in cui l'utente abbia più di tre generi preferiti e più di due artisti preferiti
    // in questo modo non verranno generati sempre gli stessi brani
    var numeriCasuali; 

    // Array di artisti preferiti dell'utente
    var artists = query[0].artisti; 

    // Array di generi musicali preferiti dell'utente
    var genres = query[0].preferenze_musicali;

    // Inseriamo in nGeneri il numero di generi preferiti dell'utente
    var nGeneri = genres.length

   // Costruzione della stringa dei generi per l'URL
   // La quantità massima di generi che accetta spotify nell'url della fetch è 3
    switch (nGeneri) {
        case 0:
            // Non ci sono generi preferiti
        break;

        case 1:
            // Se nGeneri è 1, assegna a generi il primo elemento dell'array genres.
            generi = genres[0];
        break;

        case 2:
            // Se nGeneri è 2, assegna a generi la concatenazione del primo e del secondo elemento dell'array genres, separati da "%2C" (virgola codificata per URL)
            generi = genres[0] + "%2C" + genres[1];
        break;

        case 3:
            // Se nGeneri è 3, assegna a generi la concatenazione dei primi tre elementi dell'array genres, separati da "%2C" (virgola codificata per URL)
            generi = genres[0] + "%2C" + genres[1] + "%2C" + genres[2];
        break;

        default:
            // Genera tre numeri casuali compresi tra 0 e (nGeneri - 1)
            numeriCasuali = [];

            while (numeriCasuali.length < 3) {
                var numeroCasuale = Math.floor(Math.random() * nGeneri);

                // Se il numero generato dovesse essere diverso da quelli precedentemente generati
                if (!numeriCasuali.includes(numeroCasuale)) {
                    numeriCasuali.push(numeroCasuale);
                }
            }

            // Costruiamo la stringa che verrà inserita nell'url insereno tre generi casuali tra quelli preferiti dall'utente
            generi = genres[numeriCasuali[0]] + "%2C" + genres[numeriCasuali[1]] + "%2C" + genres[numeriCasuali[2]];
        break;
    }

    // Inseriamo in nArtisti il numero di generi preferiti dell'utente
    var nArtisti = artists.length

    // Costruzione della stringa degli artisti per l'URL
    // La quantità massima di artisti che accetta spotify nell'url della fetch è 2
    switch (nArtisti) {
        case 0:
            break;

        case 1:
            artisti = artists[0]
        break;

        case 2:
            artisti = artists[0] + "%2C" + artists[1]
        break;

        default:
            // Generare due numeri casuali
            numeriCasuali = [];

            while (numeriCasuali.length < 2) {
                var numeroCasuale = Math.floor(Math.random() * nArtisti);

                if (!numeriCasuali.includes(numeroCasuale)) {
                    numeriCasuali.push(numeroCasuale);
                }
            }

        artisti = artists[numeriCasuali[0]] + "%2C" + artists[numeriCasuali[1]];
        break;
    }

    // Costruzione dell'URL per la richiesta dei brani suggeriti
    if (nGeneri != 0 || nArtisti != 0) {
        if (nGeneri != 0 && nArtisti != 0) {
            url = `https://api.spotify.com/v1/recommendations?seed_artists=${artisti}&seed_genres=${generi}`
        } else if (nGeneri == 0) {
            url = `https://api.spotify.com/v1/recommendations?seed_artists=${artisti}`
        } else if (nArtisti == 0) {
            url = `https://api.spotify.com/v1/recommendations?seed_genres=${generi}`
        }
        
        // Effettuiamo una richiesta GET all 'API di Spotify per ottenere i brani suggeriti in base ai generi e agli artisti preferiti dall'utente
        fetch(url, {
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token
            }
        })
            .then(response => {
                switch (response.status) {
                    case 200:
                        // Elabora la risposta JSON per creare le card dei brani suggeriti
                        response.json().then(response => {
                    
                            const cardContainer = document.getElementById('container-canzoni');
                            cardContainer.innerHTML = ''; // Svuota il contenitore delle card

                            const row = document.createElement('div');
                            row.classList.add('row', 'row-cols-2', 'row-cols-sm-3', 'row-cols-md-4', 'row-cols-lg-5', 'g-3', 'justify-content-center', 'container-canzoni-style');
                            
                            // Ciclo per creare le card dei brani suggeriti
                            for (var i = 0; i < 5; i++) { // Con questo ciclo possiamo modificare il numero di card da mostrare
                                var artista = "";
                            
                                // Costruisce la stringa degli artisti per la card
                                for (var j = 0; j < response.tracks[i].artists.length; j++) {
                                    artista = artista + response.tracks[i].artists[j].name + ", ";
                                }
                            
                                artista = artista.slice(0, -2); // Rimuove la virgola finale
                            
                                // Creazione della card
                                const card = document.createElement('div');
                                card.classList.add('col');
                                card.innerHTML = `
                                    <a href="${"infoSong.html?id_canzone=" + response.tracks[i].id}" class="text-decoration-none">
                                        <div class="card border-0 min-width max-width mx-auto h-100" style="width: 100%;"> 
                                            <div class="ratio ratio-1x1">
                                                <img src="${response.tracks[i].album.images[0].url}" class="card-img-top" alt="Nome Artista" style="object-fit:cover">
                                            </div>
                                            <div class="card-body p-4 d-flex flex-column justify-content-between">
                                                <h5 class="card-title mb-0 text-truncate" >${response.tracks[i].name}</h5>
                                                <p class="card-text text-truncate">${artista}</p>
                                            </div>
                                        </div>
                                    </a> 
                                `;
                            
                                // La classe mx-auto ci permette di centrare orizzontalmente le card quando si visualizza il sito da telefono

                                row.appendChild(card);
                            }

                            cardContainer.appendChild(row);
                        });
                    break;

                    case 401:                
                        localStorage.setItem("funzioneEseguita", "false"); // Imposta la conferma del token su falso per generare un nuovo token dopo il riavvio della pagina
                        location.reload();  // Riavvio della pagina per generare un nuovo token
                        throw new Error("Token scaduto");
        
                    case 403:
                        throw new Error("Bad OAuth request");
        
                    case 429:
                        throw new Error("Limite di richieste raggiunto");
        
                    default:
                        throw new Error(`Errore nella richiesta: ${response.status} ${response.statusText}`);
                }
            })
            .catch(error => { 
                // Gestione degli errori durante la richiesta o l'elaborazione della risposta
                console.error("Stato dell'errore:", error.status);
                if (error.status === 500) {
                    // Se l'errore è di tipo 500, ricarica la pagina dopo 2 secondi
                    console.error("Errore generico:", error.message);
                    setTimeout(function () {location.reload();}, 2000);
                } else {
                    console.error("Errore sconosciuto:", error.message);
                }
            })
    } else {
        // Se non ci sono generi o artisti preferiti, mostra un messaggio di avviso
        var alertElement = document.createElement("div");
        alertElement.classList.add("alert", "alert-info", "fade", "show", "custom-alert");
        
        // Contenuto dell'alert
        alertElement.innerHTML = `
            <strong>Per visualizzare i brani suggeriti devi avere almeno un artista o un genere preferito!</strong>
            <p style="font-size: smaller;">Assicurati di aggiungere le tue preferenze dalla sezione 'preferiti' nel menù.</p>
        `;
            
        // Aggiungi l'alert al contenitore
        document.querySelector(".alert-container").appendChild(alertElement);
        
        // Attiva il meccanismo di dissolvenza di Bootstrap
        jQuery(".alert").alert();

        // Nascondiamo il bottone "Genera Suggeriti" se non ci sono generi o artisti preferiti
        document.getElementById('genera-suggeriti').style.display = 'none';
    }
}

// Funzione che permette di recuperare tutte le informazioni delle community
async function recuperaCommunity() {
    try {
        // Effettua una richiesta GET al server per ottenere l'elenco delle community
        const response = await fetch(`http://127.0.0.1:3100/community/home`, { 
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione della risposta in base allo stato della richiesta
        switch (response.status) {
            case 200:
                // Se lo stato è 200, converte la risposta in formato JSON
                const community = await response.json();

                // Passa l'elenco delle community alla funzione mostraCommunity per la visualizzazione
                mostraCommunity(community);
                break;

            case 401:
                // Se lo stato è 401, mostra un messaggio di non autorizzazione
                alert("Non autorizzato");
                break;

            default:
                // Se lo stato è diverso da 200 o 401, genera un errore generico
                throw new Error("Errore durante la richiesta delle community");
        }
    } catch (error) {
        // Gestione degli errori generici che si verificano durante l'esecuzione della funzione
        alert('Si è verificato un errore durante il recupero delle community');
    }
}


// Funzione che mostra le community
function mostraCommunity(community) {
    // Recupera il container delle community dall'HTML
    const elementContainer = document.getElementById("container-community");

    // Crea una nuova riga per mostrare le community
    const row = document.createElement('div');
    row.classList.add('row', 'justify-content-center', 'container-community-style');
    
    // Ciclo per creare una card per ogni community nell'array 'community'
    for (let i = 0; i < community.length; i++) {
        // Crea un nuovo elemento div per rappresentare una singola card di community
        const card = document.createElement('div');
        card.classList.add('col-lg-3', 'col-md-4', 'col-sm-6', 'col-9');
        
        // Inserisce all'interno dell'HTML la card con i dettagli della community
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
        
        // Aggiunge un evento di click al bottone per reindirizzare l'utente alla pagina della community
        const button = card.querySelector('.btn-read-more');
        button.onclick = function() {
            window.location.href = `schedaCommunity.html?community=${community[i]._id}`;
        };

        // Aggiunge la card alla riga delle community
        row.appendChild(card);
    }

    // Aggiunge la riga delle community al contenitore principale nell'HTML
    elementContainer.appendChild(row);
}
