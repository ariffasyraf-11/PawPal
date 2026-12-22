import { Container } from 'pixi.js';

export class SceneManager {
  constructor(app) {
    this.app = app;
    this.currentScene = null;
    this.root = new Container();
    this.app.stage.addChild(this.root);
  }

  async changeTo(SceneClass, options = {}) {
    if (this.currentScene?.destroy) {
      this.currentScene.destroy();
    }
    this.root.removeChildren();
    const scene = new SceneClass(this.app, options);
    this.currentScene = scene;
    this.root.addChild(scene.container);
    await scene.init?.();
    return scene;
  }

  destroy() {
    this.currentScene?.destroy?.();
    this.root.destroy({ children: true });
    this.currentScene = null;
  }
}
