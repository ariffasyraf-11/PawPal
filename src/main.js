import './style.css';
import { Game } from './game/Game.js';

const mount = document.querySelector('#game');
const status = document.querySelector('#scene-status');

if (!mount) {
  throw new Error('PawPal could not find the #game mount element.');
}

const game = new Game({ mount, onStatusChange: (message) => {
  if (status) status.textContent = message;
}});

game.init().catch((error) => {
  console.error('PawPal failed to initialise:', error);
  if (status) status.textContent = 'Unable to start the game. Please refresh.';
});
