let nba_games = []
let wnba_games = []

const nbaButton = document.getElementById("nba-btn")
const wnbaButton = document.getElementById("wnba-btn")
let nbaContainer = document.getElementById("nba-games")
let wnbaContainer = document.getElementById("wnba-games")


async function fetchNBAGames() {
    nbaContainer.innerHTML = `<p>Loading...</p>`
    const response = await fetch("https://api.balldontlie.io/v1/games", {
        headers: {
            "Authorization": "4d4d8093-5906-462e-b2ad-07467782df34"
        }
    })
    const data = await response.json()
    nba_games = data.data
    wnbaButton.classList.remove("active")
    nbaButton.classList.add("active")
    renderGames(nba_games, "nba-games")
    
}

async function fetchWNBAGames() {
    wnbaContainer.innerHTML = `<p>Loading...</p>`
    const response = await fetch("https://api.balldontlie.io/wnba/v1/games", {
        headers: {
            "Authorization": "4d4d8093-5906-462e-b2ad-07467782df34"
        }
    })
    const data = await response.json()
    wnba_games = data.data
    nbaButton.classList.remove("active")
    wnbaButton.classList.add("active")
    renderGames(wnba_games, "wnba-games")
}

function renderGames(games, containerId) {
    const container = document.getElementById(containerId)
    container.innerHTML = ``
    games.forEach(game => {
        const card = document.createElement('div')
        card.classList.add("game-card")
        

        card.innerHTML = `
            <div class="team-row">
                <span>${game.visitor_team.full_name}</span>
                <span>${game.visitor_team_score}</span>
            </div>
            <div class="vs-divider">vs</div>
            <div class="team-row">
                <span>${game.home_team.full_name}</span>
                <span>${game.home_team_score}</span>
            </div>
            <p class="game-status">${game.status}</p>


        `

        

        if (game.status == "Final") {
            card.classList.add("status-final")
        } else if (game.status == "In Progress") {
            card.classList.add("status-live")
        } else {
            card.classList.add("status-upcoming")
        }


        container.appendChild(card)
       
    });
    
}

nbaButton.addEventListener("click", fetchNBAGames)
wnbaButton.addEventListener("click", fetchWNBAGames)