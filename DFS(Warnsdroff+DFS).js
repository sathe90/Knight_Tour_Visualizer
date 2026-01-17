/*******************************************************
 * Knight's Tour using DFS with Heuristic Pruning
 * (Combining DFS with Warnsdorff Ordering)
 *
 * - Uses recursive backtracking (DFS).
 * - Orders the knight moves by the number of valid onward moves,
 *   so moves with fewer options (lower degree) are tried first.
 * - This heuristic helps prune the search space.
 * - Logs each move and backtracking event.
 * - Accepts board size as user input (via Node.js readline).
 * - Displays the final board using console.table and formatted rows.
 *******************************************************/

const readline = require("readline");

/**
 * Attempts to solve the Knight's Tour on an n x n board using DFS
 * with heuristic pruning (Warnsdorff ordering).
 * @param {number} n - The board size.
 * @returns {Array|null} - The completed board with move indices, or null if no solution is found.
 */
function knightTourDFSHeuristic(n) {
  // Create an n x n board initialized with -1 (unvisited)
  const board = Array.from({ length: n }, () => Array(n).fill(-1));

  // Define the 8 possible knight moves (row, col offsets)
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
   * Checks if moving to (x, y) is within bounds and unvisited.
   * @param {number} x - Row index.
   * @param {number} y - Column index.
   * @returns {boolean} - True if safe.
   */
  function isSafe(x, y) {
    return x >= 0 && y >= 0 && x < n && y < n && board[x][y] === -1;
  }

  /**
   * Returns the degree (number of valid moves) from (x, y).
   * @param {number} x - Row index.
   * @param {number} y - Column index.
   * @returns {number} - Count of valid onward moves.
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
   * Recursive DFS function enhanced with heuristic ordering.
   * @param {number} x - Current row.
   * @param {number} y - Current column.
   * @param {number} moveCount - Current move number.
   * @returns {boolean} - True if a complete tour is found.
   */
  function dfs(x, y, moveCount) {
    // Base case: if all cells are visited, the tour is complete.
    if (moveCount === n * n) {
      return true;
    }

    // Collect valid moves with their degrees.
    let nextMoves = [];
    for (let i = 0; i < moves.length; i++) {
      const nx = x + moves[i][0];
      const ny = y + moves[i][1];
      if (isSafe(nx, ny)) {
        nextMoves.push({ x: nx, y: ny, degree: getDegree(nx, ny) });
      }
    }

    // Sort moves by ascending degree (Warnsdorff ordering)
    nextMoves.sort((a, b) => a.degree - b.degree);

    // Try each move in sorted order.
    for (const move of nextMoves) {
      board[move.x][move.y] = moveCount;
      console.log(`Move ${moveCount}: (${x}, ${y}) -> (${move.x}, ${move.y}) [Degree: ${move.degree}]`);

      if (dfs(move.x, move.y, moveCount + 1)) {
        return true;
      }

      // Backtrack
      board[move.x][move.y] = -1;
      console.log(`Backtracking from: (${move.x}, ${move.y})`);
    }

    return false;
  }

  // Start the tour from the top-left corner (0,0)
  board[0][0] = 0;
  if (dfs(0, 0, 1)) {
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

rl.question("Enter the board size (3-8): ", (answer) => {
  const n = parseInt(answer, 10);
  if (isNaN(n) || n <= 0) {
    console.log("Invalid board size. Please enter a positive integer.");
    rl.close();
    return;
  }

  // Record start time.
  const startTime = Date.now();

  // Run the DFS with heuristic pruning solver.
  const board = knightTourDFSHeuristic(n);

  // Record end time.
  const endTime = Date.now();
  console.log(`Time taken: ${endTime - startTime} ms`);

  if (board) {
    console.log("Knight's tour found!");
    // Display the board using console.table.
    console.table(board);

    // Display the board as a formatted row-by-row matrix.
    console.log("Formatted board (row-by-row):");
    for (let i = 0; i < n; i++) {
      const rowStr = board[i]
        .map(cell => String(cell).padStart(2, ' '))
        .join(' ');
      console.log(rowStr);
    }
  } else {
    console.log("No solution exists for this board size.");
  }
  rl.close();
});
