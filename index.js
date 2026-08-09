        /*------------------------------IMPORTAZIONE MODULI------------------------------*/  
const mongoClient = require('mongodb').MongoClient; // Importa il modulo 'mongodb' e estrae 'MongoClient', ci permette di connetterci al nostro database MongoDB
const ObjectId = require('mongodb').ObjectId;       // Estrae 'ObjectId' dal modulo 'mongodb' per lavorare con gli ID degli oggetti in MongoDB
const crypto = require('crypto');                   // Importa il modulo 'crypto' (lo utilizziamo per cifrare le password)
var cors = require('cors');                         // Importa il modulo 'cors' per gestire i problemi di sicurezza relativi alle richieste HTTP tra domini diversi (cross-origin) 
const express = require('express');                 // Importa il modulo 'express', un framework web per Node.js che semplifica la creazione di applicazioni web e API
const path = require('path');                       // Importa il modulo 'path' per gestire i percorsi di file e directory


        /*------------------------------CONFIGURAZIONE DATABASE------------------------------*/  
// Stringa che rappresenta l'URL che ci permette di connetterci al nostro database MongoDB
const uri = process.env.MONGODB_URI;


        /*------------------------------CONFIGURAZIONE APPLICAZIONE EXPRESS------------------------------*/  
// Applicazione Express che ci consente di gestire le richieste HTTP, definire rotte, middleware, ecc.
const app = express();


        /*------------------------------INTEGRAZIONE DI SWAGGER------------------------------*/  
// Integrazione di Swagger e la documentazione Swagger nella nostra applicazione Express:
const swaggerUi = require('./node_modules/swagger-ui-express'); // Importa 'swagger-ui-express' per visualizzare la documentazione Swagger tramite un'interfaccia utente
const swaggerDocument = require('./swagger_output.json'); // Importa il documento JSON generato da Swagger contenente la documentazione delle API

// Questo middleware viene utilizzato per configurare lo Swagger UI in un'applicazione Express.js
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


        /*------------------------------CONFIGURAZIONE MIDDLEWARE------------------------------*/  
// Configura l'applicazione Express per usare il middleware CORS (Cross-Origin Resource Sharing) per gestire le richieste HTTP tra domini diversi
app.use(cors());

// Configura l'applicazione Express per usare il middleware che analizza le richieste con payload in formato JSON
app.use(express.json())


        /*------------------------------FILE STATICI------------------------------*/  
// Configura l'applicazione Express per servire file statici dalla directory 'css'
// Le richieste all'URL '/css' verranno servite con i file presenti nella directory locale 'css'
app.use('/css', express.static(__dirname + '/css'));

// Configura l'applicazione Express per servire file statici dalla directory 'javascript'
// Le richieste all'URL '/javascript' verranno servite con i file presenti nella directory locale 'javascript'
app.use('/javascript', express.static(__dirname + '/javascript'));


        /*------------------------------DEFINIZIONE DELLE ROTTE------------------------------*/  
// Definizione della rotta principale per la homepage
app.get('/', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/login.html'));
});

app.get('/homepage', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/homepage.html'));
});

app.get('/homepage.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/homepage.html'));
});


// Definizione della rotta per la pagina del profilo
app.get('/profilo', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/profilo.html'));
});

app.get('/profilo.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/profilo.html'));
});


// Definizione della rotta per la pagina di registrazione
app.get('/registrati', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/registrati.html'));
});

app.get('/registrati.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/registrati.html'));
});


// Definizione della rotta per la pagina di login
app.get('/login', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/login.html'));
});

app.get('/login.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/login.html'));
});


// Definizione della rotta per la pagina dei preferiti
app.get('/preferiti', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/preferiti.html'));
});

app.get('/preferiti.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/preferiti.html'));
});


// Definizione della rotta per la pagina di modifica dell'utente
app.get('/modifica_utente', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/modifica_utente.html'));
});

app.get('/modifica_utente.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/modifica_utente.html'));
});


// Definizione della rotta per la pagina di modifica della password
app.get('/mod_password', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/mod_password.html'));
});

app.get('/mod_password.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/mod_password.html'));
});


// Definizione della rotta per la pagina di ricerca
app.get('/ricerca', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/ricerca.html'));
});

app.get('/ricerca.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/ricerca.html'));
});


// Definizione della rotta per la pagina di informazioni sul brano
app.get('/infoSong', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/infoSong.html'));
});

app.get('/infoSong.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/infoSong.html'));
});


// Definizione della rotta per la pagina che mostra tutte le playlist seguite e create dall'utente
app.get('/playlist', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/playlist.html'));
});

app.get('/playlist.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/playlist.html'));
});


// Definizione della rotta per la pagina di creazione di una playlist
app.get('/creaPlaylist', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/creaPlaylist.html'));
});

app.get('/creaPlaylist.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/creaPlaylist.html'));
});


// Definizione della rotta per la pagina che mostra tutte le informazioni di una playlist e i brani presenti al suo interno
app.get('/schedaPlaylist', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/schedaPlaylist.html'));
});

app.get('/schedaPlaylist.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/schedaPlaylist.html'));
});


// Definizione della rotta per la pagina di modifica di una playlist
app.get('/modificaPlaylist', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/modificaPlaylist.html'));
});

app.get('/modificaPlaylist.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/modificaPlaylist.html'));
});


// Definizione della rotta per la pagina di community che mostra tutte le community seguite e create dall'utente
app.get('/community', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/community.html'));
});

app.get('/community.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/community.html'));
});


// Definizione della rotta per la pagina di creazione di una community
app.get('/creaCommunity', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/creaCommunity.html'));
});

app.get('/creaCommunity.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/creaCommunity.html'));
});


// Definizione della rotta per la pagina di creazione di una community
app.get('/modificaCommunity', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/modificaCommunity.html'));
});

app.get('/modificaCommunity.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/modificaCommunity.html'));
});


// Definizione della rotta per la pagina di informazioni sulla community
app.get('/schedaCommunity', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/schedaCommunity.html'));
});

app.get('/schedaCommunity.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/schedaCommunity.html'));
});

app.get('/alert.html', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.summary = "Pagina html (route)" 
        #swagger.description = "Definizione route per gestire richiesta HTTP specifica e reindirizzare alla giusta pagina HTML corrispondente."
    */
    res.sendFile(path.join(__dirname, '/html/alert.html'));
});


        /*------------------------------ROTTE PER LA GESTIONE DELL'UTENTE------------------------------*/
// Consente l'aggiunta di un nuovo utente all'interno del DB (registrazione.js)
app.post("/users", function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["401"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Registrazione utente" 
        #swagger.description = "Creazione di un nuovo utente"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Dati dell\'utente da inserire nel database',
            required: true,
            schema: {
                "nome": "",
                "cognome": "",
                "username": "",
                "email": "",
                "password": ""
            }
        } 
   */
    addUser(res, req.body)
});


// Verifica se l'utente è presente nel database prima di permettere l'accesso (login.js)
app.post("/login", async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["400"]
        #swagger.responses["200"]
        #swagger.summary = "Login utente" 
        #swagger.description = "Verifica se l'utente è presente nel database"
    */
    try {
        // Estrae i dati dell'utente dal body della richiesta e li salva nella variabile 'login'
        const login = req.body;

        // Verifica se entrambi i campi email e password sono presenti (non necessaria, ma utile per evitare errori)
        if (!login.email || !login.password) {
            // Se i campi email o password non sono forniti, invia una risposta HTTP 400 con un messaggio di errore
            res.status(400).json({ message: "Campi mancanti nella richiesta" });
            return;
        }

        // Se entrambi i campi sono presenti, codifica la password utilizzando la funzione 'hash' per confrontarla con quella presente nel database (già codificata)
        login.password = hash(login.password);

        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Crea un oggetto 'filter' che contiene l'email e la password codificata inserite dall'utente
        const filter = {
            $and: [ // Entrambe le condizioni devono essere rispettate
                { "email": login.email },        // Si cerca l'email inserita dall'utente
                { "password": login.password }   // Si cerca la password codificata inserita dall'utente
            ]
        };

        // Cerca un utente nel database che corrisponda al filtro creato
        const loggedUser = await pwmClient.db("Spotify")
            .collection('utenti')
            .findOne(filter);

        // Verfica se l'utente è stato trovato o meno
        if (loggedUser == null) {
            // Se l'utente non è stato trovato, invia una risposta HTTP 401 con un messaggio di errore
            res.status(401).json({ message: "Credenziali non valide" });
        } else {
            // Se l'utente è stato trovato, invia una risposta HTTP 200 con i dati dell'utente
            res.status(200).json(loggedUser);
        }

    } catch (error) {
        // Se si dovesse verificare un errore durante il processo di login, invia una risposta HTTP 500 con un messaggio di errore
        console.error('Errore durante il login:', error);
        res.status(500).json({ message: 'Errore interno del server' });
    } finally {
        // Chiude la connessione al database
        if (pwmClient) {
            await pwmClient.close();
        }
    }
});


// Ritorna gli artisti e i generi preferiti dell'utente (preferiti.html)
app.get('/users/:id', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Artisti e generi preferiti utente" 
        #swagger.description = "Ritorna gli artisti e i generi preferiti dell'utente (utile in preferiti.html)"
    */

    // Estrae l'ID dell'utente dai parametri della richiesta
    var id = req.params.id

    try {
        // Chiama la funzione getPreferitiUtente con l'ID dell'utente per ottenere gli artisti e i generi preferiti
        var user = await getPreferitiUtente(id);

        // Verifica se l'utente con gli artisti e i generi preferiti è stato trovato
        if (user) {
            // Se è stato trovato, invia una risposta HTTP 200 con i dati dell'utente
            res.status(200).json(user); //Se lo dovesse trovare lo invia insieme allo status 200
        } else {
            // Se non trovato, invia una risposta HTTP 404 con un messaggio di errore
            res.status(404).json({ message: 'Utente non trovato' });
        }
    } catch(error) {
        // Se si verifica un errore durante l'esecuzione della funzione, stampa l'errore nella console e invia una risposta HTTP 500 con un messaggio di errore
        console.error('Errore durante il recupero delle informazioni dell\'utente:', error);
        res.status(500).json({ message: 'Errore interno del server' });
    }
});


// Aggiunta di un artista preferito all'utente con l'ID specificato (preferiti.js)
app.put('/users/:id/artista', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Aggiunta artista preferito" 
        #swagger.description = "Aggiunge un\'artista preferito all'utente"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Id dell\'artista da aggiungere tra i preferiti',
            required: true,
            schema: {
                "artisti": ""
            }
        } 
    */
    addArtista(res, req.params.id, req.body)
});


// Aggiunta di un genere preferito all'utente con l'ID specificato (preferiti.js)
app.put('/users/:id/genere', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["500"]
        #swagger.summary = "Aggiunta genere preferito" 
        #swagger.description = "Aggiunge un genere preferito all\'utente"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Genere da aggiungere all\'utente',
            required: true,
            schema: {
                "preferenze_musicali": ""
            }
        } 
   */
    addGenere(res, req.params.id, req.body)
});


// Rimuove un artista preferito dall'utente con l'ID specificato (preferiti.js)
app.delete('/users/:id/artista', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Rimozione artista preferito" 
        #swagger.description = "Rimuove un'artista preferito dall\'utente da preferiti.js"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Id dell\'artista',
            required: true,
            schema: {
                "artisti": ""
            }
        } 
   */
    removeArtista(res, req.params.id, req.body)
});


// Rimuove un genere preferito dall'utente con l'ID specificato (preferiti.js)
app.delete('/users/:id/genere', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Rimozione genere preferito" 
        #swagger.description = "Rimuove un genere preferito dall'utente da preferiti.js"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Genere da rimuovere',
            required: true,
            schema: {
                "preferenze_musicali": ""
            }
        } 
   */
    removeGenere(res, req.params.id, req.body)
});


// Carica le informazioni dell'utente all'interno del form che permette la modifica delle informazioni dell'utente con l'ID specificato (modifica_utente.js)
app.get('/users/:id/info', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Carica informazioni utenti" 
        #swagger.description = "Carica le informazioni dell'utente all'interno del form che permette la modifica delle informazioni dell'utente"
    */
    const userId = req.params.id;

    try {
        var user = await getUserInformation(userId);    //funzione che mi restituisce (se lo trova) i campi nome, cognome, username, email dell'utente con questo id 

        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: 'Utente non trovato' });
        }
    } catch (error) {
        //qui se abbiamo in generale ricevuto un errore (in pratica dal catch della funzione getUserInformation)
        res.status(500).send(`Errore generico: ${error}`)
    }
});


// Aggiornamento delle informazioni dell'utente (esclusa la password) dato l'ID dell'utente (modifica_utente.js) 
app.put('/users/:id/profilo', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Aggiorna utente (senza password)" 
        #swagger.description = "Aggiornamento info di un utente (esclusa la password) dato il suo id"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Dati dell\'utente da aggiornare nel database',
            required: true,
            schema: {
                "nome": "",
                "cognome": "",
                "username": "",
                "email": ""
            }
        } 
   */
    updateUser(res, req.params.id, req.body)
});


// Aggiornamento della password dell'utente dato l'ID dell'utente (mod_password.js)
app.put('/users/:id/password', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Modifica password" 
        #swagger.description = "Aggiornamento della password dell\'utente dato l\'id"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Password da aggiornare: fornire vecchia e poi nuova password',
            required: true,
            schema: {
                "password.vecchia": "",
                "password.nuova": ""
            }
        } 
   */
    updatePassword(res, req.params.id, req.body)
});


// Restituisce l'username di un utente dato l'id (usata in modifica community)
app.get('/ottieniUsername/:userId', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Username di un utente dato l'id" 
        #swagger.description = "Restituisce l'username di un utente dato l'id (usata in modifica community)"
    */
    getUsernameById(res, req.params.userId)
});


// Route per eliminare un utente dato l'ID dell'utente (profilo.js)
app.delete("/users/:id", function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Elimina utente" 
        #swagger.description = "Eliminazione di un utente dato l'id"
    */
    deleteUser(res, req.params.id)
});

        /*------------------------------ROTTE PER LA GESTIONE DELLE PLAYLIST------------------------------*/
// Crea una nuova playlist (gestionePlaylist.js)
app.post('/playlist', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["500"]
        #swagger.summary = "Creazione playlist" 
        #swagger.description = "Creazione di una nuova playlist da zero"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Informazioni playlist da creare',
            required: true,
            schema: {
                "creator": "",
                "titolo": "",
                "descrizione": "",
                "tag": [],
                "pubblica": false
            }
        } 
   */
    addPlaylist(res, req.body)
});


// Carica le informazioni della playlist all'interno del form che permette la modifica delle informazioni della playlist con l'ID specificato (gestionePlaylist.js)
app.get('/playlist/:id/info', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["200"]
        #swagger.responses["404"]
        #swagger.summary = "Informazioni su una playlist specifica" 
        #swagger.description = "Ritorna tutte le informazioni di una specifica playlist"
    */

    // Estrae l'ID della playlist dai parametri della richiesta
    const playlistId = req.params.id;

    try {
        // Chiama la funzione asincrona 'getPlaylistInformation' con l'ID della playlist
        // La funzione dovrebbe restituire le informazioni della playlist (titolo, descrizione, tag, pubblica) se esiste
        var playlist = await getPlaylistInformation(playlistId);

        // Se la playlist viene trovata, invia una risposta HTTP 200 con le informazioni della playlist in formato JSON
        if (playlist) {
            res.status(200).json(playlist);
        } else {
            // Se la playlist non viene trovata, invia una risposta HTTP 404 con un messaggio di errore
            res.status(404).json({ message: 'Playlist non trovata' });
        }
    } catch (error) {
        // Se si dovesse verificare un errore durante la chiamata a 'getPlaylistInformation', invia una risposta HTTP 500 contenente un messaggio di errore
        res.status(500).send(`Errore generico: ${error}`)
    }
});


// Aggiunge una canzone alla playlist con l'ID specificato (infoSong.js)
app.put('/playlist/:id/canzone', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["500"]
        #swagger.summary = "Aggiunta canzone in una playlist" 
        #swagger.description = "Aggiunge una canzone nella playlist dato l\'id di questa"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Canzone da aggiungere alla playlist',
            required: true,
            schema: {
                "canzoni": ""
            }
        } 
   */
    addSong(res, req.params.id, req.body)
});


// Aggiunge una canzone alla playlist preferiti dell'utente (canzoniPreferite.js)
app.put('/playlist/:id/aggiungiAiPreferiti', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Aggiunta canzone nella playlist preferiti" 
        #swagger.description = "Aggiunge una canzone nella playlist preferiti dato l\'id dell\'utente"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Canzone da aggiungere alla playlist preferiti dell\'utente',
            required: true,
            schema: {
                "preferiti": ""
            }
        } 
   */
    addFavourites(res, req.params.id, req.body)
});


// Rimuove una canzone dalla playlist preferiti dell'utente (canzoniPreferite.js)
app.delete('/playlist/:id/rimuoviDaiPreferiti', function (req, res) {
    /*
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Rimuove canzone da playlist preferiti" 
        #swagger.description = "Dato l'id di una canzone, la rimuove dalla playlist preferiti dell'utente"
    */
    removeFavourites(res, req.params.id, req.body)
});


// Verifica se una determinata canzone presente in una playlist è una canzone preferita
app.get('/playlist/:id/preferita/:idCanzone', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["400"]
        #swagger.responses["200"]
        #swagger.summary = "Verifica canzone preferita" 
        #swagger.description = "Verifica se una determinata canzone presente in una playlist è una canzone preferita"
    */
    controlloPreferita(req, res);
});


// Rimuove una canzone della playlist tramite icona cuore 
app.delete('/playlist/:id/:canzone', function (req, res) {
    /*
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Rimozione canzone da playlist" 
        #swagger.description = "Dato l'id di una playlist e l'id di una canzone in essa contenuta, la rimuove"
    */
    removeSong(res, req.params.canzone, req.params.id)
});


// Restituisce tutte le playlist pubbliche presenti nel database (homepage.js)
app.get('/playlist/public', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["200"]
        #swagger.summary = "Playlist pubbliche" 
        #swagger.description = "Viene utilizzato per ritornare tutte le playlist pubbliche"
    */

    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Ricerca tutte le playlist pubbliche nella collezione 'playlist' del database 'Spotify'
        var info = await pwmClient.db("Spotify").collection('playlist').find({ "pubblica": true }).toArray();

        // Invia una risposta HTTP 200 con le informazioni sulle playlist pubbliche in formato JSON
        res.json(info);
    } catch (error) {
        // Se si dovesse verificare un errore durante l'esecuzione della query, stampa l'errore nella console
        console.error(error);

        // Invia una risposta HTTP 500 con un messaggio di errore
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


// Rimuove una canzone preferita di un utente dalla scheda playlist 
app.delete('/playlistPreferiti/:id/:canzone', function (req, res) {
    /*
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Rimozione canzone da playlist preferiti" 
        #swagger.description = "Rimuove una canzone da preferiti dall'utente"
    */
    removeFavouriteSong(res, req.params.canzone, req.params.id)
});


// Restituisce un array contenente tutte le playlist create dall'utente (infoSong.js)
app.get('/playlistprivate/:id', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["200"]
        #swagger.summary = "Playlist create da un utente" 
        #swagger.description = "Viene utilizzato per restituire tutte le playlist create dall'utente"
    */

    // Estrae l'ID dell'utente dalla richiesta
    const id = req.params.id;

    // Variabile per memorizzare il client della connessione al database
    let pwmClient;

    try {
        // Connessione al database MongoDB
        pwmClient = await new mongoClient(uri).connect();

        // Esecuzione della query per ottenere le playlist dell'utente specificato
        const playlists = await pwmClient.db("Spotify").collection('playlist')
            .find({ "creator": id  }) // Filtra le playlist in base all'ID del creatore
            .toArray(); // Converte i risultati della query in un array

        // Invia una risposta JSON contenente le playlist
        res.json(playlists);
    } catch (error) {
        // Gestione degli errori durante l'esecuzione della query o la connessione al database
        res.status(500).json({ error: "Errore generico" });
    }
});


// Restituisce un array contenente tutte le playlist create dall'utente e quelle che segue (playlist.js)
app.get('/playlist/:id', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["200"]
        #swagger.summary = "Playlist create da un utente + quelle seguite" 
        #swagger.description = "Viene utilizzato per restituire tutte le playlist create dall'utente e quelle seguite"
    */

    // Estrae l'ID dell'utente dalla richiesta
    const id = req.params.id;

    // Variabile per memorizzare il client della connessione al database
    let pwmClient;

    try {
        // Connessione al database MongoDB
        pwmClient = await new mongoClient(uri).connect();

        // Esecuzione della query per ottenere le playlist dell'utente specificato
        const playlists = await pwmClient.db("Spotify").collection('playlist')
            .find({ $or: [{ "creator": id }, { "like": id }] }) // Aggiornamento del filtro
            .toArray();

        // Invio della risposta JSON contenente le playlist
        res.json(playlists);
    } catch (error) {
        // Gestione degli errori durante l'esecuzione della query o la connessione al database
        res.status(500).json({ error: "Errore generico" });
    }
});


// Restituisce le informazioni della playlist con l'ID specificato (schedaPlaylist.js)
app.get('/playlist/utente/:id', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Informazione playlist di un utente dato l'id della playlist" 
        #swagger.description = "Restituisce le informazioni della playlist con l'ID specificato"
    */

    try {
        // Estrai l'ID dell'utente dalla richiesta
        const id = req.params.id;

        // Connessione al database MongoDB
        const pwmClient = await new mongoClient(uri).connect();

        // Esegui la query per ottenere le playlist dell'utente specificato
        const playlists = await pwmClient.db("Spotify").collection('playlist')
            .find({ "_id": new ObjectId(id) }) // Filtra le playlist con l'ID specificato
            .toArray();

        // Verifica se sono presenti playlist e invia la risposta JSON
        if (playlists.length > 0) {
            res.json(playlists);
        } else {
            // Se non ci sono playlist per l'utente, restituisci uno stato 404 con un messaggio appropriato
            res.status(404).json({ error: "Nessuna playlist trovata per l'utente specificato" });
        }
    } catch (error) {
        // Gestione degli errori durante l'esecuzione della query o la connessione al database
        console.error('Errore durante il recupero delle playlist dell\'utente:', error);
        res.status(500).json({ error: "Errore generico" });
    }
});


// Aggiornamento di una playlist dato l'ID della playlist (modificaPlaylist.js)
app.put('/playlist/:id/update', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Aggiornamento playlist" 
        #swagger.description = "Aggiornamento di una playlist dato l\'id"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Informazioni playlist da aggiornare (attenzione che i campi vuoti sovrascrivono i dati nel database)',
            required: true,
            schema: {
                "titolo": "",
                "descrizione": "",
                "tag": [],
                "pubblica": false
            }
        } 
   */
    updatePlaylist(res, req.params.id, req.body)
});


// Verifica se l'utente con l'ID specificato è il creator della playlist con l'ID specificato
app.get('/playlist/:idUtente/:idPlaylist/verificaCreator', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["201"]
        #swagger.responses["401"]
        #swagger.responses["500"]
        #swagger.summary = "Verifica proprietario playlist" 
        #swagger.description = "Viene utilizzata per verificare se una playlist pubblica può essere modificata o meno (potrà essere modificata solo dal vero creator)"
   */
    verificaCreator(res, req.params.idUtente, req.params.idPlaylist)
});


// Verifica se l'utente con l'ID specificato segue la playlist con l'ID specificato
app.get('/playlist/:idUtente/:idPlaylist/Nseguiti', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["401"]
        #swagger.responses["200"]
        #swagger.responses["201"]
        #swagger.responses["400"]
        #swagger.summary = "Verifica se utente segue una playlist" 
        #swagger.description = "Verifica se l'utente segue una determinata playlist"
    */
    contaSeguiti(res, req.params.idUtente, req.params.idPlaylist)
});


// Restituisce tutte le canzoni presenti all'interno della playlist preferiti dell'utente con l'ID specificato (schedaPlaylist.js)
app.get('/playlistPreferiti/:id', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Playlist preferite" 
        #swagger.description = "Ritorna le playlist preferite di un utente"
    */

    // Estrae l'ID dell'utente dai parametri della richiesta
    const userId = req.params.id;

    try {
        // Chiama la funzione getPlaylistPreferiti con l'ID dell'utente per ottenere le canzoni preferite dell'utente (contenute nella playlist preferiti)
        var user = await getPlaylistPreferiti(userId);

        // Verifica se l'utente con le playlist preferite è stato trovato
        if (user) {
            // Se trovato, invia una risposta HTTP 200 con i dati dell'utente in formato JSON
            res.status(200).json(user);
        } else {
            // Se non trovato, invia una risposta HTTP 404 con un messaggio di errore 
            res.status(404).json({ message: 'Utente non trovato' });
        }
    } catch (error) {
        // Se si dovesse verificare un errore durante l'esecuzione della funzione, invia una risposta HTTP 500 con un messaggio di errore
        res.status(500).send(`Errore generico: ${error}`)
    }
});


// Importa una playlist pubblica in privata dell'utente
app.post('/playlist/:idUtente/:idPlaylist', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Importa playlist" 
        #swagger.description = "Importa una playlist pubblica in privata dell'utente"
   */
    importaPlaylist(res, req.params.idUtente, req.params.idPlaylist)
});


// Verifichiamo se l'utente segue una playlist oppure no
app.get('/playlist/:idPlaylist/:idUtente', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.responses["201"]
        #swagger.summary = "Playlist seguita" 
        #swagger.description = "Verifica se l'utente segue una determinata playlist o meno"
    */
    verificaSegui(res, req.params.idUtente, req.params.idPlaylist)
});


// Aggiungiamo l'utente all'array dei segui di una playlist
app.put('/like/:playlistId', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["500"]
        #swagger.summary = "Follow ad una playlist" 
        #swagger.description = "Seguire una playlist dato l\'id dell\'utente e della playlist"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Id dell\'utente che vuole seguire una playlist',
            required: true,
            schema: {
                "like": ""
            }
        } 
   */
    addLike(res, req.params.playlistId, req.body);
});


// Cancella la playlist con l'ID specificato
app.delete('/playlist/:id', function (req, res) {
    /*
        #swagger.responses["200"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Cancella playlist" 
        #swagger.description = "Eliminazione totale di una playlist dato l'id"
    */
    deletePlaylist(res, req.params.id)
});

        /*------------------------------ROTTE PER LA GESTIONE DELLE COMMUNITY------------------------------*/
// Crea una nuova community 
app.post('/community', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["500"]
        #swagger.summary = "Creazione Community" 
        #swagger.description = "Creazione di una nuova community"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Informazioni community da creare',
            required: true,
            schema: {
                "creator": "",
                "titolo": "",
                "descrizione": "",
                "tag": []
            }
        } 
   */
    addCommunity(res, req.body)
});

// Route per mostrare tutte le community in homepage
app.get('/community/home', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Community homepage" 
        #swagger.description = "Viene utilizzato per ottenere tutte le community che dovranno essere mostrate nella homepage"
    */
    try {
        // Chiamata alla funzione per ottenere tutte le community
        var community = await getAllCommunity();

        // Verifica se ci sono community e invia la risposta JSON
        if (community) {
            res.status(200).json(community);
        } else {
            // Se non ci sono community, restituisci uno stato 404 con un messaggio appropriato
            res.status(404).json({ message: 'Community non trovate' });
        }
    } catch (error) {
        // Gestione degli errori durante l'esecuzione della query o la connessione al database
        res.status(500).send(`Errore generico: ${error}`)
    }
});


// Restituisce le informazioni della community con l'ID specificato
app.get('/community/:id', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Community dato il suo id" 
        #swagger.description = "Ritorna le informazioni di una specifica comunity"
    */
    try {
        const id = req.params.id;   //id playlist
        const pwmClient = await new mongoClient(uri).connect();

        // Esegui la query per ottenere la community con questo id 
        const community = await pwmClient.db("Spotify").collection('community')
            .findOne({ "_id": new ObjectId(id) });

        var nMembri = 0;
        // Verifica se la community è stata trovata oppure no
        if (community) {
            //a questo punto restituiamo anche il numero di membri della community che corrisponde alla lenght dell'array membri
            //controllo che il campo membri esiste nella community in mongoDB (non esisterà in caso nessuno abbia mai seguito quella community)
            if(community.membri != undefined){
                nMembri = community.membri.length;
            }
            
            res.json({ community: community, nMembri: nMembri });
        } else {
            // Se la community non è stata trovata allora:
            res.status(404).json({ error: "Nessuna community trovata " });
        }
    } catch (error) {
        // Gestione degli errori durante l'esecuzione della query o la connessione al database
        console.error('Errore durante il recupero della community:', error);
        res.status(500).json({ error: "Errore generico" });
    }
});


// Aggiornamento di una community dato l'ID della community (modificaCommunity.js)
app.put('/community/:id/update', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Aggiornamento community" 
        #swagger.description = "Aggiornamento di una community dato l\'id"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Informazioni community da aggiornare (attenzione che i campi vuoti sovrascrivono i dati nel database)',
            required: true,
            schema: {
                "titolo": "",
                "descrizione": "",
                "tag": [],
                "membri": []
            }
        } 
   */
    updateCommunity(res, req.params.id, req.body)
});


// Aggiungiamo l'utente all'interno dell'array che contiene gli utenti che fanno parte di una community
app.put('/entraCommunity/:communityId', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["400"]
        #swagger.responses["500"]
        #swagger.summary = "Entrare in una community" 
        #swagger.description = "Aggiungiamo l\'utente all\'interno dell\'array che contiene gli utenti che fanno parte di una community dato l\'id dell\'utente e della community"
        #swagger.parameters['object'] = {
            in: 'body',
            description: 'Id dell\'utente che vuole entrare nella community',
            required: true,
            schema: {
                "membri": ""
            }
        } 
   */
    entraCommunity(res, req.params.communityId, req.body);
});


// Permette all'utente con l'ID specificato di abbandonare la community con l'ID specificato
app.delete('/community/:userId/:communityId/abbandona', function (req, res) {
    /*
        #swagger.responses["200"]
        #swagger.responses["201"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Abbandono community" 
        #swagger.description = "Rimuove un utente tra i memebri di una community"
    */
    abbandonaCommunity(res, req.params.userId, req.params.communityId)
});


// Route per ottenere community create o seguite dall'utente specificato
app.get('/community/:id/info', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["200"]
        #swagger.responses["404"]
        #swagger.summary = "Ottieni community create o seguite da un utente" 
        #swagger.description = "Viene utilizzata per ottenere tutte le community che sono state create o seguite da un utente"
    */

    // Estrae l'ID dell'utente dalla richiesta
    const userId = req.params.id;

    try {
        // Chiamata alla funzione per ottenere le community create o seguite dall'utente specificato
        var community = await getCommunityUser(userId); //Funzione che mi restituisce i campi titolo e descrizione delle community create o seguite dall'utente

        // Verifica se ci sono community e invia la risposta JSON
        if (community) {
            res.status(200).json(community);
        } else {
            // Se non ci sono community, restituisci uno stato 404 con un messaggio appropriato
            res.status(404).json({ message: 'Community non trovate' });
        }
    } catch (error) {
        // Gestione degli errori durante l'esecuzione della funzione
        res.status(500).send(`Errore generico: ${error}`)
    }
});


// Route che dato l'id della community ti dice se l'utente partecipa alla community così si può nascondere il bottone segui 
app.get('/community/appartiene/:idCommunity/:idUtente', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["200"]
        #swagger.responses["201"]
        #swagger.responses["404"]
        #swagger.summary = "Dato un id verifichiamo se l'utente x appartiene alla community" 
        #swagger.description = "Ritorna 200 se l'utente è già dentro la community, 201 altrimenti"
    */
   appartieneCommunity(res, req.params.idUtente, req.params.idCommunity)
});


// Verifica se l'utente con l'ID specificato è il creator della community con l'ID specificato
app.get('/community/:idUtente/:idCommunity/verificaCreator', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["201"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Verifica proprietario playlist" 
        #swagger.description = "Viene utilizzata per verificare se una playlist pubblicata nella community può essere rimossa o meno (potrà essere modificata solo dal vero creator)"
   */
    verificaCreatorCommunity(res, req.params.idUtente, req.params.idCommunity)
});


// Aggiunge una playlist alla community
app.put('/community/aggiungiPlaylist/:idPlaylist/:idCommunity', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["201"]
        #swagger.responses["200"]
        #swagger.summary = "Aggiunge una playlist alla community" 
        #swagger.description = "Dato l\'id di una playlist, la aggiunge in una community"
    */
    verifyPlaylistCommunity(res, req.params.idPlaylist, req.params.idCommunity)
});


// Restituisce un array contenente tutte le playlist di una community
app.get('/mostraPlaylistCommunity/:id', async (req, res) => {
    /* 
        #swagger.responses["500"]
        #swagger.responses["200"]
        #swagger.summary = "Playlist appartenenenti a una community" 
        #swagger.description = "Viene utilizzato per restituire tutte le playlist di una specifica community"
    */

    // Estrae l'ID della community dalla richiesta
    const id = req.params.id;

    // Variabile per memorizzare il client della connessione al database
    let pwmClient;

    try {
        // Connessione al database MongoDB
        pwmClient = await new mongoClient(uri).connect();

        // Esecuzione della query per ottenere le playlist della community specificata
        const result = await pwmClient.db("Spotify").collection('community')
            .findOne({ "_id": new ObjectId(id) }, { projection: { playlists: 1, _id: 0 } }); // L'utilizzo di 'projection' ci permette di restituire solo il campo playlists

        if (result && result.playlists) {
            // Se il documento esiste e contiene il campo playlists, invia l'array di playlist
            res.json(result.playlists);
        } else {
            // Se il documento non esiste o non contiene il campo playlists, invia un array vuoto
            res.json([]);
        }
    } catch (error) {
        // Gestione degli errori durante l'esecuzione della query o la connessione al database
        res.status(500).json({ error: "Errore generico" });
    } finally {
        // Chiusura della connessione al database nel blocco finally per garantire l'esecuzione
        if (pwmClient) {
            await pwmClient.close();
        }
    }
});


// Rimuove la playlist con l'ID specificato dalla community con l'ID specificato
app.delete('/community/rimuoviPlaylist/:playlistId/:communityId', function (req, res) {
    /* 
        #swagger.responses["200"]
        #swagger.responses["404"]
        #swagger.responses["500"]
        #swagger.summary = "Cancellazione playlist di una community" 
        #swagger.description = "Dato l'id della playlist e l'id della community in cui c'è, la si elimina (solo se creator community o creator playlist)"
    */
    deletePlaylistCommunity(res, req.params.playlistId, req.params.communityId)
});


// Cancella la community specificata
app.delete('/community/:id', function (req, res) {
    /* 
        #swagger.responses["500"]
        #swagger.responses["404"]
        #swagger.responses["200"]
        #swagger.summary = "Cancellazione di una community" 
        #swagger.description = "Cancellazione di una community dato il suo id"
    */
    deleteCommunity(res, req.params.id)
});

        /*--------------------------FUNZIONI----------------------------*/
//Funzione utilizzata per criptare la password degli utenti
function hash(input) {
    return crypto.createHash('md5').update(input).digest('hex');
}

        /*--------------------------FUNZIONI PER LA GESTIONE DELL'UTENTE----------------------------*/
// Funzione asincrona per aggiungere un nuovo utente al database (in seguito alla registrazione)
async function addUser(res, utente) {
    try {
        // Verifica se i campi obbligatori sono stati forniti e non sono vuoti
        if (utente.nome === '' || utente.nome === undefined) {
            res.status(400).json({ error: "Manca il nome" });
            return;
        }

        if (utente.cognome === '' || utente.cognome === undefined) {
            res.status(400).json({ error: "Manca il cognome" });
            return;
        }

        if (utente.username === '' || utente.username === undefined) {
            res.status(400).json({ error: "Manca lo username" });
            return;
        }

        if (utente.email === '' || utente.email === undefined) {
            res.status(400).json({ error: "Manca l\'email" });
            return;
        }

        if (utente.password === '' || utente.password === undefined) {
            res.status(400).json({ error: "Manca la password" });
            return;
        } else if (utente.password.length < 8) {
            res.status(400).json({ error: "La password è troppo corta" });
            return;
        } else if (!/[0-9]/.test(utente.password)) {
            res.status(400).json({ error: "La password deve contenere almeno un numero" });
            return;
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(utente.password)) {
            res.status(400).json({ error: "La password deve contenere almeno un carattere speciale" });
            return;
        }

        // Cifratura della password prima di salvarla nel database
        utente.password = hash(utente.password);
    
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();                                          

        // Verifica se esiste già un utente con la stessa email o username
        let controlloEmail = { "email": utente.email }
        let controlloUsername = { "username": utente.username }

        var verificaEmail = await pwmClient.db("Spotify")
        .collection('utenti')
        .findOne(controlloEmail);

        var verificaUsername = await pwmClient.db("Spotify")
        .collection('utenti')
        .findOne(controlloUsername);
        
        // Se non esistono utenti con la stessa email o username, inserisce il nuovo utente nel database
        if (verificaEmail == null && verificaUsername == null) {
            var items = await pwmClient.db("Spotify").collection('utenti').insertOne(utente)
            res.status(200).json({ message: "Utente aggiunto con successo", items });
        } else {
            // Altrimenti restituisce un errore indicando quale campo è duplicato
            if (verificaEmail) {
                res.status(401).json({ error: "Esiste già un utente con la stessa email" });
            } else if (verificaUsername) {
                res.status(401).json({ error: "Esiste già un utente con lo stesso username" });
            }
        }
    } catch (e) {
        // Gestione degli errori
        if (e.code === 11000) {
            res.status(400).json({ error: "Utente già presente" });
        } else {
            res.status(500).json({ error: `Errore generico: ${e.message || e}` });
        }
    }
}


// Restituisce gli artisti e i generi preferiti dell'utente con l'ID specificato
async function getPreferitiUtente(id) {
    // Connessione al client MongoDB
    var pwmClient = await new mongoClient(uri).connect();

    try {
        // Ricerca dell'utente nel database MongoDB
        var user = await pwmClient.db("Spotify").collection('utenti')
            .find({ "_id": new ObjectId(id) })
            .project({ "artisti": 1, "preferenze_musicali": 1 })
            .toArray();
        
            // Se l'utente viene trovato, restituisci i suoi preferiti
            if (user) {
                return user;
            } else {
                // Se l'utente non viene trovato, restituisci null
                return null;
            }
    } catch (error) {
        // Gestione degli errori: invia una risposta 500 e restituisce null
        res.status(500).send(`Errore generico: ${e}`)
        return null;
    } finally {
        // Chiusura della connessione al client MongoDB
        await pwmClient.close();
    }
}


// Permette di aggiungere un artista preferito all'utente con l'ID specificato
async function addArtista(res, id, artistaParam) {
    try {
        // Verifica se l'oggetto ottenuto è undefined o vuoto
        if (artistaParam.artisti == undefined || artistaParam.artisti === '') {
            return res.status(400).json({ success: false, message: "Artista da aggiungere mancante" });
        }

        // Creazione dell'oggetto filtro per la ricerca dell'utente nel database
        var filter = { "_id": new ObjectId(id) };

        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Oggetto di aggiornamento per aggiungere l'artista agli artisti preferiti dell'utente
        var Art = {
            $addToSet: artistaParam
        }

        // Aggiornamento dell'array degli artisti preferiti dell'utente
        var result = await pwmClient.db("Spotify")
            .collection('utenti')
            .updateOne(filter, Art)

        // Verifica se l'artista è stato aggiunto con successo
        if (result.modifiedCount === 0) {
            // Se l'utente non è stato trovato, restituisce uno stato 404
            return res.status(404).json({ success: false, message: "Utente non trovato" });
        } else {
            // Altrimenti, l'artista è stato aggiunto con successo
            return res.status(200).json({ success: true, message: "Artista aggiunto" });
        }

    } catch (e) {
        // Gestione degli errori
        if (e.code == 11000) { // Codice di errore 11000: duplicazione di chiave unica in MongoDB
            return res.status(400).json({ success: false, message: "Artista già presente" });
        } else {
            return res.status(500).json({ success: false, message: "Errore generico" });
        }
    };
}


// Permette di aggiungere un genere musicale preferito all'utente con l'ID specificato
async function addGenere(res, id, genereParam) {
    try {
        // Verifica se il genere da aggiungere è vuoto
        if (genereParam.preferenze_musicali === '') {
            return res.status(400).json({ success: false, message: 'Genere da aggiungere mancante' });
        }

        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Creazione dell'oggetto filtro per la ricerca dell'utente nel database
        var filter = { "_id": new ObjectId(id) };

        // Oggetto di aggiornamento per aggiungere il genere musicale ai generi preferiti dell'utente
        var Gen = {
            $addToSet: genereParam
        }

        // Aggiornamento dell'array dei generi preferiti dell'utente nel database
        var result = await pwmClient.db("Spotify")
            .collection('utenti')
            .updateOne(filter, Gen);

        // Verifica se il genere è stato aggiunto con successo
        if (result.modifiedCount === 0) {
            // Se il genere è già presente nei preferiti dell'utente, restituisce uno stato 400
            return res.status(400).json({ success: false, message: "Genere già presente" });
        } else {
            // Altrimenti, il genere è stato aggiunto con successo
            return res.status(200).json({ success: true, message: "Genere aggiunto" });
        }

    } catch (e) {
        // Gestione degli errori
        if (e.code == 11000) { // Codice di errore 11000: duplicazione di chiave unica in MongoDB
            return res.status(400).json({ success: false, message: "Genere già presente" });
        }

        // Restituisce uno stato 500 e un messaggio di errore generico
        return res.status(500).json({ success: false, message: `Errore generico: ${e}` });
    };
}


// Permette di rimuovere un artista preferito dall'utente con l'ID specificato
async function removeArtista(res, id, artistaParam) {
    try {
        // Verifica se l'artista da rimuovere è vuoto o undefined
        if (artistaParam.artisti == undefined || artistaParam.artisti == "") {
            return res.status(400).json({ success: false, message: "Artista da rimuovere mancante" });
        }

        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Creazione dell'oggetto filtro per trovare l'utente nel database
        var filter = { "_id": new ObjectId(id) };
        
        // Oggetto di aggiornamento per rimuovere l'artista dagli artisti preferiti dell'utente
        var artista = {
            $pull: artistaParam
        };

        // Rimozione dell'artista dagli artisti preferiti dell'utente nel database
        var item = await pwmClient.db("Spotify")
            .collection('utenti')
            .updateOne(filter, artista)

        // Verifica se l'artista è stato rimosso con successo
        if (item.modifiedCount === 0) {
            // Se l'utente non viene trovato nel database, restituisce uno stato 404
            return res.status(404).json({ success: false, message: "Utente non trovato" });
        } else {
            // Altrimenti, l'artista è stato rimosso con successo
            return res.status(200).json({ success: true, message: "Artista rimosso" });
        }

    } catch (e) {
        // Gestione degli errori
        if (e.code === 11000) {
            // Se l'artista non è presente negli artisti preferiti dell'utente, restituisce uno stato 400
            return res.status(400).json({ success: false, message: "Artista non presente" });
        } else {
            // Restituisce uno stato 500 e un messaggio di errore generico
            return res.status(500).json({ success: false, message: "Errore generico" });
        }
    };
}


// Permette di rimuovere un genere musicale preferito dall'utente con l'ID specificato
async function removeGenere(res, id, genereParam) {
    try {
        // Verifica se il genere da rimuovere è vuoto o undefined
        if (genereParam.preferenze_musicali == undefined || genereParam.preferenze_musicali === "") {
            return res.status(400).json({ success: false, message: "Genere da rimuovere mancante" });
        }

        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Creazione dell'oggetto filtro per trovare l'utente nel database
        var filter = { "_id": new ObjectId(id) };

        // Oggetto di aggiornamento per rimuovere il genere dai generi preferiti dell'utente
        var Gen = {
            $pull: genereParam
        };

        // Rimozione del genere dai generi preferiti dell'utente nel database
        var item = await pwmClient.db("Spotify")
            .collection('utenti')
            .updateOne(filter, Gen);

        // Verifica se il genere è stato rimosso con successo
        if (item.modifiedCount === 0) {
            // Se l'utente non viene trovato nel database, restituisce uno stato 404
            return res.status(404).json({ success: false, message: "Utente non trovato" });
        } else {
            // Altrimenti, il genere è stato rimosso con successo
           return res.status(200).json({ success: true, message: "Genere rimosso" });
        }
    } catch (e) {
        // Gestione degli errori
        return res.status(500).json({ success: false, message: `Errore generico: ${e}` });
    };
}


// Funzione per ottenere le informazioni dell'utente con l'ID specificato
async function getUserInformation(userId) {    
    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Converti l'ID dell'utente in un oggetto ObjectId per effettuare la ricerca corretta
        const id = new ObjectId(userId);

        // Effettua la ricerca dell'utente nel database
        const user = await pwmClient.db("Spotify").collection('utenti')
            .find({ _id: id })
            .project({ "nome": 1, "cognome": 1, "username": 1, "email": 1 })
            .toArray();
        
        // Verifica se l'utente è stato trovato
        if (user.length > 0) {
            // Se l'utente è stato trovato, semplifica le informazioni dell'utente e restituiscile
            const simplifiedUser = {
                nome: user[0].nome,
                cognome: user[0].cognome,
                username: user[0].username,
                email: user[0].email
            };

            return simplifiedUser;
        } else {
            // Se l'utente non è stato trovato, restituisci null
            return null;
        }
    } catch (error) { 
        // Gestione degli errori durante la ricerca dell'utente nel database
        console.error('Errore durante la ricerca dell\'utente:', error);
        throw error; // Rilancia l'errore per la gestione nella route sopra 
    } finally {
        // Chiude la connessione con il database dopo aver completato la ricerca
        await pwmClient.close();
    }
}

// Funzione per aggiornare le informazioni di un utente nel database
async function updateUser(res, id, updatedPlaylist) {
    try {
        // Controlla se un campo obbligatorio è vuoto
        if (!updatedPlaylist.username || !updatedPlaylist.nome || !updatedPlaylist.cognome || !updatedPlaylist.email) {
            return res.status(400).json({ success: false, message: "Tutti i campi devono essere compilati" });
        }

        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect(); // Connessione al database

        // Trova l'utente con l'ID specificato
        var filter = { _id: new ObjectId(id) }; // Trova l'utente con l'id che gli è stato passato

        // Crea l'oggetto per aggiornare le informazioni dell'utente
        var updatedPlaylistToInsert = {
            $set: updatedPlaylist
        };

        // Esegue l'operazione di aggiornamento dell'utente nel database
        var item = await pwmClient.db("Spotify").collection('utenti').updateOne(filter, updatedPlaylistToInsert);
  
        // Verifica se la richiesta è stata ricevuta dal server e se l'aggiornamento è avvenuto con successo
        if (item.acknowledged && item.modifiedCount === 1) {
            res.status(200).json({ success: true, message: "Utente aggiornato con successo" });
        } else {
            res.status(404).json({ success: false, message: "Utente non trovato o non modificato, controlla i campi inseriti..." });
        }
    } catch (e) {
        // Gestione degli errori durante l'aggiornamento delle informazioni dell'utente
        res.status(500).json({ success: false, message: `Errore generico: ${e.message || e}` });
    }
}


// Funzione per aggiornare la password di un utente nel database
async function updatePassword(res, id, password) {
    // Controllo se la password vecchia inserita dall'utente è vuota
    if (password.vecchia == "") {
        return res.status(400).json({ success: false, message: "Password vecchia vuota!" });
    }

    // Cifriamo la vecchia password per confrontarla con quella contenuta nel database
    password.vecchia = hash(password.vecchia);

    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Creazione dell'oggetto filter per cercare l'utente con l'ID specificato e la password attuale corrispondente
        var filter = {
            $and: [ // Entrambe le condizioni devono essere rispettate per confermare la vecchia password
                { "_id": new ObjectId(id) },   
                { "password": password.vecchia }
            ]
        }

        // Ricerca dell'utente nel database con la password vecchia corrispondente
        var controlloUser = await pwmClient.db("Spotify") //Si apre la collezione utenti con dentro i documenti relativi agli utenti 
            .collection('utenti')
            .findOne(filter); //Tramite findOne si cerca l'utente filter all'interno del DB

        // Controllo se l'utente esiste e ha inserito correttamente la password vecchia
        if (controlloUser == null) {
            return res.status(400).json({ success: false, message: "Password attuale errata!" });
        } 

        if (password.nuova === '' || password.nuova === undefined) {
            res.status(400).json({ error: "Manca la password" });
            return;
        } else if (password.nuova.length < 8) {
            res.status(400).json({ error: "La password è troppo corta" });
            return;
        } else if (!/[0-9]/.test(password.nuova)) {
            res.status(400).json({ error: "La password deve contenere almeno un numero" });
            return;
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password.nuova)) {
            res.status(400).json({ error: "La password deve contenere almeno un carattere speciale" });
            return;
        }

        // Cifra la nuova password
        password.nuova = hash(password.nuova);

        // Aggiornamento della password nel database con la nuova password cifrata
        var newPass = {
            $set: { "password": password.nuova }
        }

        // Esecuzione dell'operazione di aggiornamento della password
        var item = await pwmClient.db("Spotify")
            .collection('utenti')
            .updateOne(filter, newPass)

        // Controlla se la richiesta è stata ricevuta dal server e se la modifica è avvenuta
        if (item.acknowledged && item.modifiedCount === 1) {
            res.status(200).json({ success: true, message: "Password aggiornata con successo" });
        } else {
            res.status(404).json({ success: false, message: "Password non aggiornata, controlla i campi inseriti..." });
        }
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).json({ success: false, message: `Errore generico: ${e}` });
    }
}


// Funzione per ottenere lo username dell'utente a partire dall'ID specificato
async function getUsernameById(res, userId) {
    try {
        // Verifica se l'ID utente è valido
        if (!userId) {
            res.status(400).json({ message: "ID utente mancante" });
            return;
        }

        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Converti l'ID in ObjectId per la ricerca
        const filter = { _id: new ObjectId(userId) };

        // Cerca l'utente per ID
        const user = await pwmClient.db("Spotify")
            .collection('utenti')
            .findOne(filter);

        // Verifica se l'utente è stato trovato
        if (user) {
            // Restituisce il nome utente se trovato
            res.status(200).json({ username: user.username });
        } else {
            // Restituisce un messaggio di errore se l'utente non è trovato
            res.status(404).json({ message: "Utente non trovato" });
        }
    } catch (error) {
        // Gestione degli errori interni del server
        console.error('Errore durante il recupero del nome utente:', error);
        res.status(500).json({ message: 'Errore interno del server' });
    }
}


// Funzione per eliminare un utente dal database
async function deleteUser(res, id) {
    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

                            // GESTIONE DELLE PLAYLIST
        // Cerca e ottieni tutte le playlist che contengono l'id utente da eliminare nel campo 'like'
        const likedPlaylistsToUpdate = await pwmClient.db("Spotify").collection('playlist').find({ like: id }).toArray();

        // Aggiorna ciascuna playlist trovata, rimuovendo l'id utente dal campo 'like'
        for (const likedPlaylist of likedPlaylistsToUpdate) {
            await pwmClient.db("Spotify").collection('playlist').updateOne(
                { _id: likedPlaylist._id },
                { $pull: { like: id } }
            );
        }

        // Cerca e ottieni tutte le playlist create dall'utente
        const userPlaylists = await pwmClient.db("Spotify").collection('playlist').find({ creator: id }).toArray();
        
        // Salva gli ID delle playlist in un array
        const playlistIds = userPlaylists.map(playlist => playlist._id.toString());

        // Elimina tutte le playlist create dall'utente
        await pwmClient.db("Spotify").collection('playlist').deleteMany({ creator: id });

        // console.log('ID delle playlist eliminate:', JSON.stringify(playlistIds));


                        // GESTIONE DELLE COMMUNITY
        // Cerca e ottieni tutte le community che contengono le playlist create dall'utente
        const communitiesContainingUserPlaylists = await pwmClient.db("Spotify").collection('community').find({ playlists: { $in: playlistIds } }).toArray();

        // console.log('Tutte le community in cui è presente una delle playlist contenute in playlistIds:', JSON.stringify(communitiesContainingUserPlaylists));

        // Elimina le playlist specificate dal campo playlists di ciascuna community trovata
        for (const community of communitiesContainingUserPlaylists) {
            // console.log('Community in cui è presente una delle playlist:', JSON.stringify(community._id));

            await pwmClient.db("Spotify").collection('community').updateOne(
                { _id: community._id },
                { $pull: { playlists: { $in: playlistIds } } }
            );
        }
        
        // Cerca e ottieni tutte le community che contengono l'id utente da eliminare nel campo 'membri'
        const followCommunityToUpdate = await pwmClient.db("Spotify").collection('community').find({ membri: id }).toArray();

        // Aggiorna ciascuna community trovata, rimuovendo l'id utente dal campo 'membri'
        for (const followCommunity of followCommunityToUpdate) {
            await pwmClient.db("Spotify").collection('community').updateOne(
                { _id: followCommunity._id },
                { $pull: { membri: id } }
            );
        }

        // Elimina tutte le community create dall'utente
        await pwmClient.db("Spotify").collection('community').deleteMany({ creator: id });

        // Ora possiamo eliminare l'utente dal documento degli utenti
        var items = await pwmClient.db("Spotify").collection('utenti').deleteOne({ _id: new ObjectId(id) });

        if (items.deletedCount > 0) {
            // Se è stato cancellato almeno un elemento, restituisco OK (status 200)
            res.status(200).json({ message: "Utente eliminato con successo" });
        } else {
            // Se non è stato trovato l'utente con l'ID specificato, restituisco Not Found (status 404)
            res.status(404).json({ error: "Utente non trovato" });
        }
    } catch (e) {
        // Se si verifica un errore generico, restituisci Internal Server Error (status 500)
        console.error(`Errore generico: ${e.message || e}`);
        res.status(500).json({ error: "Errore generico durante l'eliminazione dell'utente" });
    }
}
        /*--------------------------FUNZIONI PER LA GESTIONE DELLE PLAYLIST----------------------------*/
// Funzione che permette di creare una playlist per un utente
async function addPlaylist(res, playlist) {
    try {
        // Validazione del titolo
        if (!playlist.titolo) {
            res.status(400).send("Errore: Il campo 'titolo' è obbligatorio.");
            return;
        }

        // Validazione della descrizione
        if (!playlist.descrizione) {
            res.status(400).send("Errore: Il campo 'descrizione' è obbligatorio.");
            return;
        }

        // Validazione dei tag
        if (!playlist.tag || playlist.tag.length === 0 || playlist.tag.some(tag => !tag || tag === "")) {
            res.status(400).send("Errore: Inserire almeno un tag valido.");
            return;
        }

        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();

        try {
            // Inserimento della playlist nella collezione 'playlist'
            var items = await pwmClient.db("Spotify").collection('playlist').insertOne(playlist);

            // Invio della risposta JSON
            res.json(items);
        } finally {
            // Chiusura della connessione al database
            await pwmClient.close();
        }
    } catch (e) {
        res.status(500).send('Errore durante l\'elaborazione della richiesta.');
    }
}


// Aggiunge una canzone all'interno di una playlist
async function addSong(res, id, canzone) {
    try {
        // Connessione al database MongoDB
        const pwmClient = await new mongoClient(uri).connect();

        // Creazione del filtro per individuare la playlist specifica
        const filter = { "_id": new ObjectId(id) };

        // Verifica se la canzone da aggiungere è valida
        if (!canzone.canzoni || canzone.canzoni === "") {
            res.status(400).json({ error: "Manca la canzone da aggiungere" });
            return;
        }

        // Operazione di aggiunta della canzone alla playlist
        const updateOperation = {
            $addToSet: canzone
        };

        // Esecuzione dell'operazione di aggiornamento
        const result = await pwmClient.db("Spotify")
            .collection('playlist')
            .updateOne(filter, updateOperation);

        // Verifica del risultato dell'operazione
        if (result.modifiedCount === 0) {
            res.status(400).json({ error: "Canzone già presente nella playlist" });
        } else {
            res.status(200).json({ success: true, message: "Canzone aggiunta alla playlist" });
        }
    } catch (error) {
        // Gestione degli errori durante le operazioni di aggiunta
        if (error.code === 11000) {
            res.status(400).json({ error: "Canzone già presente" });
        } else {
            res.status(500).json({ error: `Errore generico: ${error.message}` });
        }
    }
}


// Funzione utilizzata per aggiungere una canzone preferita nella playlist preferita di un utente
async function addFavourites(res, id, canzone) {
    try {
        // Verifica se l'oggetto della canzone è definito e non vuoto
        if (!canzone) {
            return res.status(400).json({ success: false, message: "Canzone da aggiungere mancante" });
        }

        // Creazione dell'oggetto filtro da utilizzare nella query di ricerca
        var filter = { "_id": new ObjectId(id) };
        
        // Connessione al DB
        var pwmClient = await new mongoClient(uri).connect();

        // La variabile song ci serve per aggiungere un elemento a un array all'interno del documento
        var song = {
            $addToSet: canzone
        };

        // Aggiorna l'array delle canzoni preferite dell'utente
        var result = await pwmClient.db("Spotify")
            .collection('utenti')
            .updateOne(filter, song);

        // Se il valore di result.modifiedCount fosse 0, l'utente non è stato trovato
        if (result.modifiedCount === 0) {
            return res.status(404).json({ success: false, message: "Canzone già presente nelle preferite" });
        } else {
            // Altrimenti, l'utente è stato trovato ed è stata aggiunta la canzone alle preferite
            return res.status(200).json({ success: true, message: "Canzone aggiunta alle preferite" });
        }
    } catch (e) {
        // Questo blocco gestisce gli errori che possono verificarsi durante il processo
        if (e.code === 11000) {
            // Il codice di errore 11000 è associato ad un errore di duplicazione di chiave unica in MongoDB
            return res.status(400).json({ success: false, message: "Canzone già presente nelle preferite" });
        } else {
            // Altri errori generici
            return res.status(500).json({ success: false, message: "Errore durante l'aggiunta della canzone alle preferite" });
        }
    }
}


// Funzione per rimuovere una canzone dalla playlist preferiti di un utente
async function removeFavourites(res, id, canzone) {
    try {
        // Controlla se la canzone da rimuovere è presente
        if (!canzone) {
            // Risponde con un errore 400 se la canzone non è presente
            return res.status(400).json({ success: false, message: "Canzone da rimuovere mancante" });
        }

        // Crea una connessione al client MongoDB usando l'URI specificato
        var pwmClient = await new mongoClient(uri).connect();

        // Crea un filtro per trovare l'utente tramite il suo ID
        var filter = { "_id": new ObjectId(id) };

        // Definisce l'operazione di rimozione della canzone dalla lista dei preferiti
        var song = {
            $pull: canzone
        };

        // Esegue l'operazione di aggiornamento nel database
        var item = await pwmClient.db("Spotify")
            .collection('utenti')
            .updateOne(filter, song);

        // Controlla se la canzone è stata effettivamente rimossa
        if (item.modifiedCount === 0) {
            // Risponde con un errore 404 se l'utente non è stato trovato o la canzone non era presente
            return res.status(404).json({ success: false, message: "Utente non trovato" });
        } else {
            // Risponde con successo se la canzone è stata rimossa
           return res.status(200).json({ success: true, message: "Genere rimosso" });
        }

    } catch (e) {
        // Gestisce gli errori generici rispondendo con un errore 500
        return res.status(500).json({ success: false, message: `Errore generico: ${e}` });
    };
}


// Funzione per controllare se una canzone è presente nei preferiti di un utente
async function controlloPreferita(req, res) {
    try {
        // Estrai l'ID dell'utente e l'ID della canzone dalla richiesta
        const idUtente = req.params.id;
        const idCanzone = req.params.idCanzone;

        // Verifica se l'ID della canzone è valido
        if (!idCanzone) {
            // Se l'ID della canzone non è presente, restituisce un errore 400 con un messaggio
            return res.status(400).json({ success: false, message: "ID Canzone mancante" });
        }

        // Connessione al database MongoDB
        const pwmClient = await new mongoClient(uri).connect();

        // Ricerca della canzone nei preferiti dell'utente
        const result = await pwmClient.db("Spotify")
            .collection('utenti')
            .findOne({ "_id": new ObjectId(idUtente), "preferiti": idCanzone });

        // Restituisce uno stato positivo se la canzone è presente nei preferiti, altrimenti negativo
        if (result !== null) {
            // Se la canzone è trovata nei preferiti dell'utente, restituisce isPreferita: true
            return res.status(200).json({ isPreferita: true });
        } else {
            // Se la canzone non è trovata nei preferiti dell'utente, restituisce isPreferita: false
            return res.status(200).json({ isPreferita: false });
        }
    } catch (error) {
        // Gestione degli errori durante la verifica della canzone nei preferiti
        return res.status(500).json({ success: false, message: 'Errore durante la verifica della canzone nei preferiti' });
    }
}


// Rimuove una canzone da una playlist
async function removeSong(res, song, playlist) {
    try {
        // Validazione della presenza della canzone
        if (!song) {
            // Se la canzone è mancante, restituisci una risposta di errore con stato 400
            res.status(400).send("Specifica la canzone che vuoi rimuovere");
            return;
        }

        // Connessione al database
        const pwmClient = await new mongoClient(uri).connect();

        try {
            // Creazione del filtro per individuare la playlist specifica
            const filter = {
                "_id": new ObjectId(playlist)
            };

            // Operazione di rimozione della canzone dalla playlist
            const updateOperation = {
                $pull: { canzoni: song }
            };

            // Esecuzione dell'operazione di aggiornamento
            const result = await pwmClient.db("Spotify")
                .collection('playlist')
                .updateOne(filter, updateOperation);

            // Verifica se la canzone è stata trovata e rimossa correttamente
            if (result.matchedCount > 0 && result.modifiedCount > 0) {
                // Se la canzone è stata trovata e rimossa con successo, invia una risposta JSON di successo
                res.json({ success: true, message: "Canzone rimossa con successo" });
            } else {
                // Se la canzone non è stata trovata nella playlist, restituisci una risposta di errore con stato 404
                res.status(404).json({ error: "Canzone non trovata nella playlist" });
            }
        } catch (error) {
            // Gestione degli errori durante le operazioni di aggiornamento
            res.status(500).json({ error: "Errore durante l'aggiornamento della playlist" });
        }
    } catch (error) {
        // Gestione degli errori durante la connessione al database
        res.status(500).json({ error: "Errore durante la connessione al database" });
    }
}


// Rimuove una canzone dalla playlist preferiti
async function removeFavouriteSong(res, song, user) {
    try {
        // Validazione della presenza della canzone
        if (!song) {
            // Se la canzone è mancante, restituisci una risposta di errore con stato 400
            res.status(400).json({ error: "Specifica la canzone che vuoi rimuovere" });
            return;
        }

        // Connessione al database
        const pwmClient = await new mongoClient(uri).connect();

        try {
            // Creazione del filtro per individuare la playlist specifica
            const filter = {
                "_id": new ObjectId(user)
            };

            // Operazione di rimozione della canzone dalla playlist
            const updateOperation = {
                $pull: { preferiti: song }
            };

            // Esecuzione dell'operazione di aggiornamento
            const result = await pwmClient.db("Spotify")
                .collection('utenti')
                .updateOne(filter, updateOperation);

            // Verifica se la canzone è stata trovata e rimossa correttamente
            if (result.matchedCount > 0 && result.modifiedCount > 0) {
                // Se la canzone è stata trovata e rimossa con successo, invia una risposta JSON di successo
                res.status(200).json({ success: true, message: "Canzone rimossa con successo" });
            } else {
                // Se la canzone non è stata trovata nella playlist, restituisci una risposta di errore con stato 404
                res.status(404).json({ error: "Canzone non trovata nella playlist" });
            }
        } catch (error) {
            // Gestione degli errori durante le operazioni di aggiornamento
            console.error("Errore durante l'aggiornamento della playlist:", error);
            res.status(500).json({ error: "Errore durante l'aggiornamento della playlist" });
        }
    } catch (error) {
        // Gestione degli errori durante la connessione al database
        console.error("Errore durante la connessione al database:", error);
        res.status(500).json({ error: "Errore durante la connessione al database" });
    }
}


// Funzione che mi permette di ottenere le informazioni della playlist contenute nel DB
async function getPlaylistInformation(playlistId) {    
    try {
        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();

        // Converti l'ID in un oggetto ObjectId per poter effettuare la ricerca in modo corretto
        const id = new ObjectId(playlistId);

        // Effettua la ricerca della playlist all'interno del DB
        const playlist = await pwmClient.db("Spotify").collection('playlist')
            .find({ _id: id })
            .project({ "_id": 1, "creator": 1, "titolo": 1, "descrizione": 1, "tag": 1, "pubblica": 1, "canzoni": 1 })
            .toArray();

        // Verifica se la playlist è stata trovata
        if (playlist.length > 0) {
            // Creazione di un oggetto semplificato per le informazioni della playlist
            const simplifiedPlaylist = {
                id: playlist[0]._id,
                creator: playlist[0].creator,
                titolo: playlist[0].titolo,
                descrizione: playlist[0].descrizione,
                tag: playlist[0].tag,
                pubblica: playlist[0].pubblica,
                canzoni: playlist[0].canzoni
            };
            
            // Restituzione delle informazioni della playlist
            return simplifiedPlaylist;
        } else {
            // Restituzione di null nel caso in cui la playlist non sia stata trovata
            return null;
        }
    } catch (error) { 
        // Gestione degli errori durante la ricerca della playlist
        console.error('Errore durante la ricerca della playlist:', error);
        throw error; // Rilancia l'errore per la gestione più ampia sopra 
    }
}


// Funzione per aggiornare i campi della playlist
async function updatePlaylist(res, id, updatedPlaylist) {
    // Variabile per verificare se la playlist è diventata privata
    var verificaPrivato;

    try {
        // Controllo se il campo titolo è presente
        if(!updatedPlaylist.titolo) {
            return res.status(400).json({ success: false, message: "Manca il campo titolo" });
        }

        // Controllo se il campo descrizione è presente
        if(!updatedPlaylist.descrizione) {
            return res.status(400).json({ success: false, message: "Manca il campo descrizione" });
        }

        // Controllo se il campo tag è presente
        if(!updatedPlaylist.tag) {
            return res.status(400).json({ success: false, message: "Manca il campo tag" });
        }

        // Se il campo pubblica è false, l'utente ha reso la playlist privata
        // In questo caso, dobbiamo eventualmente eliminare l'array seguiti
        if(updatedPlaylist.pubblica == false){
            verificaPrivato = true;
        }

        // Connessione al database
        const pwmClient = await new mongoClient(uri).connect(); // Connessione al database

        // Creazione del filtro per individuare la playlist specifica
        const filter = { _id: new ObjectId(id) }; // Converti l'ID in ObjectId

        // Preparazione dell'oggetto di aggiornamento
        const updatedPlaylistToInsert = {
            $set: updatedPlaylist
        };

        // Esecuzione dell'operazione di aggiornamento
        const item = await pwmClient.db("Spotify").collection('playlist').updateOne(filter, updatedPlaylistToInsert);

        // Controlla se la richiesta è stata ricevuta dal server e se la modifica è avvenuta
        if (item.acknowledged && item.modifiedCount === 1) {
            // Se la modifica è avvenuta, recupera la playlist aggiornata
            const updatedItem = await pwmClient.db("Spotify").collection('playlist').findOne(filter);

            if (updatedItem) {
                // Se la playlist è diventata privata, rimuovi l'array 'like'
                if (verificaPrivato) {
                    // Utilizziamo $unset per rimuovere l'array 'like' dal documento
                    const unsetLike = { $unset: { like: 1 } };
                    await pwmClient.db("Spotify").collection('playlist').updateOne(filter, unsetLike);
                }

                // Restituisce la risposta con la playlist aggiornata
                res.status(200).json({ success: true, message: "Playlist aggiornata con successo", updatedItem });
            } else {
                // Se la playlist non è trovata dopo l'aggiornamento, restituisce un errore 404
                res.status(404).json({ success: false, message: "Playlist non trovata dopo l'aggiornamento" });
            }
        } else {
            // Se la playlist non è stata trovata o modificata, restituisce un errore 404
            res.status(404).json({ success: false, message: "Playlist non trovata o non modificata, controlla i campi inseriti..." });
        }
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).json({ success: false, message: `Errore generico: ${e.message || e}` });
    }
}

// Funzione per verificare se una playlist appartiene a un utente specifico
async function verificaCreator(res, userId, playlistId){
    // Controlla se l'ID dell'utente è presente
    if (!userId) {
        // Restituisce un errore 404 se l'ID dell'utente non è presente
        res.status(404).send('L\'utente specificato non è presente');
        return;
    }

    // Controlla se l'ID della playlist è presente
    if (!playlistId) {
        // Restituisce un errore 404 se l'ID della playlist non è presente
        res.status(404).send('La playlist specificata non è presente');
        return;
    }

    try {
        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();

        // Creazione del filtro per individuare la playlist specifica
        const filter = {
            _id: new ObjectId(playlistId), // Converte l'ID della playlist in ObjectId
            creator: userId // Specifica che il creatore della playlist deve corrispondere all'ID dell'utente
        };

        // Ricerca della playlist nel database
        const playlist = await pwmClient
            .db("Spotify")
            .collection('playlist')
            .findOne(filter);
        
        // Verifica se la playlist è stata trovata
        if(playlist){
            // Restituisce una risposta di successo se la playlist appartiene all'utente
            res.status(200).send('La playlist appartiene al seguente utente');
        } else {
            // Restituisce una risposta se la playlist non appartiene all'utente
            res.status(201).send('La playlist NON appartiene al seguente utente');
        }
    } catch (e) {
        // Gestione degli errori durante l'operazione
        res.status(500).send(`Errore generico: ${e}`);
    }
}


// Funzione per verificare se l'utente segue una playlist pubblica
async function contaSeguiti(res, userId, playlistId) {
    // Controllo se l'ID della playlist è presente
    if (!playlistId) {
        // Restituisce un errore 404 se l'ID della playlist non è presente
        res.status(404).send('Playlist id is not present')
        return
    }

    try {
        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();

        // Creazione del filtro per individuare la playlist specifica
        const filter = {
            _id: new ObjectId(playlistId),
        };

        // Ricerca della playlist nel database
        const seguito = await pwmClient
            .db("Spotify")
            .collection('playlist')
            .findOne(filter);

        // Verifica se la playlist è stata trovata
        if (!seguito) {
            // Restituisce un errore 400 se la playlist non è stata trovata
            return res.status(400).send('Playlist non trovata');
        }
    
        var numeroSeguiti;

        // Controllo se il campo 'like' esiste nella playlist in MongoDB (non esisterà se nessuno ha mai seguito quella playlist)
        if(seguito.like != undefined){
            numeroSeguiti = seguito.like.length;
        }else{
            numeroSeguiti = 0;
        }

        // Controllo aggiuntivo per gestire il caso in cui la lunghezza di 'like' sia undefined
        if(numeroSeguiti === undefined) {
            numeroSeguiti = 0;
        }

        // Verifica se l'utente è il creatore della playlist
        if(seguito.creator === userId){
            // Se l'utente è il creatore della playlist, restituisce un codice 202 e un messaggio che indica il numero di follower
            return res.status(202).json({ success: true, message: "Numero di follower ottenuto", data: numeroSeguiti });; // In questo caso non si darà la possibilità di seguire la playlist 
        }

        // Restituisce un codice 200 e il numero di follower se l'utente non è il creatore della playlist
        return res.status(200).json({ success: true, message: "Numero di follower ottenuto", data: numeroSeguiti }); // L'utente può seguire la playlist (non è il creatore)
                 
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).send(`Errore generico: ${e}`)
    };
}


// Funzione per ottenere le informazioni dei preferiti dell'utente dal database
async function getPlaylistPreferiti(userId) {    
    try {
        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();
        
        // Converti l'ID in un oggetto ObjectId per poter effettuare la ricerca in modo corretto
        const id = new ObjectId(userId);

        // Effettua la ricerca dell'utente all'interno del DB
        const userCursor = await pwmClient.db("Spotify").collection('utenti')
            .find({ _id: id })
            .project({ "preferiti": 1 }); // Seleziona solo il campo 'preferiti'

        // Converti il cursore in un array effettivo
        const userArray = await userCursor.toArray();

        // Estrai l'array dei preferiti dalla struttura dell'utente
        const preferitiArray = userArray.length > 0 ? userArray[0].preferiti : [];

        // Creazione di un oggetto semplificato per le informazioni dei preferiti dell'utente
        const simplifiedUser = {
            preferiti: preferitiArray, // Array delle canzoni preferite
        };
        
        // Restituisce le informazioni dell'utente se trovato
        if (simplifiedUser) {
            // L'utente è stato trovato, quindi viene restituito per essere gestito nella route corrispondente
            return simplifiedUser;
        } else {
            // Restituisce null se l'utente non è stato trovato, gestendo l'errore 404 nella route corrispondente
            return null;
        }
    } catch (error) { 
        // Gestione degli errori durante la ricerca dell'utente
        console.error('Errore durante la ricerca dell\'utente:', error);
        throw error; // Rilancia l'errore per la gestione nella route sopra 
    } finally {
        // Alla fine della ricerca, chiude la connessione con il database
        await pwmClient.close();
    }
}


// Funzione che permette all'utente con l'ID specificato di importare la playlist con l'ID specificato
async function importaPlaylist(res, userId, playlistId ) {
    // Verifica se l'ID dell'utente è presente
    if (!userId) {
        // Se l'ID dell'utente non è presente, restituisce un errore 404
        res.status(404).send('L\'utente specificato non è presente');
        return;
    }

    // Verifica se l'ID della playlist è presente
    if (!playlistId) {
        // Se l'ID della playlist non è presente, restituisce un errore 404
        res.status(404).send('La playlist specificata non è presente');
        return;
    }

    try {
        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();

        // Filtro per individuare la playlist specifica
        const filter = {
            _id: new ObjectId(playlistId),
        };

        // Ottieni le informazioni della playlist specificata
        const playlist = await pwmClient
            .db("Spotify")
            .collection('playlist')
            .findOne(filter);

       // Crea un oggetto per la nuova playlist da importare
        var importedPlaylist = {
            creator: userId, // L'utente che importa la playlist
            titolo: playlist.titolo, // Titolo della playlist originale
            descrizione: playlist.descrizione, // Descrizione della playlist originale
            tag: playlist.tag, // Tag della playlist originale
            pubblica: false // Imposta la playlist come privata di default
        };

        // Aggiungi le canzoni alla nuova playlist se presenti nella playlist originale
        if (playlist.canzoni) {
            importedPlaylist.canzoni = playlist.canzoni;
        }

        // Inserisci la nuova playlist nella collezione 'playlist'
        var result = await pwmClient.db("Spotify").collection('playlist').insertOne(importedPlaylist);

        // Verifica se l'inserimento è avvenuto con successo
        if (result) {
            // Se è stato inserito almeno un elemento, restituisci una risposta 200 con un messaggio di successo
            res.status(200).send('Playlist inserita con successo');
        } else {
            // Altrimenti, restituisci una risposta 400 con un messaggio di errore
            res.status(400).send('Errore durante l\'inserimento della playlist');
        }
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).send(`Errore generico: ${e}`)
    }
}


// Funzione per verificare se l'utente segue una playlist pubblica
async function verificaSegui(res, userId, playlistId) {
    // Verifica se l'ID dell'utente è presente
    if (!userId) {
        // Se l'ID dell'utente non è presente, restituisce un errore 404
        res.status(404).send('UserID is not present')
        return
    }

    // Verifica se l'ID della playlist è presente
    if (!playlistId) {
        // Se l'ID della playlist non è presente, restituisce un errore 404
        res.status(404).send('Playlist id is not present')
        return
    }

    try {
        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();

        // Filtro per individuare la playlist specifica e controllare se l'utente segue la playlist
        const filter = {
            _id: new ObjectId(playlistId),
            like: userId // Controlla se l'ID dell'utente è presente nell'array 'like' della playlist
        };

        // Cerca la playlist con l'ID specificato e verifica se l'utente la segue
        const seguito = await pwmClient
            .db("Spotify")
            .collection('playlist')
            .findOne(filter);

        // Se la playlist non è trovata, significa che l'utente non segue la playlist
        if (!seguito) {
            // Restituisce un codice 201 per indicare che l'utente non è presente nell'array 'like' (non è un errore)
            return res.status(201).send('Utente non presente nel like array');
        } else {
            // Se la playlist è trovata, significa che l'utente segue la playlist
            return res.status(200).send("L'utente segue la playlist");
        }        
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).send(`Errore generico: ${e}`)
    };
}


// Funzione per aggiungere un like a una playlist (seguire la playlist)
async function addLike(res, playlistId, userId) {
    // Controllo se l'ID dell'utente è presente o se c'è stato un errore (l'ID è stato passato dentro l'oggetto userId sotto forma di nome "like")
    if (userId.like == undefined) {
        // Se l'ID dell'utente non è presente, restituisce un errore 400
        res.status(400).send("Manca l'id dell'utente, qualcosa è andato storto")
        return
    }

    try {
        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();
        
        // Filtro per individuare la playlist specifica
        var filter = { "_id": new ObjectId(playlistId) };

        // Aggiunta dell'ID dell'utente tra i seguaci della playlist
        var seguaci = { $addToSet: userId }; 

        // Aggiornamento della playlist con l'aggiunta del like
        var result = await pwmClient.db("Spotify")
            .collection('playlist')
            .updateOne(filter, seguaci);

        // Se non ci sono state modifiche, significa che l'utente stava già seguendo la playlist, quindi rimuove il like
        if (result.modifiedCount === 0) {
            // Se non ci sono state modifiche, chiama la funzione per rimuovere il like
            await removeLike(res, playlistId, userId);
            return;
        } else {
            // Se l'aggiunta del like è avvenuta con successo, restituisce un codice 200
            return res.status(200).send("Playlist seguita");
        }
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).send(`Errore generico: ${e}`)
    };
}

// Funzione per rimuovere un like da una playlist (smettere di seguire la playlist)
async function removeLike(res, playlistId, userId) {
    // Controllo se l'ID dell'utente è presente
    if (userId.like == undefined) {
        // Se l'ID dell'utente non è presente, restituisce un errore 400
        return res.status(400).send('UserID non è presente');
    }

    // Controllo se l'ID della playlist è presente
    if (playlistId == undefined) {
        // Se l'ID della playlist non è presente, restituisce un errore 400
        return res.status(400).send('Playlist non è presente');        
    }

    try {
        // Connessione al DB
        var pwmClient = await new mongoClient(uri).connect();

        // Filtro per individuare la playlist specifica e rimuovere l'ID dell'utente tra i seguaci della playlist
        var filter = { "_id": new ObjectId(playlistId) };
        var unlike = { $pull: userId };

        // Rimozione dell'ID dell'utente tra i seguaci della playlist
        var result = await pwmClient.db("Spotify")
            .collection('playlist')
            .updateOne(filter, unlike)

        // Se non ci sono state modifiche, significa che l'utente non stava seguendo la playlist
        if (result.modifiedCount === 0) {
            // Se non ci sono state modifiche, restituisce un errore 400
            return res.status(400).send("L'utente non segue la playlist");
        } else {
            // Se la rimozione del like è avvenuta con successo, restituisce un codice 201
            return res.status(201).send("Hai smesso di seguire la playlist");  //UTILIZZO IL CODICE 201 IN MODO TALE DA CAPIRE CHE HA SMESSO DI SEGUIRE LA PLAYLIST E POI POSSO TOGLIERE IL CUORE (il codice 200 invece viene inviato se segue la plyalist)
        }
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).send(`Errore generico: ${e}`)
    };
}


// Funzione per cancellare una playlist di un utente
async function deletePlaylist(res, playlist) {
    try {
        // Connessione al database
        const pwmClient = await new mongoClient(uri).connect();

        // Cerca e ottieni tutte le community che contengono l'id della playlist da eliminare nel campo 'playlists' (prima di eliminare per sempre la playlist)
        const communitiesPlaylist = await pwmClient.db("Spotify").collection('community').find({ playlists: playlist }).toArray();

        // Aggiorna ciascuna community trovata, rimuovendo l'id della playlist dal campo 'playlists'
        for (const community of communitiesPlaylist) {
            await pwmClient.db("Spotify").collection('community').updateOne(
                { _id: community._id },
                { $pull: { playlists: playlist } }
            );
        }

        // Creazione del filtro per individuare la playlist specifica
        const filter = { _id: new ObjectId(playlist) };

        // Operazione di cancellazione della playlist
        const result = await pwmClient.db("Spotify").collection('playlist').deleteOne(filter);

        // Verifica se la playlist è stata trovata e cancellata correttamente
        if (result.deletedCount > 0) {
            // Invio della risposta JSON di successo
            res.json({ success: true, message: "Playlist cancellata con successo" });
        } else {
            // Se la playlist non è stata trovata, restituisci una risposta di errore con stato 404
            res.status(404).json({ error: "Playlist non trovata" });
        }
    } catch (error) {
        // Gestione degli errori durante le operazioni di cancellazione
        console.error('Errore durante la cancellazione della playlist:', error);
        res.status(500).json({ error: "Errore durante la cancellazione della playlist" });
    }
}


/*--------------------------FUNZIONI PER LA GESTIONE DELLE COMMUNITY----------------------------*/
// Funzione per creare una nuova community
async function addCommunity(res, community) {
    try {
        // Validazione del titolo
        if (!community.titolo) {
            res.status(400).send("Errore: Il campo 'titolo' è obbligatorio.");
            return;
        }

        // Validazione della descrizione
        if (!community.descrizione) {
            res.status(400).send("Errore: Il campo 'descrizione' è obbligatorio.");
            return;
        }

        // Validazione dei tag
        if (!community.tag || community.tag.length === 0 || community.tag.some(tag => !tag || tag === "")) {
            res.status(400).send("Errore: Inserire almeno un tag valido.");
            return;
        }

        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();

        try {
            // Inserimento della playlist nella collezione 'community'
            var items = await pwmClient.db("Spotify").collection('community').insertOne(community);
            
            // Invio della risposta JSON
            res.json(items);
        } finally {
            // Chiusura della connessione al database
            await pwmClient.close();
        }
    } catch (e) {
        // Gestione degli errori durante l'elaborazione della richiesta
        res.status(500).send('Errore durante l\'elaborazione della richiesta.');
    }
}


// Funzione per aggiornare i campi della playlist
async function updateCommunity(res, id, updatedCommunity) {
    try {
        // Controllo se il campo "titolo" è presente nell'oggetto updatedCommunity
        if(!updatedCommunity.titolo) {
            return res.status(400).json({ success: false, message: "Manca il campo titolo" });
        }

        // Controllo se il campo "descrizione" è presente nell'oggetto updatedCommunity
        if(!updatedCommunity.descrizione) {
            return res.status(400).json({ success: false, message: "Manca il campo descrizione" });
        }

        // Controllo se il campo "tag" è presente nell'oggetto updatedCommunity
        if(!updatedCommunity.tag) {
            return res.status(400).json({ success: false, message: "Manca il campo tag" });
        }

        // Connessione al database MongoDB
        const pwmClient = await new mongoClient(uri).connect(); // Connessione al database

        // Creazione del filtro per individuare la community specifica
        const filter = { _id: new ObjectId(id) }; // Converti l'ID in ObjectId

        // Creazione dell'oggetto di aggiornamento
        const updatedCommunityToInsert = {
            $set: updatedCommunity
        };

        // Esecuzione dell'operazione di aggiornamento sulla collezione 'community'
        const item = await pwmClient.db("Spotify").collection('community').updateOne(filter, updatedCommunityToInsert);

        // Verifica se l'operazione di aggiornamento è avvenuta correttamente
        if (item.acknowledged && item.modifiedCount === 1) {
            // Se l'aggiornamento è avvenuto con successo, ottieni la community aggiornata
            const updatedItem = await pwmClient.db("Spotify").collection('community').findOne(filter);

            if (updatedItem) {
                // Restituisci una risposta JSON di successo con la community aggiornata
                res.status(200).json({ success: true, message: "Community aggiornata con successo", updatedItem });
            } else {
                // Se la community non è stata trovata dopo l'aggiornamento, restituisci una risposta di errore con stato 404
                res.status(404).json({ success: false, message: "Community non trovata dopo l'aggiornamento" });
            }
        } else {
            // Se la community non è stata trovata o non è stata modificata, restituisci una risposta di errore con stato 404
            res.status(404).json({ success: false, message: "Community non trovata o non modificata, controlla i campi inseriti..." });
        }
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).json({ success: false, message: `Errore generico: ${e.message || e}` });
    }
}


// Funzione che permette ad un utente di entrare in una community
async function entraCommunity(res, communityId, userId) {
    // Controllo se l'ID dell'utente è presente nell'oggetto userId
    if (userId.membri == undefined) {
        res.status(400).send("Manca l'id dell'utente, qualcosa è andato storto")
        return
    }

    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();
        
        // Creazione del filtro per individuare la community specifica
        var filter = { "_id": new ObjectId(communityId) };

        // Aggiunta dell'ID dell'utente tra i membri della community
        var partecipanti = { $addToSet: userId };

        // Esecuzione dell'operazione di aggiornamento sulla collezione 'community'
        var result = await pwmClient.db("Spotify")
            .collection('community')
            .updateOne(filter, partecipanti);
        
        // Verifica se la community è stata trovata e se l'utente è stato aggiunto correttamente
        if (result.modifiedCount != 0) {
            // Se l'utente è stato aggiunto con successo alla community, restituisci una risposta 200
            return res.status(200).send("Community seguita");
        } else {
            // Se la community non è stata trovata, restituisci una risposta 404
            return res.status(404).send("Community non trovata");
        }    
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).send(`Errore generico: ${e}`)
    };
}


// Funzione che permette ad un utente di abbandonare una community
async function abbandonaCommunity(res, userId, communityId) {
    // Verifica se l'ID dell'utente è presente
    if (!userId) {
        res.status(404).send("L'ID dell'utente non è presente");
        return;
    }

    // Verifica se l'ID della community è presente
    if (!communityId) {
        res.status(404).send("L'ID della community non è presente");
        return;
    }

    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Creazione del filtro per individuare la community specifica
        const filter = { _id: new ObjectId(communityId) };

        // Operazione di rimozione dell'utente dalla community
        const update = { $pull: { membri: userId } };

        // Esecuzione dell'operazione di aggiornamento sulla collezione 'community'
        const result = await pwmClient
            .db("Spotify")
            .collection('community')
            .updateOne(filter, update);

        // Verifica se l'utente è stato rimosso correttamente dalla community
        if (result.modifiedCount === 0) {
            // Se l'utente non è stato trovato nella community, restituisci una risposta 404
            res.status(404).send('Utente non presente nella community');
        } else {
            // Se l'utente è stato rimosso con successo dalla community, restituisci una risposta 200
            res.status(200).send('Utente rimosso dalla community');
        }
    } catch (e) {
        // Gestione degli errori generici
        res.status(500).send(`Errore generico: ${e}`);
    }
}


// Funzione per ottenere tutte le community presenti nel database
async function getAllCommunity() {
    try {
        // Connessione al database MongoDB
        pwmClient = await new mongoClient(uri).connect();

        // Effettua la ricerca di tutte le community all'interno del database senza alcun filtro
        const communities = await pwmClient.db("Spotify").collection('community')
            .find()
            .project({"_id": 1, "titolo": 1, "descrizione": 1, "tag": 1}) // Seleziona solo alcuni campi
            .toArray();

        // Restituisci l'array contenente tutte le community trovate nel database
        return communities;

    } catch (error) { 
        // Gestione degli errori durante la ricerca delle community
        console.error('Errore durante la ricerca delle community:', error);
        throw error; // Rilancia l'errore per la gestione più ampia sopra 
    } finally {
        // Chiudi la connessione al database quando hai finito, anche in caso di errore
        if (pwmClient) {
            await pwmClient.close();
        }
    }
}


// Funzione per ottenere le informazioni sulle community create o seguite dall'utente specificato
async function getCommunityUser(userId) {
    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Effettua la ricerca delle community all'interno del database
        const communities = await pwmClient.db("Spotify").collection('community')
            .find({ $or: [{ creator: userId }, { membri: userId }] })
            .project({"_id": 1, "titolo": 1, "descrizione": 1})
            .toArray();

        // Restituisci l'array di community trovate
        return communities;

    } catch (error) { 
        // Gestione degli errori durante la ricerca delle community
        console.error('Errore durante la ricerca delle community:', error);
        throw error; // Rilancia l'errore per la gestione più ampia sopra 
    } finally {
        // Chiudi la connessione al database quando hai finito, anche in caso di errore
        if (pwmClient) {
            await pwmClient.close();
        }
    }
}


// Funzione che verifica se l'utente è membro di una community
async function appartieneCommunity(res, userId, communityId) {
    // Controllo se l'ID dell'utente è presente
    if (!userId) {
        res.status(404).send('UserID is not present');
        return;
    }

    // Controllo se l'ID della community è presente
    if (!communityId) {
        res.status(404).send('Community id is not present');
        return;
    }

    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Filtro per cercare la community con l'ID specificato che ha l'utente come membro
        const filter = {
            _id: new ObjectId(communityId),
            membri: userId
        };

        // Cerca la community nel database
        const seguito = await pwmClient
            .db("Spotify")
            .collection('community')
            .findOne(filter);

        // Verifica se l'utente è membro della community
        if (seguito) {
            return res.status(200).send("L\'utente segue la community");
        } else {
            return res.status(201).send('Utente non segue la community'); // Codice 201 perché non è un errore, l'utente non segue la community
        }        
    } catch (e) {
        // Gestione degli errori
        res.status(500).send(`Errore generico: ${e}`)
    };
}


// Verifica se un utente è il creatore della community
async function verificaCreatorCommunity(res, userId, communityId) {
    // Controllo se l'ID dell'utente è presente
    if (!userId) {
        res.status(404).send('L\'utente specificato non è presente');
        return;
    }

    // Controllo se l'ID della community è presente
    if (!communityId) {
        res.status(404).send('La community specificata non è presente');
        return;
    }

    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Filtro per cercare la community con l'ID specificato che ha l'utente come creatore
        const filter = {
            _id: new ObjectId(communityId),
            creator: userId
        };

        // Cerca la community nel database
        const community = await pwmClient
            .db("Spotify")
            .collection('community')
            .findOne(filter);
        
        // Verifica se l'utente è il creatore della community
        if(community){
            res.status(200).send('La community appartiene al seguente utente');
        } else {
            res.status(201).send('La community NON appartiene al seguente utente');
        }
    } catch (e) {
        // Gestione degli errori
        res.status(500).send(`Errore generico: ${e}`)
    }
}


// Verifica se una playlist è già presente nella community e la aggiunge se non lo è
async function verifyPlaylistCommunity(res, playlistId, communityId) {
    // Controllo se l'ID della community è presente
    if (!communityId) {
        res.status(404).send("L'ID della community non è presente");
        return;
    }

    // Controllo se l'ID della playlist è presente
    if (!playlistId) {
        res.status(404).send("L'ID della playlist non è presente");
        return;
    }

    try {
        // Connessione al database MongoDB
        var pwmClient = await new mongoClient(uri).connect();

        // Filtro per cercare la community con l'ID specificato che contiene già la playlist specificata
        const filter = {
            $and: [
                { "_id": new ObjectId(communityId) },
                { "playlists": playlistId }
            ]
        }

        // Cerca la community nel database
        const result = await pwmClient.db("Spotify")
            .collection('community')
            .findOne(filter);

        // Se la playlist non è presente nella community, la aggiunge
        if (result == null) {
            // Aspetta il risultato di addPlaylistCommunity
            const addResult = await addPlaylistCommunity(communityId, playlistId);
            
            // Gestisce la risposta in base al risultato di addPlaylistCommunity
            res.status(addResult.status).send(addResult.message);
        } else {
            res.status(201).send("La playlist è già presente nella community");
        }
    } catch (e) {
        // Gestione degli errori
        res.status(500).send(`Errore generico: ${e}`);
    }
}


// Aggiunge una playlist alla community
async function addPlaylistCommunity(communityId, playlistId) {
    try {
        // Connessione al database
        var pwmClient = await new mongoClient(uri).connect();
        
        // Filtro per identificare la community specifica
        var filter = { "_id": new ObjectId(communityId) };

        // Operazione di aggiunta dell'ID della playlist all'array delle playlist della community
        var update = { $addToSet: { playlists: playlistId } };

        // Esegue l'operazione di aggiornamento
        var result = await pwmClient.db("Spotify")
            .collection('community')
            .updateOne(filter, update);

        // Verifica se è stata modificata almeno una riga
        if (result.modifiedCount === 0) {
            // Restituisce un oggetto con stato e messaggio
            return { status: 404, message: "Non è stato possibile aggiungere la playlist all'interno della community" };
        } else {
            // Restituisce un oggetto con stato e messaggio
            return { status: 200, message: "Playlist aggiunta nella community" };
        }
    } catch (e) {
        // Gestione degli errori
        return { status: 500, message: `Errore generico: ${e}` };
    }
}

// Cancella una playlist dalla community
async function deletePlaylistCommunity(res, playlistId, communityId) {
    try {
        // Connessione al database
        const pwmClient = await new mongoClient(uri).connect();

        // Filtro per identificare la community specifica
        const filter = { _id: new ObjectId(communityId) };

        // Operazione per rimuovere l'ID della playlist dall'array playlists nel documento della community
        const updateResult = await pwmClient.db("Spotify").collection('community').updateOne(
            filter,
            { $pull: { playlists: playlistId } }
        );

        // Verifica se è stata modificata almeno una riga
        if (updateResult.modifiedCount > 0) {
            // Se l'ID della playlist è stato rimosso dall'array, invia una risposta di successo
            res.status(200).json({ message: "Playlist eliminata con successo dalla community." });
        } else {
            // Se non è stata modificata alcuna riga, significa che la community non esiste o l'ID della playlist non è stato trovato nell'array
            res.status(404).json({ error: "Community non trovata o Playlist non presente nell'array" });
        }
    } catch (error) {
        // Gestione degli errori
        console.error('Errore durante la rimozione della playlist dalla community:', error);
        res.status(500).json({ error: "Errore durante la rimozione della playlist dalla community" });
    }
}


// Cancella una community
async function deleteCommunity(res, community) {
    try {
        // Connessione al database
        const pwmClient = await new mongoClient(uri).connect();

        // Creazione del filtro per individuare la playlist specifica
        const filter = { _id: new ObjectId(community) };

        // Operazione di cancellazione della playlist
        const result = await pwmClient.db("Spotify").collection('community').deleteOne(filter);

        // Verifica se la playlist è stata trovata e cancellata correttamente
        if (result.deletedCount > 0) {
            // Invio della risposta JSON di successo
            res.json({ success: true, message: "Community cancellata con successo" });
        } else {
            // Se la playlist non è stata trovata, restituisci una risposta di errore con stato 404
            res.status(404).json({ error: "Community non trovata" });
        }
    } catch (error) {
        // Gestione degli errori durante le operazioni di cancellazione
        console.error('Errore durante la cancellazione della playlist:', error);
        res.status(500).json({ error: "Errore durante la cancellazione della playlist" });
    }
}

// Parte del codice che avvia il server
app.listen(3100, "0.0.0.0", () => {
    console.log("Server partito porta 3100")
})