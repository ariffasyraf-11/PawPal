import { Container, Text, TextStyle } from 'pixi.js';

export class BootScene {
  constructor(app) {
    this.app = app;
    this.container = new Container();
  }

  async init() {
    const label = new Text({
      text: 'Preparing PawPal…',
      style: new TextStyle({
        fontFamily: 'Arial, sans-serif',
        fontSize: 18,
        fill: '#40536b'
      })
    });
    label.anchor.set(0.5);
    label.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
    this.container.addChild(label);
  }
}
