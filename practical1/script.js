let votes = {
  virat: 0,
  rohit: 0,
  dhoni: 0,
};

function vote(player) {
  switch (player) {
    case "virat":
      votes.virat++;
      break;
    case "rohit":
      votes.rohit++;
      break;
    case "dhoni":
      votes.dhoni++;
      break;
      return;
  }

  updateVotes();
}

function updateVotes() {
  document.querySelector(
    "li:nth-child(1)"
  ).textContent = `Virat: ${votes.virat}`;
  document.querySelector(
    "li:nth-child(2)"
  ).textContent = `Rohit: ${votes.rohit}`;
  document.querySelector(
    "li:nth-child(3)"
  ).textContent = `Dhoni: ${votes.dhoni}`;
}

setInterval(() => {
  const players = ["virat", "rohit", "dhoni"];
  const randomPlayer = players[Math.floor(Math.random() * players.length)];
  vote(randomPlayer);
}, 2000);

document.addEventListener("DOMContentLoaded", updateVotes);