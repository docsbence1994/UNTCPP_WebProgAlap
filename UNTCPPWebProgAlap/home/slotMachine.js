
const reel = document.querySelector(".slot-reel");
const elements = document.querySelector(".slot-elements");
const button = document.querySelector("#spin-button");
const logs = document.querySelector(".right-sidebar-logs");

const itemHeight = 80;
let isSpinning = false;

button.addEventListener("click", () => {
  if (isSpinning) return;

  // Aktuális játéklista lekérése
  const originalItems = Array.from(
    elements.querySelectorAll(".element")
  );

  const itemCount = originalItems.length;

  // Ha nincs játék a listában, ne induljon el
  if (itemCount === 0) return;

  isSpinning = true;
  button.disabled = true;

  // Pörgető alaphelyzetbe állítása
  reel.style.transition = "none";
  reel.style.transform = "translateY(0)";
  reel.innerHTML = "";

  // Véletlenszerű nyertes kiválasztása
  const winnerIndex = Math.floor(Math.random() * itemCount);
  const roundNumber = 10;

  // Elemek létrehozása a pörgetőben
  const totalSteps = itemCount * roundNumber + winnerIndex;

  for (let i = 0; i <= totalSteps; i++) {
    const sourceItem = originalItems[i % itemCount];

    const newItem = document.createElement("div");
    newItem.classList.add("slot-item");
    newItem.textContent = sourceItem.textContent;

    reel.appendChild(newItem);
  }

  // Animáció végpozíciója
  const finalPosition = totalSteps * itemHeight;

  // Animáció elindítása
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      reel.style.transition =
        "transform 5s cubic-bezier(0.15, 0.8, 0.2, 1)";

      reel.style.transform = `translateY(-${finalPosition}px)`;
    });
  });

  // Animáció befejezése
  reel.addEventListener("transitionend", function handleStop(event) {
    if (event.propertyName !== "transform") return;

    reel.removeEventListener("transitionend", handleStop);

    // Nyertes lekérése
    const winner = originalItems[winnerIndex].textContent;

    // Eredmény hozzáadása a jobb oldali panelhez
    const result = document.createElement("p");
    result.textContent = winner;

    logs.appendChild(result);

    // Pörgetés engedélyezése újra
    isSpinning = false;
    button.disabled = false;
  });
});
