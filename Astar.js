/*******************************************************
 * Knight's Tour using A* Search Algorithm
 * - Uses a priority queue and heuristic-driven exploration.
 * - Includes debugging logs, timing, and user input.
 *******************************************************/

const readline = require("readline");

// Min Heap Priority Queue based on heuristic cost
class PriorityQueue {
  constructor() {
    this.queue = [];
  }
  enqueue(item, priority) {
    this.queue.push({ item, priority });
    this.queue.sort((a, b) => a.priority - b.priority);
  }
  dequeue() {
    return this.queue.shift().item;
  }
  isEmpty() {
    return this.queue.length === 0;
  }
}

// Knight's Tour using A* algorithm
function knightTourAStar(n) {
  const moves = [
    [2, 1], [1, 2], [-1, 2], [-2, 1],
    [-2, -1], [-1, -2], [1, -2], [2, -1]
  ];

  function isSafe(x, y, board) {
    return x >= 0 && y >= 0 && x < n && y < n && board[x][y] === -1;
  }

  // Simple heuristic: count onward moves (Warnsdorff-like)
  function heuristic(x, y, board) {
    let count = 0;
    for (let move of moves) {
      const nx = x + move[0];
      const ny = y + move[1];
      if (isSafe(nx, ny, board)) count++;
    }
    return count;
  }

  const pq = new PriorityQueue();
  const startBoard = Array.from({ length: n }, () => Array(n).fill(-1));
  startBoard[0][0] = 0;

  pq.enqueue({ board: startBoard, x: 0, y: 0, moveCount: 1 }, 0);

  while (!pq.isEmpty()) {
    const { board, x, y, moveCount } = pq.dequeue();

    if (moveCount === n * n) {
      return board;
    }

    for (let move of moves) {
      const nx = x + move[0];
      const ny = y + move[1];

      if (isSafe(nx, ny, board)) {
        const newBoard = board.map(row => [...row]);
        newBoard[nx][ny] = moveCount;
        const cost = heuristic(nx, ny, newBoard);
        pq.enqueue({ board: newBoard, x: nx, y: ny, moveCount: moveCount + 1 }, cost);
        console.log(`Move ${moveCount}: (${x}, ${y}) -> (${nx}, ${ny}) with priority ${cost}`);
      }
    }
  }
  return null;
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

  if (isNaN(n) || n < 3 || n > 8) {
    console.log("Invalid board size. Please enter a number from 3 to 8.");
    rl.close();
    return;
  }

  const startTime = Date.now();
  const board = knightTourAStar(n);
  const endTime = Date.now();

  console.log(`Time taken: ${endTime - startTime} ms`);

  if (board) {
    console.log("Knight's tour found!");
    console.table(board);

    console.log("Formatted board (row-by-row):");
    for (let row of board) {
      console.log(row.map(cell => String(cell).padStart(2, ' ')).join(" "));
    }
  } else {
    console.log("No solution exists for this board size.");
  }
  rl.close();
});
