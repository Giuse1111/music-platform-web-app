/*----------------------------------------RICERCA DELLE CANZONI----------------------------------------*/
// Funzione  per effettuare una ricerca su Spotify
async function effettuaRicerca() {
    // Ottieni il token JWT memorizzato nel localStorage
    var token = localStorage.getItem('TOKENSP');

    // Ottieni i valori dai campi di input e rimuovi gli spazi vuoti all'inizio e alla fine
    var branoValue = document.getElementById('brano').value.trim(); 
    var artistaValue = document.getElementById('artista').value.trim();
    var albumValue = document.getElementById('album').value.trim();

    // Sostituisci gli spazi con '+' per l'url dopo 
    var branoQuery = branoValue.replace(/ /g, '+');
    var artistaQuery = artistaValue.replace(/ /g, '+');
    var albumQuery = albumValue.replace(/ /g, '+');

    // Inizializza la stringa di ricerca
    var query = "";

    // Costruisci la stringa di ricerca basata sui valori dei campi di input
    if (branoQuery !== "") {
        query = "track%3A" + branoQuery;
        tipo = "track";
    } else {
        tipo = "";
    }

    if (artistaQuery !== "") {
        if (query === "") {
            query = "artist%3A" + artistaQuery;
        } else {
            query += "%2520artist%3A" + artistaQuery;
        }
    }

    if (albumQuery !== "" && artistaQuery !== "") {
        query += "%2520album%3A" + albumQuery;  
    } else if (albumQuery !== "") {
        mostraAlertPersonalizzato();        
        return;
    }

    // Se la query è vuota, esci dalla funzione
    if(query.length == 0) {
        return;
    }

    try{
        // Effettua una richiesta GET per cercare brani su Spotify
        const response = await fetch(`https://api.spotify.com/v1/search?q=remaster%2520${query}&type=track`, {
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token
            },
        })
        // Gestione della risposta del server
        switch (response.status) {
            case 200:
                // Se la risposta è OK (status 200), estrai i dati JSON dalla risposta
                const canzone = await response.json();

                // Visualizza i risultati della ricerca
                mostraRicerca(canzone);
            break;

            case 401:
                // Se la risposta è Unauthorized (status 401), reimposta la conferma del token a false e ricarica la pagina
                localStorage.setItem("funzioneEseguita", "false");
                location.reload();
                throw new Error("Token scaduto");

            case 403:
                // Se la risposta è Forbidden (status 403), mostra un messaggio di errore
                console.error("Richiesta OAuth errata (chiave del consumatore errata, nonce errato, timestamp scaduto...). Sfortunatamente, la ri-autenticazione dell'utente non è utile in questo caso.");
            break;

            case 429:
                // Se la risposta è Too Many Requests (status 429), mostra un messaggio di errore
                console.error("L'app ha superato i limiti di rate. Attendere prima di effettuare nuove richieste.");
            break;

            default:
                // Gestione di altri stati HTTP
                console.error(`Errore sconosciuto: ${response.status}`);
        }
    } catch (error) {
        // Gestione degli errori durante la richiesta
        console.error("Errore durante la richiesta:", error);
    }
}


// Funzione che mostra i risultati della ricerca
async function mostraRicerca(canzone) {
    // Verifica se il campo canzone è vuoto
    if (canzone.tracks.total == 0) {
        document.getElementById('messaggio').value = "La ricerca non ha prodotto risultati";
    } else {

        // Array per memorizzare le promesse delle richieste
        const promises = [];

        // Ciclo per ottenere le informazioni per ogni brano nella ricerca
        for (var i = 0; i < 6; i++) {
            // Ottengo l'id della canzone
            let idCanzone = canzone.tracks.items[i].id;
            
            // Aggiungo il risultato della promise alla lista (isFavourite serve per il cuore like)
            promises.push(isFavourite(idCanzone));
        }

        // Attendere che tutte le promesse siano risolte
        const results = await Promise.all(promises);

        // Ottenere il container per gli elementi
        var container = document.getElementById("element-container-brani");
        container.innerHTML = "";

        // Ciclo per creare le card dei brani
        for (var i = 0; i < 6; i++) {
            // Crea il link per l'intera card
            var cardLink = document.createElement("a");
            cardLink.href = "infoSong.html?id_canzone=" + canzone.tracks.items[i].id;
            cardLink.className = "card-link text-decoration-none";

            // Crea la card
            var card = document.createElement("div");
            card.className = "card mb-3 mx-auto";
            card.style.minWidth = "250px";
            card.style.maxWidth = "1000px";

            // Crea il corpo della card
            var cardBody = document.createElement("div");
            cardBody.className = "card-body row"; // Aggiungi la classe row

            // Prima colonna: Immagine
            var colImg = document.createElement("div");
            colImg.className = "col-md-2"; // Imposta la larghezza della colonna

            var divImg = document.createElement("div");
            divImg.className = "ratio ratio-1x1"; // Imposta il rapporto di aspetto 1:1

            var img = document.createElement("img");
            if (canzone.tracks.items[i].album && canzone.tracks.items[i].album.images && canzone.tracks.items[i].album.images.length > 0 && canzone.tracks.items[i].album.images[0].url) {
                img.src = canzone.tracks.items[i].album.images[0].url;
            } else {
                img.src = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
            }

            img.className = "img-fluid rounded max-height-md-200";
            img.style.objectFit = "cover";
            img.alt = canzone.tracks.items[i].name;

            colImg.appendChild(divImg);
            divImg.appendChild(img);

            // Seconda colonna: Testo
            var colText = document.createElement("div");
            colText.className = "col-md-8 mb-3 d-flex flex-column justify-content-center"; // Imposta la larghezza della colonna

            var title = document.createElement("h3");
            title.className = "card-title text-truncate";
            title.textContent = canzone.tracks.items[i].name;

            var description = document.createElement("p");
            description.className = "card-text fs-5";

            var artists = "";
            for (var j = 0; j < canzone.tracks.items[i].artists.length; j++) {
                artists = artists + canzone.tracks.items[i].artists[j].name + ", ";
            }

            artists = artists.slice(0, -2); //per togliere , e spazio finale 
            description.textContent = artists;

            colText.appendChild(title);
            colText.appendChild(description);

            // Terza colonna: Icona del cuore
            var heartIconColumn = document.createElement("div");
            heartIconColumn.className = "col-md-2 text-center d-flex align-items-center justify-content-center"; // Imposta la larghezza della colonna

            var heartIcon = document.createElement("i");
            heartIcon.id = "heartIcon_" + canzone.tracks.items[i].id; // Aggiungo l'id della canzone

            if(results[i]) {
                heartIcon.className = "fa-solid fa-heart fa-2x";
            } else {
                heartIcon.className = "fa-regular fa-heart fa-2x";
            }            

            heartIcon.addEventListener("click", (function(id, icon) {
                return function(event) {
                    event.preventDefault(); // Impedisce il comportamento predefinito del link
            
                    // Richiama la funzione desiderata passando l'ID della canzone
                    isFavourite(id)
                        .then(function(result) {
                            if (result) {
                                rimuoviDaiPreferiti(id);
                                icon.classList.remove("fa-solid");
                                icon.classList.add("fa-regular");
                            } else {
                                aggiungiAiPreferiti(id);
                                icon.classList.remove("fa-regular");
                                icon.classList.add("fa-solid");
                            }
                        })
                        .catch(function(error) {
                            console.error("Si è verificato un errore:", error);
                        });
                };
            })(canzone.tracks.items[i].id, heartIcon));
            
            heartIconColumn.appendChild(heartIcon);

            // Aggiungi le colonne alla card
            cardBody.appendChild(colImg);
            cardBody.appendChild(colText);
            cardBody.appendChild(heartIconColumn);

            card.appendChild(cardBody);

            // Aggiungi la card al link
            cardLink.appendChild(card);

            // Aggiungi il link al container
            container.appendChild(cardLink);
        }
    }
}


// Funzione per verificare se è stato premuto il tasto "Invio" nella barra di ricerca
function checkEnter(event) {
    // Verifica se il tasto premuto è il tasto "Invio" (codice 13)
    if (event.key === 'Enter') {
        // Chiama la funzione effettuaRicerca quando l'utente preme "Invio"
        effettuaRicerca();
    }
}


// Funzione che mostra un alert personalizzato
function mostraAlertPersonalizzato() {
    // Creazione dell'elemento alert con Bootstrap
    var alertElement = document.createElement("div");
    alertElement.classList.add("alert", "alert-info", "fade", "show", "custom-alert");

    // Contenuto dell'alert
    alertElement.innerHTML = `
      <strong>Inserire nome dell'artista per effettuare la ricerca dei brani dell'album</strong>
    `;

    // Aggiungi l'alert al contenitore
    document.querySelector(".alert-container").appendChild(alertElement);

    // Attiva il meccanismo di dissolvenza di Bootstrap
    jQuery(".alert").alert();

    // Chiudi automaticamente l'alert dopo 3 secondi (3000 millisecondi)
    setTimeout(function() {
        jQuery(".alert").alert("close");
      }, 5000);
  }

/*----------------------------------------RICERCA DELLE PLAYLIST----------------------------------------*/
// Funzione per recuperare tutte le playlist pubbliche
async function playlistPubbliche(){
    try {
        // Effettua una richiesta GET per ottenere le playlist pubbliche dal server
        const response = await fetch(`http://127.0.0.1:3100/playlist/public`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        // Verifica se la richiesta è stata eseguita con successo
        if (!response.ok) {
            // Se la risposta non è OK, solleva un'eccezione con il messaggio di errore appropriato
            throw new Error(`Errore HTTP! Stato: ${response.status}`);
        }

        // Parsing del corpo della risposta come JSON
        const playlist = await response.json();
        
        // La variabile 'playlist' contiene ora un array con tutte le playlist pubbliche
        return playlist;

    } catch (error) {
        // Gestione degli errori: stampa il messaggio di errore nella console
        console.error('Errore durante la fetch delle playlist pubbliche:', error);
    }
}


// Funzione per effettuare la ricerca delle playlist
async function ricercaPlaylist() {
    // Nascondi l'alert che si deve mostrare solo in caso di ricerca senza risultati
    hideAlert();
    
    // Ottieni il valore inserito nella barra di ricerca delle playlist
    var searchString = document.getElementById("ricerca-playlist").value.trim();

    // Carica tutte le playlist pubbliche dal server
    var playlists = await playlistPubbliche();

    // Seleziona il container dove verranno visualizzate le playlist cercate
    var container = document.getElementById("element-container-playlist");

    // Ottieni il token di accesso da localStorage
    var token = localStorage.getItem('TOKENSP');

    // Variabile per tenere traccia se nessuna playlist è stata trovata
    var nessunaPlaylistVisibile = true;

    // Effettua la ricerca solo se la stringa di ricerca non è vuota
    if (searchString !== "") {
        // Rendi visibile il container delle playlist
        container.classList.remove("d-none");

        // Itera attraverso tutte le playlist caricate
        for (let i = 0; i < playlists.length; i++) {
            let playlist = playlists[i];
            let elementContainer = document.getElementById(`card-playlist-${i}`);
            elementContainer.classList.add("d-none"); // Inizialmente nascondi la card della playlist

            // Verifica se la playlist corrente corrisponde alla ricerca per titolo o tag
            let playlistMatches = matchesSearch(playlist, searchString);    //con questa vediamo se la ricerca corrisponde alla singola playlist per titolo o tag
            
            // Prepara una lista di promesse per verificare se le canzoni della playlist corrispondono alla ricerca
            let canzoniPromises = (playlist.canzoni || []).map(idCanzone => //playlist.canzoni || []: Questa espressione si assicura che ci sia un array da iterare. Se playlist.canzoni è undefined o null, viene usato un array vuoto []
                fetch(`https://api.spotify.com/v1/tracks/${idCanzone}`, {   //map(idCanzone => ...): Per ogni idCanzone nell'array playlist.canzoni, la funzione map esegue il codice all'interno delle sue parentesi tonde. Ogni iterazione 
                    headers: {                                              //della map restituisce una promessa che viene raccolta in un nuovo array chiamato canzoniPromises che verrà poi gestito sotto
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + token
                    }
                })
                .then(response  => {
                    if (response.status === 200) {
                        return response.json();  // Se tutto va bene, restituisci il JSON della risposta alla successiva then
                    } else if (response.status === 401) {
                        localStorage.setItem("funzioneEseguita", "false"); // Setto la conferma del token a false in modo tale che riavviando la pagina si generi il nuovo token
                        location.reload();  // Riavvio la pagina così si dovrebbe entrare nel controllo che fa generare il nuovo token
                    } else if (response.status === 429) {
                        console.error('Raggiunto il limite di richieste: ', response.status);
                    }else if(response.status === 403){
                        console.error("Richiesta OAuth errata")
                    } else {
                        console.error('Risposta inaspettata dalla API:', response.status);
                    }
                })
                .then(canzone => {
                    // Processa il JSON restituito se la richiesta è andata a buon fine
                    return canzone.name.toLowerCase().startsWith(searchString.toLowerCase())
                }) //se tutto va bene e viene trovata una corrispondenza allora in canzoniPromises troveremo il nostro risultato 
                .catch(error => {
                    console.error(error);
                    return false; // Se c'è un errore, consideriamo che non ci sia una corrispondenza
                })
            );

            // Aspettiamo che tutte le canzoni della singola playlist siano state verificate
            let canzoniResults = await Promise.all(canzoniPromises);    //Questa è una funzione molto utile quando si devono gestire molteplici operazioni asincrone (in questo caso le chiamate API per le canzoni) che devono tutte completarsi prima di proseguire. Promise.all prende un array di promesse (qui, canzoniPromises) e restituisce una nuova promessa.
                                                                        //La promessa risultante si risolve quando tutte le promesse nell'array si sono risolte, o si rifiuta non appena una delle promesse nell'array viene rifiutata. In questo caso, ogni promessa nell'array canzoniPromises restituisce un valore booleano (true o false) che indica se il nome di una canzone inizia con la stringa di ricerca.
            let canzoneMatches = canzoniResults.some(match => match === true);  //Qui si controlla se almeno un valore nell'array canzoniResults è true, se così dovesse essere allora una canzone all'interno della singola playlist è quella cercata

            // Se la playlist corrisponde alla ricerca playlistMatches (per titolo o per tag) o se una delle canzoni corrisponde (canzoneMatches)
            if (playlistMatches || canzoneMatches) {
                elementContainer.classList.remove("d-none");    //mostri la card della playlist che avevamo nascosto
                nessunaPlaylistVisibile = false;                //se tale variabile dovesse rimanere true come di default significa che non ci sono stati risultat               
            }
        }

        // Se nessuna playlist è stata trovata, mostra un avviso
        if (nessunaPlaylistVisibile) {
            displayAlert(); // Mostra un avviso se nessuna playlist è stata trovata
        }
    } else {
        // Se la ricerca è vuota, nascondi il container delle playlist
        container.classList.add("d-none"); // Nascondi il container se la ricerca è vuota
        // Nascondi l'alert che si deve mostrare solo in caso di ricerca senza risultati
        hideAlert();
    }
}


// Funzione per mostrare le playlist pubbliche
async function mostraRicercaPlaylist() {
    // Carica tutte le playlist pubbliche
    var playlist = await playlistPubbliche();

    // Seleziona il container dove verranno visualizzate le playlist
    const elementContainer = document.getElementById('element-container-playlist');

    // Crea una nuova riga per contenere le card delle playlist
    const row = document.createElement('div');
    row.classList.add('row', 'justify-content-center');

    // Itera attraverso tutte le playlist
    for (let i = 0; i < playlist.length; i++) {
        // Crea una nuova card per la playlist
        const card = document.createElement('div');
        card.classList.add('col-10','col-sm-6','col-lg-4','col-xl-3','d-flex','justify-content-center', 'd-none');
        
        // Imposta un id unico per ciascuna card basato sull'indice della playlist
        card.id = `card-playlist-${i}`;

        // Calcola il numero di tracce nella playlist
        let tracce;
        if (playlist[i].canzoni == undefined || playlist[i].canzoni == 0) {
            tracce = "Playlist vuota"
        } else {
            tracce = "Tracce totali: " + playlist[i].canzoni.length
        }

        // Costruisci il contenuto della card della playlist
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

        // Aggiungi i tag della playlist alla card
        var tagPlBox = card.querySelectorAll(".tagPlaylistBox");

        // Ciclo for per scorrere gli elementi dell'array tag
        for (let j = 0; j < playlist[i].tag.length; j++) {
            var span = document.createElement('span');
            span.classList.add("tagStyle")
            span.innerHTML = "#" + playlist[i].tag[j]
            tagPlBox[0].appendChild(span)
        }

        // Aggiungi la card alla riga
        row.appendChild(card);
        elementContainer.appendChild(row);

        // Utilizzo di await per garantire che una funzione sia completata prima di passare alla successiva
        contaFollower(playlist[i]._id, i);
        verificaSegui(playlist[i]._id, i);
    }
}


// Funzione per verificare se una playlist corrisponde alla stringa di ricerca
function matchesSearch(playlist, searchString) {
    // Ottieni il riferimento al container delle playlist
    let elementContainer = document.getElementById('element-container-playlist');

    // Rimuovi spazi vuoti iniziali e finali dalla stringa di ricerca
    searchString = searchString.trim();

    // Se la stringa di ricerca è vuota, svuota il container delle playlist e ritorna false
    if (!searchString) {
        elementContainer.innerHTML = '';
        return;
    }

    // Verifica che la playlist e il titolo siano definiti e corrispondano alla stringa di ricerca (ignorando maiuscole e minuscole)
    if (playlist && playlist.titolo && playlist.titolo.toLowerCase().startsWith(searchString.toLowerCase())) {
        return true; // Se il titolo della playlist corrisponde alla stringa di ricerca, ritorna true
    }

    // Verifica che la playlist e la proprietà tag siano definite
    if (playlist && playlist.tag) {
        // Itera attraverso tutti i tag della playlist
        for (let j = 0; j < playlist.tag.length; j++) {
            // Se uno qualsiasi dei tag della playlist corrisponde alla stringa di ricerca (ignorando maiuscole e minuscole), ritorna true
            if (playlist.tag[j].toLowerCase().startsWith(searchString.toLowerCase())) {
                return true;
            }
        }
    }
    
    // Se nessuna corrispondenza è stata trovata, ritorna false
    return false;
}

/*----------------------------------------RICERCA DELLE COMMUNITY----------------------------------------*/
// Funzione per ottenere tutte le community
async function ottieniCommunity(){
    try {
        // Effettua una richiesta GET al server per ottenere tutte le community
        const response = await fetch(`http://127.0.0.1:3100/community/home`, { 
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        // Verifica se la richiesta ha avuto successo
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Estrae i dati JSON dalla risposta
        const community = await response.json();

        // Restituisce l'array contenente tutte le community pubbliche
        return community;

    } catch (error) {
        // Gestisce eventuali errori durante la richiesta
        console.error('Errore durante la fetch delle community:', error);
    }
}

// Funzione per la ricerca delle community
async function ricercaCommunity() {
    // Nasconde l'alert che si deve mostrare solo in caso di ricerca senza risultati
    hideAlertC();

    // Ottiene la stringa di ricerca dall'input
    var searchString = document.getElementById("ricerca-community").value;

    // Ottiene tutte le community
    var communities = await ottieniCommunity(); // Contiene tutte le community

    // Assumiamo inizialmente che nessuna community sia visibile
    var container = document.getElementById("element-container-community");

    // Assumiamo inizialmente che nessuna community sia visibile
    var nessunaCommunityVisibile = true;

    // Se la stringa di ricerca non è vuota
    if (searchString.trim() !== "") {
        // Assicura che il container sia visibile prima di iniziare la ricerca
        container.classList.remove("d-none");

        // Itera attraverso tutte le community
        for (var i = 0; i < communities.length; i++) {
            // Ottiene la singola community
            var community = communities[i];

            // Ottiene il container della community
            var elementContainer = document.getElementById(`card-community-${i}`);
            
            // Se il container esiste
            if (elementContainer) {
                // Nasconde tutte le community inizialmente
                elementContainer.classList.add("d-none");

                // Se la community corrisponde alla ricerca, la mostra
                if (matchesSearchCommunity(community, searchString)) {
                    elementContainer.classList.remove("d-none");
                    nessunaCommunityVisibile = false;  // Almeno una community è visibile
                }
            }
        }

        // Mostra o nasconde l'alert in base alla visibilità delle community
        if (nessunaCommunityVisibile) {
            displayAlertC();
        }
    } else {
        // Nasconde il container delle community quando la barra di ricerca è vuota
        container.classList.add("d-none");
        // Nasconde l'alert che si deve mostrare solo in caso di ricerca senza risultati
        hideAlertC();
    }
}


// Funzione che mostra la ricerca delle community
async function mostraRicercaCommunity() {
    // Ottieni le informazioni sulle community dal server
    var community = await ottieniCommunity();

    // Ottieni il container dove verranno mostrate le community
    const elementContainer = document.getElementById("element-container-community");

    // Crea un nuovo elemento "row" per contenere le card delle community
    const row = document.createElement('div');
    row.classList.add('row', 'justify-content-center');
    
    // Itera su ogni community ottenuta
    for (let i = 0; i < community.length; i++) {
        // Crea un nuovo elemento "card" per rappresentare una community
        const card = document.createElement('div');
        card.classList.add('col-lg-3', 'col-md-4', 'col-sm-6', 'col-12', 'd-none');

        // Imposta un ID unico per la card basato sull'indice della community
        card.id = `card-community-${i}`;
        
        // Popola la card con le informazioni della community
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
                        <h6 class="text-truncate">
                            ${community[i].descrizione}
                            <br>
                        </h6>
                        <p class="text-truncate">
                            ${community[i].tag}
                        </p>
                        <button type="button" class="btn-read-more">Read More</button>
                    </div>
                </div>
        `;
        
        // Aggiungi un listener al pulsante "Read More" per reindirizzare l'utente alla pagina della community
        const button = card.querySelector('.btn-read-more');
        button.onclick = function() {
            window.location.href = `schedaCommunity.html?community=${community[i]._id}`;
        };

        // Aggiungi la card alla riga delle community
        row.appendChild(card);
    }

    // Aggiungi la riga completa di card al container delle community
    elementContainer.appendChild(row);
}


// Funzione che permette di visualizzare dinamicamente le card delle community
function recuperaCommunity(community) {
    // Ottiene l'elemento del DOM che conterrà le card delle community (container-community)
    const elementContainer = document.getElementById("container-community");
    
    // Crea un nuovo elemento div per rappresentare una riga di card, utilizzando Bootstrap per la formattazione
    const row = document.createElement('div');
    row.classList.add('row', 'justify-content-center', 'container-community-style');
    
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
                        <button type="button" class="btn-read-more">Read More</button>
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


// Funzione per verificare se una community corrisponde alla stringa di ricerca
function matchesSearchCommunity(community, searchStringC) {
    let elementContainer = document.getElementById('element-container-community');
    searchStringC = searchStringC.trim();

    // Se searchString è vuota si svuota il container delle community
    if (!searchStringC) {
        elementContainer.innerHTML = '';
        return;
    }
    
    // Verifica che la community e il titolo siano definiti
    if (community && community.titolo && community.titolo.toLowerCase().startsWith(searchStringC.toLowerCase())) {
        return true;
    }

    // Verifica che la community e la proprietà tag siano definite
    if (community && community.tag) {
        for (let j = 0; j < community.tag.length; j++) {
            if (community.tag[j].toLowerCase().startsWith(searchStringC.toLowerCase())) {
                return true;
            }
        }
    }

    return false;
}


// Funzione per mostrare l'alert relativo alla ricerca di playlist
function displayAlert() {
    var alert = document.getElementById("alert-playlist");
    alert.style.display = "flex";
}


// Funzione per nascondere l'alert relativo alla ricerca di playlist
function hideAlert() {
    var alert = document.getElementById("alert-playlist");
    alert.style.display = "none";
}


// Funzione per mostrare l'alert relativo alla ricerca di community
function displayAlertC() {
    var alert = document.getElementById("alert-community");
    alert.style.display = "flex";
}


// Funzione per nascondere l'alert relativo alla ricerca di community
function hideAlertC() {
    var alert = document.getElementById("alert-community");
    alert.style.display = "none";
}
