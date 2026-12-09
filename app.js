const games = [
  {id:"cyberpunk",title:"Cyberpunk 2077",genre:"RPG",platform:"PC • Xbox • PlayStation",year:"2020",symbol:"2077",c1:"#e39a36",c2:"#542d58",description:"Explore Night City dans un RPG en monde ouvert où tes choix façonnent ton aventure."},
  {id:"elden-ring",title:"Elden Ring",genre:"Action",platform:"PC • Xbox • PlayStation",year:"2022",symbol:"ER",c1:"#a68c54",c2:"#283a31",description:"Parcours un vaste monde fantastique rempli de mystères, de défis et de découvertes."},
  {id:"minecraft",title:"Minecraft",genre:"Aventure",platform:"PC • Xbox • PlayStation • Switch",year:"2011",symbol:"▦",c1:"#73a85b",c2:"#315c49",description:"Construis, explore et laisse libre cours à ton imagination dans un monde composé de blocs."},
  {id:"halo",title:"Halo Infinite",genre:"FPS",platform:"PC • Xbox",year:"2021",symbol:"H",c1:"#72968b",c2:"#263f46",description:"Retrouve une expérience de science-fiction et d'action dans l'univers Halo."},
  {id:"forza",title:"Forza Horizon 5",genre:"Action",platform:"PC • Xbox",year:"2021",symbol:"FH5",c1:"#4b9db0",c2:"#d47b47",description:"Découvre un festival automobile en monde ouvert dans les paysages du Mexique."},
  {id:"zelda",title:"Zelda: Tears of the Kingdom",genre:"Aventure",platform:"Nintendo Switch",year:"2023",symbol:"Z",c1:"#8a9e70",c2:"#344d57",description:"Explore Hyrule et ses îles célestes dans une aventure riche en énigmes."},
  {id:"baldurs-gate",title:"Baldur's Gate 3",genre:"RPG",platform:"PC • Xbox • PlayStation",year:"2023",symbol:"BG3",c1:"#a75e49",c2:"#392b43",description:"Vis une aventure fantastique au tour par tour, avec des choix qui influencent ton histoire."},
  {id:"apex",title:"Apex Legends",genre:"FPS",platform:"PC • Xbox • PlayStation • Switch",year:"2019",symbol:"APEX",c1:"#a94e4e",c2:"#422b38",description:"Un jeu de tir compétitif en équipe avec des personnages aux capacités variées."}
];

const grid = document.getElementById("game-grid");
const favoriteGrid = document.getElementById("favorite-grid");
const searchInput = document.getElementById("search-input");
const emptyState = document.getElementById("empty-state");
const emptyFavorites = document.getElementById("empty-favorites");
const count = document.getElementById("favorite-count");
const dialog = document.getElementById("game-dialog");
const dialogContent = document.getElementById("dialog-content");
let activeFilter = "Tous";
let favorites = JSON.parse(localStorage.getItem("game-page-favorites") || "[]");

function saveFavorites(){ localStorage.setItem("game-page-favorites", JSON.stringify(favorites)); }
function card(game){
  const favorite = favorites.includes(game.id);
  return `<article class="game-card">
    <div class="game-cover" style="--c1:${game.c1};--c2:${game.c2}">
      <span class="cover-platform">${game.platform.split(" • ")[0]}</span>
      <span class="cover-symbol">${game.symbol}</span>
      <button class="favorite-btn ${favorite?"is-favorite":""}" data-favorite="${game.id}" aria-label="${favorite?"Retirer":"Ajouter"} ${game.title} ${favorite?"des":"aux"} favoris">${favorite?"♥":"♡"}</button>
      <span class="cover-label">${game.title.toUpperCase()}</span>
    </div>
    <div class="game-info"><h3>${game.title}</h3><div class="game-meta"><span>${game.genre} · ${game.year}</span><span>Voir la fiche ↗</span></div><button class="card-open" data-open="${game.id}">Découvrir le jeu</button></div>
  </article>`;
}
function render(){
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const filtered = games.filter(g => (activeFilter==="Tous" || g.genre===activeFilter) && `${g.title} ${g.genre} ${g.platform}`.toLocaleLowerCase("fr").includes(query));
  grid.innerHTML = filtered.map(card).join("");
  emptyState.classList.toggle("hidden", filtered.length!==0);
  const favoriteGames = games.filter(g=>favorites.includes(g.id));
  favoriteGrid.innerHTML = favoriteGames.map(card).join("");
  emptyFavorites.classList.toggle("hidden", favoriteGames.length!==0);
  count.textContent = favorites.length;
  document.getElementById("results-label").textContent = `${filtered.length} jeu${filtered.length>1?"x":""} à découvrir`;
}
function toggleFavorite(id){
  favorites = favorites.includes(id) ? favorites.filter(x=>x!==id) : [...favorites,id];
  saveFavorites(); render();
}
function openGame(id){
  const g=games.find(x=>x.id===id); if(!g)return;
  dialogContent.innerHTML=`<div class="dialog-content">
    <div class="dialog-cover" style="--c1:${g.c1};--c2:${g.c2}">${g.symbol}</div>
    <div class="eyebrow">${g.genre} · ${g.year}</div><h2>${g.title}</h2><p>${g.description}</p>
    <div class="dialog-tags"><span>${g.platform}</span><span>${g.genre}</span><span>Sortie : ${g.year}</span></div>
    <button class="button button-primary" data-favorite="${g.id}">${favorites.includes(g.id)?"♥ Retirer des favoris":"♡ Ajouter aux favoris"}</button>
  </div>`;
  dialog.showModal();
}
document.addEventListener("click",e=>{
  const fav=e.target.closest("[data-favorite]"); if(fav){toggleFavorite(fav.dataset.favorite); if(dialog.open)openGame(fav.dataset.favorite);return;}
  const open=e.target.closest("[data-open]"); if(open)openGame(open.dataset.open);
});
document.getElementById("filters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-filter]"); if(!btn)return;
  activeFilter=btn.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("selected",x===btn));
  render();
});
searchInput.addEventListener("input",render);
document.getElementById("dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
const menuToggle=document.getElementById("menu-toggle");
menuToggle.addEventListener("click",()=>{
  const nav=document.querySelector(".main-nav"); const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{
  document.querySelector(".main-nav").classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
  document.querySelectorAll(".nav-link").forEach(x=>x.classList.toggle("active",x===link));
}));
document.getElementById("year").textContent=new Date().getFullYear();
render();
