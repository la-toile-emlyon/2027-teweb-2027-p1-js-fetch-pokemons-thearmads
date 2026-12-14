// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

// Le tableau qui contiendra les 151 premiers Pokémon.
// Chaque Pokémon est un objet :
// { id: 1, name: 'bulbasaur', image: 'https://…', types: 'grass, poison', attack: 49, ability: 'overgrow', height: 0.7, weight: 6.9 }
let pokemons;

const requetes = [];
for (let i = 1; i <= 151; i++) {
  requetes.push(
    fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()),
  );
}

Promise.all(requetes).then((resultats) => {
  pokemons = resultats.map((data) => ({
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name).join(", "),
    attack: data.stats[1].base_stat, // puissance d'attaque
    ability: data.abilities[0].ability.name, // nom de la capacité
    height: data.height / 10, // en mètres
    weight: data.weight / 10, // en kilogrammes
  }));

  afficherPokemons(pokemons);
});

// =====================================================
//  À TOI DE JOUER (suis les étapes du README)
// =====================================================

// Sélectionner le conteneur qui va accueillir la liste des pokémons
// (stocke-le dans une variable nommée pokedex : c'est le nom utilisé dans le README)


// Cette fonction est appelée automatiquement quand les Pokémon sont chargés.
function afficherPokemons(pokemons) {
  // ÉTAPE 5 (tri) : on vide le conteneur pour éviter les doublons quand on trie

  // ÉTAPE 1 : regarde dans la console (F12) ce que contient "pokemons"
  console.log(pokemons);

  // ÉTAPE 2 : affiche UNE carte, celle du premier Pokémon (pokemons[0])
  // On veut afficher son id - nom - image - type - attaque : - capacité :
  // Il faut également qu'elle ait un bouton de mise en favoris : <button class="favorite-btn">★</button>
  // -> Regarde bien style.css pour ajouter les classes adéquates
let pokedex=document.getElementById("pokedex");

// let bulbizarre = pokedex.innerHTML = `
// <li class="card">
//     <h2>${pokemons[0].name}</h2>
//     <div class="detail">
//         <img src="${pokemons[0].image}" class="detail-image" alt="${pokemons[0].name}">
//         <div class="detail-info">
//             <p>${pokemons[0].id}</p>
//             <p>${pokemons[0].ability}</p>
//             <p>${pokemons[0].types}</p>
//             <p>${pokemons[0].attack}</p>
//             <p>${pokemons[0].height}</p>
//             <p>${pokemons[0].weight}</p>
//         </div>
//     </div>
//     </li>
// `;

         
  // ÉTAPE 3 : remplace cette carte unique par une boucle forEach
  // pour afficher une carte par Pokémon
pokemons.forEach(pokemon => {
    pokedex.insertAdjacentHTML("beforeend", `
        
      <li class="card">

    

            <button class="favorite-btn">★</button>
            <a href="pokemon.html?id=${pokemon.id}"><p>${pokemon.id}</p>
            <h2 class="card-title">${pokemon.name}</h2>
            <img src="${pokemon.image}" class="card-image" alt="${pokemon.name}">
            <p>Type : ${pokemon.types}</p>
            <p>attaque : ${pokemon.attack}</p>
            <p>capacité : ${pokemon.ability}</p>
            </a>
        </li>
    `);
});

activerFavoris();
  // ÉTAPE 6 : dans la carte, ajoute un lien <a href="pokemon.html?id=${pokemon.id}">
  // vers la page du Pokémon (voir le README), puis écris pokemon.js


  // ÉTAPE 4 (favoris) : une fois les cartes affichées, appelle activerFavoris() ici

}

// ÉTAPE 4 : clic sur l'étoile
function activerFavoris() {
  console.log("ca fonctionne");
  
  // 1. Récupère tous les boutons avec la classe "favorite-btn" en utilisant querySelectorAll pour que le résultat soit un tableau
  // ( -> si getElementByClassname il faut convertir en tableau avec Array.from())
  let boutonFavori=document.querySelectorAll(".favorite-btn")
  // 2. Pour chaque bouton, ajoute un addEventListener('click', ...)
 boutonFavori.forEach(bouton => {
    bouton.addEventListener("click", () => {
        bouton.classList.toggle("is-favorite");
        console.log(bouton.classList);
        
    });
});
  // 3. Dans la fonction, bascule la classe "is-favorite" avec classList.toggle(...)
}


// ÉTAPE 5 : tri
// Les 3 boutons existent déjà dans index.html (ids : tri-id, tri-nom, tri-attaque).
// Pour chacun : getElementById + addEventListener('click', ...)
// puis pokemons.sort(...) et afficherPokemons(pokemons)
//   - nom     : (a, b) => a.name.localeCompare(b.name)
//   - attaque : (a, b) => b.attack - a.attack   (les plus forts en premier)
//   - id      : à toi de trouver ! (c'est un nombre, comme l'attaque, mais dans l'ordre croissant)

function activerTriID() {
let boutonID=document.getElementById("tri-id")
boutonID.addEventListener("click",() => {
  pokedex.innerHTML = "";
   pokemons.sort((a, b) => a.id - b.id);
        afficherPokemons(pokemons);


})
}

function activerTriNom() {
  let boutonNom=document.getElementById("tri-nom")
boutonNom.addEventListener("click",() => {
  pokedex.innerHTML = "";
  pokemons.sort((a, b) => a.name.localeCompare(b.name));
        afficherPokemons(pokemons);


})



}

function activerTriAttaque() {
  let boutonAttaque=document.getElementById("tri-attaque")
boutonAttaque.addEventListener("click",() => {
  pokedex.innerHTML = "";
   pokemons.sort((a, b) => b.attack - a.attack);
        afficherPokemons(pokemons);


})



}

activerTriID();
activerTriNom();
activerTriAttaque();



// BONUS
// Voir les favoris 
