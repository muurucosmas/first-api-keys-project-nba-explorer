 let gameData = []
 
 const searchBTn = document.getElementById('search-btn')
 const searchInput = document.getElementById('search-input')

 searchBTn.disabled = true ;
 setTimeout(()=> searchBTn.disabled = false,2000)

 searchBTn.addEventListener('click',async(e)=>{
  e.preventDefault()
  const inputSearch =searchInput.value.toLowerCase()
await fetchGames()
await fetchPlayers()
  displayPlayers(inputSearch)
  displayGames(inputSearch)
 })
 
 
 async function fetchGames(){
  if(gameData.length > 0)return;
  try{
 const response = await fetch("https://api.balldontlie.io/v1/games" ,{
  headers:{
    Authorization:"55255f9e-36da-4997-89a4-0f02e2a5c9ca"
  }//this endpoint retrieves all  nba games
})

const data = await response.json()//convert to js object 


gameData = data.data
  

 }catch(error){
   console.log("Error:", error);
 }
}


function displayGames(input) {
  const container = document.getElementById("teams");
  container.innerHTML = "";

  gameData.forEach(game => {
    const home = game.home_team.full_name.toLowerCase();
    const away = game.visitor_team.full_name.toLowerCase();

    if (!input || home.includes(input) || away.includes(input)) {
      const div = document.createElement("div");

      div.innerHTML = `
        <h3>${game.home_team.full_name} vs ${game.visitor_team.full_name}</h3>
        <p>${game.home_team_score} - ${game.visitor_team_score}</p>
        <p>${game.date}</p>
      `;

      container.appendChild(div);
    }
  });
}



let playerData = [];

async function fetchPlayers() {
  if (playerData.length > 0) return;

  try {
    const response = await fetch("https://api.balldontlie.io/v1/players?per_page=10", {
      headers: {
        Authorization: "55255f9e-36da-4997-89a4-0f02e2a5c9ca"
      }
    });

    const data = await response.json();
    playerData = data.data;

    displayPlayers("");

  } catch (error) {
    console.log("Error:", error);
  }
}
function displayPlayers(input) {
  const container = document.getElementById("player-list");
  container.innerHTML = "";

  playerData.forEach(player => {
    const name = `${player.first_name} ${player.last_name}`.toLowerCase();
    if (!input || name.includes(input)) {
      const li = document.createElement("li");
      li.textContent = `${player.first_name} ${player.last_name} - ${player.team.full_name}`;
      container.appendChild(li);
    }
  });
}
fetchGames();
fetchPlayers()