const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
      title: 'SNM - Social Network for Music',
      description: 'Elenco delle APIs con annessa descrizione delle funzionalità e dei passaggi per la verifica della loro funzionalità',
      summary: "Libreria e Documentazione delle APIs",
      version: "3.1",
      contact: "giuseppecorasaniti11@studenti.unimi.it"      
    },
    host: 'localhost:3100',
    schemes: ['http'],
  };

  const outputFile = 'swagger_output.json';
  const endpointFiles = ['index.js'];

  swaggerAutogen(outputFile, endpointFiles, doc);