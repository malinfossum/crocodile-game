let number1;
let number2;
let points = 0;

function resetGame() {
	number1 = Math.floor(Math.random() * 10) + 1;
	number2 = Math.floor(Math.random() * 10) + 1;
	updateView();
}

function checkAnswer() {
	const input = document.getElementById("operatorInput").value.trim();

	if (input !== "<" && input !== ">" && input !== "=") {
		return;
	}

	let correctOperator;

	if (number1 > number2) {
		correctOperator = ">";
	} else if (number1 < number2) {
		correctOperator = "<";
	} else {
		correctOperator = "=";
	}

	if (input === correctOperator) {
		points++;
	} else {
		points--;
	}

	resetGame();
}

function resetScore() {
	points = 0;
	resetGame();
}
