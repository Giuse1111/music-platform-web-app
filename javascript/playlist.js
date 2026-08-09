// Funzione asincrona per ottenere la playlist dei brani preferiti dell'utente
async function getPlaylistPreferiti() {
    try {
        // Recupera l'ID dell'utente dal Session Storage
        const id = sessionStorage.getItem('_id');

        // Controlla se l'ID è presente
        if (!id) {
            console.error('ID utente non trovato nel session storage.');
            throw new Error('ID utente non trovato nel session storage.');
        }

        // Costruisci l'URL per la richiesta
        const url = new URL(`http://127.0.0.1:3100/playlistPreferiti/${id}`);

        // Effettua la richiesta GET al server per la playlist "preferiti"
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Gestione della risposta
        switch (response.status) {
            case 200:
                // Se la richiesta ha successo, ottieni i dati della playlist preferiti dalla risposta
                const preferitiData = await response.json();

                // Verifica se preferitiData è definito e contiene la proprietà preferiti
                if (preferitiData && preferitiData.preferiti && Array.isArray(preferitiData.preferiti)) {
                    // Crea un array per contenere le informazioni delle canzoni preferite
                    const canzoniArray = [];

                    // Utilizza un ciclo for per estrarre gli _id delle canzoni preferite
                    for (let i = 0; i < preferitiData.preferiti.length; i++) {
                        const canzone = preferitiData.preferiti[i];
                        canzoniArray.push(canzone);
                    }

                    // Crea un nuovo oggetto playlistPreferiti con le informazioni ottenute
                    const nuovaPlaylistPreferiti = {
                        creator: id,
                        descrizione: 'Questa playlist contiene i tuoi brani preferiti',
                        pubblica: false,
                        tag: [""],
                        titolo: 'Brani preferiti',
                        _id: '',
                        canzoni: canzoniArray,
                    };

                    // Ritorna il nuovo oggetto playlistPreferiti
                    return nuovaPlaylistPreferiti;
                } else {
                    // Se la risposta non contiene la proprietà preferiti, mostra un messaggio di errore
                    console.error("La risposta del server non contiene la proprietà 'preferiti'.", preferitiData);
                    throw new Error('Errore durante la richiesta');
                }

            case 404:
                // Se la playlist "preferiti" non è trovata, restituisci un array vuoto
                return { preferiti: [] };

            case 401:
                // Se la richiesta non è autorizzata, mostra un messaggio di avviso
                alert('Non autorizzato');
                throw new Error('Non autorizzato');

            case 500:
                // Se si verifica un errore interno del server, mostra un messaggio di errore
                alert('Errore interno del server. Riprova più tardi.');
                throw new Error('Errore interno del server');

            default:
                // Se si verifica un errore durante la richiesta, mostra un messaggio di errore generico
                throw new Error('Errore durante la richiesta');
        }
    } catch (error) {
        // Se si verifica un errore durante l'esecuzione della funzione, gestisci l'errore
        console.error('Si è verificato un errore:', error.message);
        throw error;
    }
}


// Funzione che mostra tutte le playlist dell'utente e quelle che segue 
async function mostraPlaylistPrivate() {
    // Recupera l'ID dell'utente dal session storage
    var id = sessionStorage.getItem('_id');

    try {
        // Ottieni le informazioni sulla playlist "preferiti"
        const playlistPreferiti = await getPlaylistPreferiti(id);

        // Costruisci l'URL per la richiesta delle playlist private
        const urlPlaylistPrivate = new URL(`http://127.0.0.1:3100/playlist/${id}`);

        // Effettua la richiesta GET al server per le playlist private
        const responsePlaylistPrivate = await fetch(urlPlaylistPrivate, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione della risposta delle playlist private
        switch (responsePlaylistPrivate.status) {
            case 200:
                // Se la richiesta ha successo, ottieni le playlist private dalla risposta
                const playlistPrivate = await responsePlaylistPrivate.json();

                // Unisci la playlist "preferiti" all'inizio dell'array delle playlist private
                playlistPrivate.unshift(playlistPreferiti);

                // Mostra le playlist ottenute dalla risposta
                mostraPlaylist(playlistPrivate);
                break;

            case 401:
                // Se la richiesta non è autorizzata, mostra un messaggio di avviso
                alert("Non autorizzato");
                break;

            default:
                // Se si verifica un errore durante la richiesta, mostra un messaggio di errore
                throw new Error("Errore durante la richiesta delle playlist private");
        }
    } catch (error) {
        // Gestione degli errori generici
        alert('Si è verificato un errore durante il recupero delle playlist');
    }
}

// Funzione che mostra le playlist
async function mostraPlaylist(playlist) {
    // Ottieniamo l'elemento contenitore delle playlist dal DOM
    const elementContainer = document.getElementById('container-playlist');

    // Creiamo un nuovo elemento di riga per contenere le card delle playlist
    const row = document.createElement('div');
    row.classList.add('row', 'justify-content-center');

    // Ciclo attraverso tutte le playlist ottenute
    for (let i = 0; i < playlist.length; i++) {
        // Crea un nuovo elemento card per la playlist
        const card = document.createElement('div');
        card.classList.add('col-10','col-sm-6','col-lg-4','col-xl-3','d-flex','justify-content-center');
        
        // Inizializza la variabile tracce
        let tracce;

        // Verifica se la playlist ha canzoni
        if (playlist[i].canzoni == undefined || playlist[i].canzoni == 0) {
            tracce = "Playlist vuota"
        } else {
            tracce = "Tracce totali: " + playlist[i].canzoni.length
        }

        // Se la playlist è quella dei preferiti 
        if(i == 0){
            // Costruiamo la card per la playlist dei preferiti
            card.innerHTML = `
            <div class="mb-3">

                <div class="profile-box">
                <div class="d-flex justify-content-center">
                    <div class="container-img">
                        <img src="https://www.creativefabrica.com/wp-content/uploads/2020/01/25/Heart-icon-Graphics-1-11-580x386.jpg">
                    </div>
                </div>
                
                
                <p class="playlistTitle">${playlist[i].titolo}</p>
                <p class="playlistInfo">
                <span class="creatorFollowerPl">Questa playlist è solo tua</span> <span class="trackCount"><br> ${tracce}</span> 
                </p>
                <div class="tagPlaylistBox">
                </div>
                </div>
                <div class="d-flex justify-content-center" style=" max-width: 330px !important;">
                        <button class="btnFollow" style="visibility:hidden;">preferiti</button>
                    </div>
                <div class="pagePlBox" >
                    <p class="moreInfoPl">Vai alla pagina della playlist</p>
                    <a href="${`schedaPlaylist.html?playlist=` + playlist[i]._id}" class="arrowMoreInfoPl"><i class="fa-solid fa-circle-info"></i></a>
                </div>

            </div>
            `;

            artists = "";
            tracce = "";

            // Aggiunge il tag "#Preferiti" alla card dei preferiti
            var tagPlBox = card.querySelectorAll(".tagPlaylistBox");
            var span = document.createElement('span');
            span.classList.add("tagStyle")
            span.innerHTML = "#Preferiti"
            tagPlBox[0].appendChild(span)

            // Aggiunge la card dei preferiti al contenitore
            row.appendChild(card);
            elementContainer.appendChild(row);
        } else {
            // Costruiamo la card per le altre playlist
            card.innerHTML = `
            <div class="mb-3">
                <div class="profile-box">
                <div class="d-flex justify-content-center">
                    <div class="container-img">
                        <img src="https://static.vecteezy.com/ti/foto-gratuito/p1/22005420-colorato-musica-appunti-sfondo-con-foglio-musica-disco-e-triplo-chiave-illustrazione-ai-generativo-gratuito-foto.jpg">
                    </div>
                </div>
                
                
                <p class="playlistTitle">${playlist[i].titolo}</p>
                <p class="playlistInfo">
                    <span class="creatorFollowerPl" id="seguiti${i}"> follower </span>  <span class="trackCount"><br> ${tracce}</span> 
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

            // Aggiunge i tag alla card delle altre playlist
            var tagPlBox = card.querySelectorAll(".tagPlaylistBox");

            // Ciclo for per scorrere gli elementi dell'array tag
            for (let j = 0; j < playlist[i].tag.length; j++) {
                var span = document.createElement('span');
                span.classList.add("tagStyle")
                span.innerHTML = "#" + playlist[i].tag[j]
                tagPlBox[0].appendChild(span)
            }

            // Aggiunge la card delle altre playlist al contenitore
            row.appendChild(card);
            elementContainer.appendChild(row);

            // Utilizziamo await per garantire che una funzione sia completata del tutto prima di passare all'esecuzione della successiva
            contaFollower(playlist[i]._id, i);
            verificaSegui(playlist[i]._id, i);
        }
    }
}


// Funzione per gestire il toggle per seguire una playlist
async function toggleSeguirePlaylist(playlistId, index) {
    try {
        // Effettua una richiesta per seguire o smettere di seguire la playlist
        await likePlaylist(playlistId)

        // Modifica l'aspetto del pulsante per seguire una playlist in base all'esito dell'operazione
        verificaSegui(playlistId, index)

        // Aggiorna il contatore dei follower della playlist
        contaFollower(playlistId, index);

    } catch (error) {
        // Gestisce gli errori se necessario
        console.error(error);
    }
}


// Funzione per seguire o smettere di seguire una playlist
async function likePlaylist(playlistID) {
    // Ottieni l'ID dell'utente dal Session Storage
    var id = sessionStorage.getItem('_id');

    // Creazione del corpo della richiesta contenente l'ID dell'utente
    var body = { like: id };

    try {
        // Effettua una richiesta PUT al server per seguire o smettere di seguire la playlist specificata
        const response = await fetch(`http://127.0.0.1:3100/like/${playlistID}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body)
        });

        // Gestione della risposta in base allo status della richiesta
        if (response.status === 200) {
            // Se la richiesta ha successo, l'utente ha seguito la playlist
            return true;
        } else if (response.status === 201) {
            // Se il codice è 201, l'utente ha smesso di seguire la playlist
            location.reload(); // Aggiorna la pagina per nascondere la playlist non seguita più
            return false;
        } else if (response.status === 400) {
            throw new Error("Errore 400: "); // Gestione errore 400
        } else if (response.status === 500) {
            throw new Error("Errore 500: "); // Gestione errore 500
        }

    } catch (error) {
        // Questo blocco verrà eseguito in caso di errori o status diversi da 200 (400 o 500)
        console.error(error.message);
    }
}


// Funzione per verificare se l'utente sta seguendo una playlist
async function verificaSegui(playlistId, index){
    // Ottieniamo l'ID dell'utente dal Sessione Storage
    var idUtente = sessionStorage.getItem('_id');
    
    // Prendiamo l'elemento per mostrare lo stato del follow
    let segui = document.getElementById(`segui${index}`);

    try {
        // Effettua una richiesta GET al server per verificare lo stato del follow della playlist da parte dell'utente
        const response = await fetch(`http://127.0.0.1:3100/playlist/${playlistId}/${idUtente}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Gestione della risposta in base allo status della richiesta
        switch(response.status) {
            case 200: 
                // Se l'utente sta già seguendo la playlist, aggiorna il testo
                segui.innerHTML = "&nbsp; Segui già";
            return true;
            
            case 201: 
                // Se l'utente non sta seguendo la playlist, aggiorna il testo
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

// Funzione per contare i follower di una playlist 
async function contaFollower(playlistId, index) {  
    // Ottieniamo l'ID dell'utente dal Sessione Storage
    var idUtente = sessionStorage.getItem('_id');  

    // Prendiamo l'elemento HTML dove verrà mostrato il numero di follower della playlist
    let seguiti = document.getElementById(`seguiti${index}`);
    
    // Prendiamo il bottone che eventualmente nasconderemo se si tratta della playlist dell'utente loggato
    var bottone = document.getElementById(`seguirePlaylistBtn${index}`);
    
    try {
        // Effettua una richiesta GET al server per contare i follower della playlist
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
            case 200: 
                // Se la richiesta ha successo, mostra il numero di follower della playlist
                seguiti.innerHTML = numeroFollower + " follower";
            break;

            case 202:
                // Se l'utente sta visualizzando la propria playlist, nascondi il bottone di follow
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


function mostraAlertImportazione() {
    // Creazione dell'elemento alert con Bootstrap
    var alertElement = document.createElement("div");
    alertElement.classList.add("alert", "alert-info", "fade", "show", "custom-alert"); // Aggiunto margine alto di tre

    // Contenuto dell'alert
    alertElement.innerHTML = `
      <strong>La playlist è stata importata con successo</strong>
    `;

    // Aggiungi l'alert al contenitore
    document.querySelector(".alert-container").appendChild(alertElement);

    // Chiudi automaticamente l'alert dopo 5 secondi (5000 millisecondi)
    setTimeout(function() {
        jQuery(".alert").alert("close");
    }, 5000);
}