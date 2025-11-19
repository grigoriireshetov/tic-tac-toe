class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.score = {
            X: 0,
            O: 0
        };
        
        this.winningConditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        
        this.initializeGame();
    }
    
    initializeGame() {
        const cells = document.querySelectorAll('.cell');
        const resetBtn = document.getElementById('reset-btn');
        const gameStatus = document.getElementById('game-status');
        
        cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });
        
        resetBtn.addEventListener('click', () => this.resetGame());
        
        this.updateDisplay();
    }
    
    handleCellClick(event) {
        const cell = event.target;
        const index = parseInt(cell.getAttribute('data-index'));
        
        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }
        
        this.makeMove(index);
    }
    
    makeMove(index) {
        this.board[index] = this.currentPlayer;
        this.updateBoard();
        this.checkResult();
        
        if (this.gameActive) {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateDisplay();
        }
    }
    
    updateBoard() {
        const cells = document.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            const value = this.board[index];
            cell.textContent = value;
            cell.classList.remove('x', 'o', 'filled');
            
            if (value !== '') {
                cell.classList.add(value.toLowerCase(), 'filled');
            }
        });
    }
    
    checkResult() {
        let roundWon = false;
        
        for (let i = 0; i < this.winningConditions.length; i++) {
            const [a, b, c] = this.winningConditions[i];
            
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                roundWon = true;
                this.highlightWinner([a, b, c]);
                break;
            }
        }
        
        if (roundWon) {
            this.gameActive = false;
            this.score[this.currentPlayer]++;
            this.updateScore();
            this.showStatus(`${this.currentPlayer} won`);
            return;
        }
        
        if (!this.board.includes('')) {
            this.gameActive = false;
            this.showStatus("Tie");
            return;
        }
    }
    
    highlightWinner(winningCells) {
        winningCells.forEach(index => {
            const cell = document.querySelector(`[data-index="${index}"]`);
            cell.style.background = '#4caf50';
            cell.style.color = 'white';
        });
    }
    
    showStatus(message) {
        const gameStatus = document.getElementById('game-status');
        gameStatus.textContent = message;
        gameStatus.classList.add(message.includes('won') ? 'winner' : 'draw');
    }
    
    updateDisplay() {
        const currentPlayerText = document.getElementById('current-player-text');
        currentPlayerText.textContent = `Player ${this.currentPlayer}'s Turn`;
        currentPlayerText.style.color = this.currentPlayer === 'X' ? '#667eea' : '#764ba2';
    }
    
    updateScore() {
        document.getElementById('score-x').textContent = this.score.X;
        document.getElementById('score-o').textContent = this.score.O;
    }
    
    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'filled');
            cell.style.background = '';
            cell.style.color = '';
        });
        
        const gameStatus = document.getElementById('game-status');
        gameStatus.textContent = '';
        gameStatus.classList.remove('winner', 'draw');
        
        this.updateDisplay();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});

