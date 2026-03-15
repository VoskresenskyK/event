/**
 * @jest-environment jsdom
 */

import { GameController, GameField, GameState } from "../app.js";

// Имитируем наличие DOM-структуры перед каждым тестом
describe("Game logic", () => {
  let state;
  let field;
  let controller;

  beforeEach(() => {
    // Чистим DOM перед каждым тестом
    document.body.innerHTML = '<div class="game-container"></div>';
    jest.useFakeTimers();

    state = new GameState();
    field = new GameField(".game-container");
    controller = new GameController(field, state);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllTimers();
    // Полностью очищаем body, чтобы в следующем тесте не было старых ячеек
    document.body.innerHTML = "";
  });

  test("should create 16 cells in the container", () => {
    controller.start();
    const cells = document.querySelectorAll(".cell");
    expect(cells.length).toBe(16);
  });

  test("should count miss if time is out without click", () => {
    controller.start();
    jest.advanceTimersByTime(1000);
    expect(state.missed).toBe(1);
  });

  test("should increment score when goblin is clicked", () => {
    controller.start();
    const goblin = document.querySelector(".goblin");
    goblin.click();
    expect(state.score).toBe(1);
  });
});
