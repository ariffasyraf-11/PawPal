import { Application } from 'pixi.js';
import { GAME_SETTINGS } from '../config/settings.js';
import { AssetLoader } from './AssetLoader.js';
import { SceneManager } from './SceneManager.js';
import { MainScene } from '../scenes/MainScene.js';

export class Game {
  constructor({ mount, onStatusChange = () => {} }) {
    this.mount = mount;
    this.onStatusChange = onStatusChange;
    this.app = new Application();
    this.assetLoader = new AssetLoader();
    this.sceneManager = null;
    this.resizeObserver = null;
    this.initialised = false;
  }

  async init() {
    if (this.initialised) return;
    this.onStatusChange('Loading PixiJS environment…');
    await this.app.init({
      background: GAME_SETTINGS.backgroundColor,
      antialias: true,
      autoDensity: true,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      resizeTo: this.mount
    });

    this.mount.replaceChildren(this.app.canvas);
    this.app.canvas.setAttribute('aria-label', 'PawPal game scene');
    this.app.canvas.setAttribute('role', 'img');

    this.sceneManager = new SceneManager(this.app);
    await this.sceneManager.changeTo(MainScene, {
      onStatusChange: this.onStatusChange
    });

    this.initialised = true;
    this.onStatusChange('Mochi is settling into the new home.');
    this.resizeObserver = new ResizeObserver(() => {
      this.sceneManager?.currentScene?.resize?.(
        this.app.screen.width,
        this.app.screen.height
      );
    });
    this.resizeObserver.observe(this.mount);
  }

  destroy() {
    this.resizeObserver?.disconnect();
    this.sceneManager?.destroy();
    this.app.destroy(true, { children: true });
    this.initialised = false;
  }
}
