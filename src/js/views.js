const app = document.getElementById("app");

updateView();
resetGame();

function updateView() {
	app.innerHTML = /*HTML*/ `
    <h1>Crocodile Game</h1>

    <section>
      <div>Points: <span id="points">${points}</span></div>

      <div id="numbers">${number1 ?? ""} ? ${number2 ?? ""}</div>

      <input id="operatorInput" maxlength="1" />

      <br /><br />

      <button onclick="checkAnswer()">Submit</button>
      <button onclick="resetScore()">Reset</button>
    </section>
  `;
}
