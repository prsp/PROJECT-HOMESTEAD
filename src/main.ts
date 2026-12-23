import Phaser from "phaser";
import { BootScene } from "./presentation/scenes/BootScene";
import { MainMenuScene } from "./presentation/scenes/MainMenuScene";
import { PrototypeScene } from "./presentation/scenes/PrototypeScene";
import "./styles.css";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "game-root",
  width: 960,
  height: 600,
  backgroundColor: "#18251e",
  pixelArt: true,
  roundPixels: true,
  antialias: false,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 960,
    height: 600
  },
  physics: {
    default: "arcade",
    arcade: { debug: false }
  },
  scene: [BootScene, MainMenuScene, PrototypeScene]
};

const game = new Phaser.Game(config);

window.addEventListener("beforeunload", () => game.destroy(true));
