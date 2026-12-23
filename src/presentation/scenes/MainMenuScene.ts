import Phaser from "phaser";

export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super("MainMenuScene");
  }

  create(): void {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0x18251e);
    this.add.text(width / 2, 170, "PROJECT HOMESTEAD", {
      fontFamily: "monospace", fontSize: "38px", color: "#e8e4c9",
      fontStyle: "bold"
    }).setOrigin(0.5);
    this.add.text(width / 2, 224, "A LIVING WORLD PROTOTYPE", {
      fontFamily: "monospace", fontSize: "14px", color: "#9caf91",
      letterSpacing: 3
    }).setOrigin(0.5);

    const button = this.add.rectangle(width / 2, 340, 220, 58, 0x8caa70)
      .setStrokeStyle(2, 0xc7d8a4)
      .setInteractive({ useHandCursor: true });
    const label = this.add.text(width / 2, 340, "START EXPLORING", {
      fontFamily: "monospace", fontSize: "16px", color: "#17251d",
      fontStyle: "bold"
    }).setOrigin(0.5);

    button.on("pointerover", () => button.setFillStyle(0xa7c58a));
    button.on("pointerout", () => button.setFillStyle(0x8caa70));
    button.on("pointerdown", () => this.scene.start("PrototypeScene"));
    label.setDepth(1);

    this.add.text(width / 2, 470, "WASD / ARROWS TO MOVE   ·   F1 DEBUG", {
      fontFamily: "monospace", fontSize: "12px", color: "#718675"
    }).setOrigin(0.5);
  }
}
