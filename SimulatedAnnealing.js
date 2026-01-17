/*******************************************************
 * Knight's Tour using Simulated Annealing
 * - Attempts to find a complete tour on an n x n board.
 * - Uses a cost function: cost = n*n - (number of visited squares).
 * - Generates neighbors by selecting a random pivot in the current path
 *   and extending it with random valid moves.
 * - Accepts moves that improve the cost, or worse moves with a probability
 *   that decreases as the temperature cools.
 * - Includes user input (board size), timing, debugging logs, and final display.
 *******************************************************/

const readline = require("readline");

/**
 * Attempts to find a Knight's Tour using Simulated Annealing.
 * @param {number} n - The board size (n x n).
 * @returns {Array|null} - A 2D array representing the board with move indices, or null if not found.
 */
function simulatedAnnealingKnightTour(n) {
  // All possible knight moves as [dx, dy] pairs.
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

  // Helper: Check whether (x, y) has already been visited in the current path.
  function isVisited(x, y, path) {
    return path.some(pos => pos.x === x && pos.y === y);
  }

  // Helper: Get all valid moves from currentPos that do not revisit cells.
  function getValidMoves(currentPos, path) {
    const valid = [];
    for (let i = 0; i < moves.length; i++) {
      const nx = currentPos.x + moves[i][0];
      const ny = currentPos.y + moves[i][1];
      if (nx >= 0 && nx < n && ny >= 0 && ny < n && !isVisited(nx, ny, path)) {
        valid.push({ x: nx, y: ny });
      }
    }
    return valid;
  }

  // Initialize the current state: start at (0,0)
  let currentState = { path: [{ x: 0, y: 0 }] };
  let currentCost = n * n - currentState.path.length; // Lower is better; 0 means full tour.
  let bestState = { path: currentState.path.slice() };
  let bestCost = currentCost;

  // Simulated annealing parameters.
  let T = 1000;          // Initial temperature.
  const alpha = 0.995;   // Cooling factor.
  let iteration = 0;
  const maxIterations = 1000000; // Maximum iterations before giving up.

  while (T > 1e-8 && currentCost > 0 && iteration < maxIterations) {
    iteration++;

    // --- Generate a neighbor ---
    // Choose a random pivot in the current path.
    const pivot = Math.floor(Math.random() * currentState.path.length);
    // Copy the path up to and including the pivot.
    const newPath = currentState.path.slice(0, pivot + 1);
    let currentPos = newPath[newPath.length - 1];

    // Extend the path by randomly choosing valid moves until no move is possible or full tour achieved.
    while (true) {
      const validMoves = getValidMoves(currentPos, newPath);
      if (validMoves.length === 0) break;
      // Randomly select one of the valid moves.
      const nextMove = validMoves[Math.floor(Math.random() * validMoves.length)];
      newPath.push(nextMove);
      currentPos = nextMove;
      if (newPath.length === n * n) break; // Complete tour found.
    }
    const newCost = n * n - newPath.length;

    // --- Decide whether to accept the new state ---
    if (newCost < currentCost) {
      // Improvement: accept unconditionally.
      currentState = { path: newPath };
      currentCost = newCost;
      if (newCost < bestCost) {
        bestState = { path: newPath.slice() };
        bestCost = newCost;
      }
    } else {
      // Accept with probability exp(-Δcost/T)
      const probability = Math.exp(-(newCost - currentCost) / T);
      if (Math.random() < probability) {
        currentState = { path: newPath };
        currentCost = newCost;
      }
    }

    // Debug log every 1000 iterations.
    if (iteration % 1000 === 0) {
      console.log(
        `Iteration ${iteration}, Temp: ${T.toFixed(5)}, ` +
        `Current path length: ${currentState.path.length}, Cost: ${currentCost}`
      );
    }

    // Cool down.
    T *= alpha;
  }

  // If a complete tour was found (cost 0), reconstruct the board.
  if (bestCost === 0) {
    const board = Array.from({ length: n }, () => Array(n).fill(-1));
    for (let i = 0; i < bestState.path.length; i++) {
      const pos = bestState.path[i];
      board[pos.x][pos.y] = i;
    }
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

  const startTime = Date.now();
  const board = simulatedAnnealingKnightTour(n);
  const endTime = Date.now();
  console.log(`Time taken: ${endTime - startTime} ms`);

  if (board) {
    console.log("Knight's tour found!");
    console.table(board);
    console.log("Formatted board (row-by-row):");
    for (let i = 0; i < n; i++) {
      const rowStr = board[i].map(cell => String(cell).padStart(2, ' ')).join(' ');
      console.log(rowStr);
    }
  } else {
    console.log("Simulated Annealing failed to find a complete knight's tour.");
  }
  rl.close();
});
