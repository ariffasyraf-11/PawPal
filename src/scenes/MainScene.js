import { Container, Graphics, Text, TextStyle } from 'pixi.js';

export class MainScene {
  constructor(app, { onStatusChange = () => {} } = {}) {
    this.app = app;
    this.onStatusChange = onStatusChange;
    this.container = new Container();
    this.world = new Container();
    this.container.addChild(this.world);
    this.resizeHandler = () => this.resize(
      this.app.screen.width,
      this.app.screen.height
    );
  }

  async init() {
    this.onStatusChange('Building Mochi’s home…');
    this.drawEnvironment();
    this.drawPet();
    this.resize(this.app.screen.width, this.app.screen.height);
    this.app.renderer.on('resize', this.resizeHandler);
  }

  drawEnvironment() {
    const ground = new Graphics()
      .rect(0, 0, 1, 1).fill(0xdaf2ff);
    ground.label = 'environment-background';
    this.world.addChild(ground);

    const lawn = new Graphics()
      .rect(0, 0, 1, 1).fill(0xbce6bd);
    lawn.label = 'environment-ground';
    this.world.addChild(lawn);
    this.background = ground;
    this.lawn = lawn;

    const sun = new Graphics().circle(0, 0, 28).fill(0xffd166);
    sun.label = 'sun';
    this.world.addChild(sun);
    this.sun = sun;

    const cloud = new Graphics()
      .circle(0, 0, 17).circle(20, -5, 22).circle(43, 2, 16)
      .fill({ color: 0xffffff, alpha: 0.85 });
    cloud.label = 'cloud';
    this.world.addChild(cloud);
    this.cloud = cloud;
  }

  drawPet() {
    const pet = new Container();
    pet.label = 'mochi-placeholder';
    const body = new Graphics()
      .ellipse(0, 22, 57, 49).fill(0xc98b5d)
      .ellipse(0, -27, 47, 45).fill(0xd49a6c)
      .ellipse(-43, -35, 17, 28).fill(0x9b684c)
      .ellipse(43, -35, 17, 28).fill(0x9b684c)
      .ellipse(-16, -32, 5, 7).fill(0x293247)
      .ellipse(16, -32, 5, 7).fill(0x293247)
      .ellipse(0, -13, 7, 5).fill(0x40313a)
      .ellipse(0, 43, 30, 20).fill(0xf3d4b3)
      .ellipse(-32, 66, 16, 10).fill(0xb97d53)
      .ellipse(32, 66, 16, 10).fill(0xb97d53);
    pet.addChild(body);

    const collar = new Graphics()
      .arc(0, 0, 45, 0.25, Math.PI - 0.25)
      .stroke({ color: 0xff668a, width: 7 });
    pet.addChild(collar);
    const tag = new Graphics().circle(0, 9, 6).fill(0xffd166);
    pet.addChild(tag);

    const name = new Text({
      text: 'MOCHI',
      style: new TextStyle({
        fontFamily: 'Arial, sans-serif',
        fontSize: 13,
        fontWeight: 'bold',
        fill: '#40536b',
        letterSpacing: 2
      })
    });
    name.anchor.set(0.5);
    name.position.set(0, 95);
    pet.addChild(name);
    this.world.addChild(pet);
    this.pet = pet;
  }

  resize(width, height) {
    this.background?.clear().rect(0, 0, width, height).fill(0xdaf2ff);
    this.lawn?.clear().rect(0, height * 0.68, width, height * 0.32).fill(0xbce6bd);
    if (this.sun) this.sun.position.set(width - 55, 55);
    if (this.cloud) this.cloud.position.set(width * 0.2, height * 0.2);
    if (this.pet) {
      this.pet.position.set(width / 2, height * 0.53);
      this.pet.scale.set(Math.min(width / 440, 1));
    }
  }

  destroy() {
    this.app.renderer.off('resize', this.resizeHandler);
    this.container.destroy({ children: true });
  }
}
