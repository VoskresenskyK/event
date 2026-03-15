// TODO: write code here

import "../css/style.css";
import goblinImgSrc from "../img/goblin.png";

// 1. Класс для управления данными
export class GameState {
  constructor() {
    this.score = 0;
    this.missed = 0;
    this.maxMissed = 5;
  }

  reset() {
    this.score = 0;
    this.missed = 0;
  }
}

// 2. Класс для отрисовки
export class GameField {
  constructor(containerSelector, size = 4) {
    this.container = document.querySelector(containerSelector);
    this.size = size;
    this.cells = [];
    this.goblinElement = null;
  }

  init() {
    // Создаем сетку
    for (let i = 0; i < this.size * this.size; i++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      this.container.appendChild(cell);
      this.cells.push(cell);
    }

    // Создаем элемент гнома
    const img = document.createElement("img");
    img.src = goblinImgSrc;
    img.classList.add("goblin");
    this.goblinElement = img;
  }

  moveGoblin(index) {
    this.cells[index].append(this.goblinElement);
  }
}

// 3. Главный класс
export class GameController {
  constructor(field, state) {
    this.field = field;
    this.state = state;
    this.currentIndex = -1;
    this.timer = null;
    this.clickedInThisTurn = false; // Флаг, чтобы не считать промах, если кликнули
  }

  start() {
    this.field.init();
    this.field.container.addEventListener("click", (e) => this.handleClick(e));
    this.nextTurn();
  }

  nextTurn() {
    // Если игрок не кликнул за прошлый ход — засчитываем промах
    if (this.currentIndex !== -1 && !this.clickedInThisTurn) {
      this.state.missed++;
      console.log(`Пропущено: ${this.state.missed}`);
      if (this.state.missed >= this.state.maxMissed) {
        alert(`Игра окончена! Счёт: ${this.state.score}`);
        location.reload(); // Перезапуск
        return;
      }
    }

    this.clickedInThisTurn = false;

    // Генерируем новый индекс (не равный текущему)
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * this.field.cells.length);
    } while (newIndex === this.currentIndex);

    this.currentIndex = newIndex;
    this.field.moveGoblin(newIndex);

    // Запускаем таймер на 1 секунду
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.nextTurn(), 1000);
  }

  handleClick(e) {
    if (e.target.classList.contains("goblin")) {
      this.state.score++;
      this.clickedInThisTurn = true;
      e.target.remove(); // Гоблин исчезает при клике
      console.log(`Счёт: ${this.state.score}`);
    }
  }
}

// Запуск приложения
if (
  typeof document !== "undefined" &&
  document.querySelector(".game-container")
) {
  const game = new GameController(
    new GameField(".game-container"),
    new GameState(),
  );
  game.start();
}
