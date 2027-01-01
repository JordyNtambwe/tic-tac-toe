function gameBoard() {

  const rows = 3;
  const columns = 3;
  const board = [];

  // this creates a 2d array for the gameboard
  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < columns; j++) {
      board[i].push(openSquare());
    };
  };

  const getBoard = () => board;

  const makeSelection = (row, column, player) => {
    // checks one square at a time on the board if it's open or avaliable
    // if so, it's open for the player(s) to make a selection
    const square = board[row][column];
    if (!square || square.getValue() !== 0) {
      return false
    };
    square.selectOpenSquare(player);
    return true;
  };
  // prints board to the console
  const printBoard = () => {
    const boardWithSquareValues = board.map((row) => row.map((square) => square.getValue()));
    console.log(boardWithSquareValues);
  };

  return {getBoard, makeSelection, printBoard};

};
