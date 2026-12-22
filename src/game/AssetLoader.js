import { Assets } from 'pixi.js';

export class AssetLoader {
  async loadBundle(name, assets) {
    if (!Array.isArray(assets) || assets.length === 0) return [];
    Assets.addBundle(name, Object.fromEntries(
      assets.map(({ alias, src }) => [alias, src])
    ));
    return Assets.loadBundle(name);
  }
}
