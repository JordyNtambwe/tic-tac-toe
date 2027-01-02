function gameBoard() {

  const rows = 3;
  const columns = 3;
  const board = [];

  // this creates a 2d array for the gameboard
  for (let i = 0; i < rows; i++) {
    board[i] = []; // create a new row array at index 1
    for (let j = 0; j < columns; j++) {
      board[i].push(openSquare()); // this fills each row with 3 squares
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
    const boardWithSquareValues = board.map((row) => row.map((square) => square.getValue())); // loops through each row and every square in that row and replaces the object with its current value
    console.log(boardWithSquareValues);
  };

  return {getBoard, makeSelection, printBoard};

};
