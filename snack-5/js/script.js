// Crea una funzione stampaOgniSecondo con setInterval.
// Definisci una funzione che accetta un messaggio e lo stampa ogni secondo.

const stampaOgniSecondo = (messaggio) => {
const id = setInterval(()=> {
console.log(messaggio);
}, 1000);

return id;
}

const timer = stampaOgniSecondo("Ciao!");
setTimeout(()=> {
    clearInterval(timer);
},10000);