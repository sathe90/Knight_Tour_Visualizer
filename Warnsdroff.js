/*******************************************************
 * Knight's Tour using Warnsdorff's Heuristic
 * Includes:
 *   - User input for board size
 *   - Timing of the algorithm
 *   - Step-by-step move logging
 *   - Final board display
 *******************************************************/

const readline = require("readline");

/**
 * Main function that uses Warnsdorff's heuristic to
 * find a Knight's Tour on an n x n board.
 * @param {number} n - Size of the chessboard (n x n).
 */
function knightTourWarnsdorff(n) {
  // Create an n x n board initialized with -1 (meaning unvisited).
  const board = Array.from({ length: n }, () => Array(n).fill(-1));

  // All possible moves a knight can make.
  const moves = [
    [2, 1],
    [1, 2],
    [-1, 2],
    [-2, 1],
    [-2, -1],
    [-1, -2],
    [1, -2],
    [2, -1]
  ];

  /**
   * Checks if (x, y) is a valid and unvisited cell on the board.
   * @param {number} x
   * @param {number} y
   * @returns {boolean}
   */
  function isSafe(x, y) {
    return x >= 0 && x < n && y >= 0 && y < n && board[x][y] === -1;
  }

  /**
   * Returns the number of possible onward moves from (x, y).
   * This helps Warnsdorff’s pick the cell with the minimum onward moves.
   * @param {number} x
   * @param {number} y
   * @returns {number}
   */
  function getDegree(x, y) {
    let count = 0;
    for (let i = 0; i < moves.length; i++) {
      const nx = x + moves[i][0];
      const ny = y + moves[i][1];
      if (isSafe(nx, ny)) {
        count++;
      }
    }
    return count;
  }

  /**
   * Finds the next move from (x, y) using Warnsdorff's heuristic:
   * Choose the unvisited move with the fewest onward moves.
   * @param {number} x
   * @param {number} y
   * @returns {{x: number, y: number} | null} - Next cell or null if none.
   */
  function nextMove(x, y) {
    // Collect all valid moves from (x, y).
    const candidates = [];
    for (let i = 0; i < moves.length; i++) {
      const nx = x + moves[i][0];
      const ny = y + moves[i][1];
      if (isSafe(nx, ny)) {
        // Push each valid move plus its degree (onward moves).
        candidates.push({ x: nx, y: ny, degree: getDegree(nx, ny) });
      }
    }

    if (candidates.length === 0) {
      return null;
    }

    // Sort by ascending degree and pick the first.
    candidates.sort((a, b) => a.degree - b.degree);
    return { x: candidates[0].x, y: candidates[0].y };
  }

  // Warnsdorff's algorithm starts at (0, 0) by default here.
  // Mark the first cell as visited with move index 0.
  let currentX = 0;
  let currentY = 0;
  board[currentX][currentY] = 0;

  // We have n*n - 1 moves to place.
  for (let step = 1; step < n * n; step++) {
    const nm = nextMove(currentX, currentY);
    if (!nm) {
      // No next move found -> heuristic failed to find a complete tour.
      return null;
    }

    // Mark the move on the board and log the move.
    board[nm.x][nm.y] = step;
    console.log(`Move ${step}: (${currentX}, ${currentY}) -> (${nm.x}, ${nm.y})`);

    // Update the current position.
    currentX = nm.x;
    currentY = nm.y;
  }

  // If we successfully placed all n*n moves, return the board.
  return board;
}

/*******************************************************
 * Below is the user input (board size) + timing logic.
 *******************************************************/

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter the board size (3-8): ", (answer) => {
  const n = parseInt(answer, 10);

  if (isNaN(n) || n <= 0) {
    console.log("Invalid board size. Please enter a positive integer.");
    rl.close();
    return;
  }

  // Record the start time
  const startTime = Date.now();

  // Run the Knight's Tour solver using Warnsdorff's heuristic
  const board = knightTourWarnsdorff(n);

  // Record the end time
  const endTime = Date.now();

  // Display how long it took
  console.log(`Time taken: ${endTime - startTime} ms`);

  if (board) {
    console.log("Knight's tour found!");
    // Display the board using console.table
    console.table(board);

    // Display the board as a formatted row-by-row matrix
    console.log("Formatted board (row-by-row):");
    for (let i = 0; i < n; i++) {
      const rowString = board[i]
        .map(cell => String(cell).padStart(2, ' '))
        .join(' ');
      console.log(rowString);
    }
  } else {
    console.log("Warnsdorff's heuristic failed to find a full tour.");
  }

  rl.close();
});
