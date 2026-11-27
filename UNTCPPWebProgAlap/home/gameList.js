const input = document.querySelector("#game-input");
const gameList = document.querySelector(".slot-elements");

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const gameName = input.value.trim();

    if (gameName === "") return;

    const newGame = document.createElement("p");
    newGame.classList.add("element");
    newGame.textContent = gameName;

    gameList.appendChild(newGame);

    input.value = "";
  }
});