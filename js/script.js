// $ Prendi il primo elemento trovato con l'id inserito come argomento sotto forma di stringa
const titleElement = document.getElementById("main-title");
const containerEl = document.getElementById("container-1");

// % Prendi il primo elemento trovato con il selettore CSS inserito come argomento sotto forma di stringa
const titoloSimpaticoEl = document.querySelector("ul > li.titolo-simpatico");

// ^ Aggiungiamo delle classi al container
containerEl.classList.add("text-white");
containerEl.classList.remove("bg-danger");
containerEl.classList.add("bg-primary", "text-center");


//  & modifichiamo i contenuti di un elemento del dom
titleElement.innerHTML = titleElement.innerHTML + `---- <p> aggiunta!`; 
titleElement.innerText = titleElement.innerText + `---- <p> aggiunta!`; 
titleElement.textContent = titleElement.textContent + `---- <p> aggiunta!`; 


// & sovrascrivo completamente il contenuto
titleElement.textContent = `nuovo titolo`; 



const firstButtonEl = document.getElementById("first-button");
const secondButtonEl = document.querySelector("button#second-button");

// @ prendo un elemento e gli dico RESTA IN ASCOLTO, aspettati che QUANDO AVVIENE QUESTO EVENTO, invoca QUESTA FUNZIONE
firstButtonEl.addEventListener("click", function(){ // # funzione speciale che parte solo dopo l'evento => di callback
    console.log("MI HANNO CLICCATO!!!");
    aggiornaTitoloInterattivamente();
    console.log("Ho terminato l'esecuzione della funzione invocata");
});

// firstButtonEl.addEventListener("click", () =>{
//     console.log("MI HANNO CLICCATO!!!");
//     aggiornaTitoloInterattivamente();
//     console.log("Ho terminato l'esecuzione della funzione invocata");
// })


secondButtonEl.addEventListener("click", aggiornaTitoloInterattivamente);


function aggiornaTitoloInterattivamente(){
    const userChoice =  prompt("Inserisci una classe di bootstrap da applicare al titolo");
    titleElement.classList.add(`${userChoice}`);

    const usertitle =  prompt("Inserisci il contenuto da inserire nel titolo");
    titleElement.textContent = `Hai inserito: ${usertitle}`;
}