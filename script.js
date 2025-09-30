// Hole alle Spielfeld-Zellen, den Textbereich für den Gewinner und den Reset-Button
const cells = document.querySelectorAll('.js-cell');
const winnerText = document.querySelector('.js-winner-text');
const resetBtn = document.querySelector('.js-reset-button');

// Definiere die Spieler-Symbole
const PLAYER_X = 'X';
const PLAYER_O = 'O';

// Initialisiere Spielvariablen
let winner;
let turn = 0;
let playerTurn = PLAYER_X;
let board = ['', '', '', '', '', '', '', '', ''];
let running = true;

// Alle möglichen Gewinnkombinationen
const winCombinations = [
  [0, 1, 2], // Horizontale Reihe
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // Vertikale Reihe
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // diagonale Linien
  [2, 4, 6]
];

// Zeige den aktuellen Spielstatus (Spieler oder Gewinner)
text();

// Füge jedem Feld einen Klick-Eventlistener hinzu
cells.forEach(cell => {
  cell.addEventListener('click', () => runGame(cell));
});

// Füge dem Reset-Button einen Klick-Eventlistener hinzu
resetBtn.addEventListener('click', resetBoard);

// Hauptfunktion, die bei jedem Klick aufgerufen wird
function runGame(cell) {
  const id = cell.dataset.id; 

    // Nur ausführen, wenn das Spiel läuft und das Feld leer ist
  if (running && cell.textContent === '') {
      clickOnField(cell, id); // Setze das Symbol auf das Feld
      checkWinner(); // Prüfe, ob jemand gewonnen hat
      changePlayer(); // Aktualisiere den Status-Text
      text(); 
  }
}

// Wechsle den Spieler nach jedem Zug
function changePlayer () {
  playerTurn = (playerTurn === PLAYER_X ) ? PLAYER_O : PLAYER_X ;
}

// Aktualisiere den Textbereich mit dem aktuellen Spielstatus
function text() {
  if (winner) {
    winnerText.textContent = `${winner} wins!`;
  } else if (turn === 9 && !winner) {
    winnerText.textContent = 'Draw!';
  } else {
    winnerText.textContent = `${playerTurn}'s turn!`;
  }
}

// Setze das Symbol auf das angeklickte Feld und aktualisiere das Board
function clickOnField(cell, id) {
  board.splice(id, 1, playerTurn);
  cell.textContent = playerTurn;
  turn++;
}

// Überprüfe, ob eine Gewinnkombination erreicht wurde
function checkWinner() {
  winCombinations.forEach(condition => {
    const cellA = board[condition[0]];
    const cellB = board[condition[1]];
    const cellC = board[condition[2]];
  
    // Wenn alle drei Zellen gleich sind und nicht leer, hat jemand gewonnen
    if (cellA !== '' && cellA === cellB && cellB === cellC) {
      running = false;
      winner = playerTurn;
    }
  });
}

// Setze das Spiel zurück auf den Anfangszustand
function resetBoard () {
  cells.forEach(cell => {
    cell.textContent = '';
  });

  turn = 0;
  playerTurn = PLAYER_X;
  board = ['', '', '', '', '', '', '', '', ''];
  winner = '';
  text();
  running = true;
}
