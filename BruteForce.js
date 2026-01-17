/*******************************************************
 * Knight's Tour using Brute Force (Recursive Backtracking)
 * - Uses a brute-force approach: try every valid move.
 * - Includes debugging logs, timing, and user input.
 *******************************************************/

const readline = require("readline");

/**
 * Solves the Knight's Tour problem on an n x n board using
 * brute-force recursive backtracking.
 * @param {number} n - Size of the chessboard (n x n).
 * @returns {Array|null} - Completed board with move indices, or null if no solution.
 */
function knightTourBruteForce(n) {
  // Create an n x n board initialized with -1 (unvisited)
  const board = Array.from({ length: n }, () => Array(n).fill(-1));

  // Define the 8 possible moves of a knight (row, column offsets)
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
   * Checks if (x, y) is within the board and unvisited.
   * @param {number} x - Row index.
   * @param {number} y - Column index.
   * @returns {boolean} - True if the cell is valid and unvisited.
   */
  function isSafe(x, y) {
    return x >= 0 && y >= 0 && x < n && y < n && board[x][y] === -1;
  }

  /**
   * Recursively attempts to solve the Knight's Tour.
   * @param {number} x - Current row position.
   * @param {number} y - Current column position.
   * @param {number} moveCount - The current move number.
   * @returns {boolean} - True if a complete tour is found.
   */
  function solve(x, y, moveCount) {
    // If moveCount equals n*n, we've visited every cell.
    if (moveCount === n * n) {
      return true;
    }

    // Try each of the 8 possible moves
    for (let i = 0; i < moves.length; i++) {
      const nextX = x + moves[i][0];
      const nextY = y + moves[i][1];

      if (isSafe(nextX, nextY)) {
        // Mark the move and log the step
        board[nextX][nextY] = moveCount;
        console.log(`Move ${moveCount}: (${x}, ${y}) -> (${nextX}, ${nextY})`);

        // Recursively solve from the new position
        if (solve(nextX, nextY, moveCount + 1)) {
          return true;
        }

        // Backtrack: reset the cell and log the backtracking event
        board[nextX][nextY] = -1;
        console.log(`Backtracking from: (${nextX}, ${nextY})`);
      }
    }
    // No valid moves from this cell, return false to trigger backtracking.
    return false;
  }

  // Start at (0, 0)
  board[0][0] = 0;

  // Begin the brute-force recursive search
  if (solve(0, 0, 1)) {
    return board;
  } else {
    return null;
  }
}

/*******************************************************
 * User Input + Timing Logic
 *******************************************************/
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Prompt the user for the board size
rl.question("Enter the board size (3-8): ", (answer) => {
  const n = parseInt(answer, 10);

  if (isNaN(n) || n <= 0) {
    console.log("Invalid board size. Please enter a positive integer.");
    rl.close();
    return;
  }

  // Record the start time
  const startTime = Date.now();

  // Run the brute-force Knight's Tour solver
  const board = knightTourBruteForce(n);

  // Record the end time
  const endTime = Date.now();
  console.log(`Time taken: ${endTime - startTime} ms`);

  if (board) {
    console.log("Knight's tour found!");

    // 1) Display the board using console.table
    console.table(board);

    // 2) Display the board as a formatted row-by-row matrix
    console.log("Formatted board (row-by-row):");
    for (let i = 0; i < n; i++) {
      const rowString = board[i]
        .map(cell => String(cell).padStart(2, ' '))
        .join(' ');
      console.log(rowString);
    }
  } else {
    console.log("No solution exists for this board size.");
  }

  rl.close();
});
