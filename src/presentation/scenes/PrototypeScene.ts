import Phaser from "phaser";
import { PLAYER_SPEED, TILE_SIZE, WORLD_SEED } from "../../core/constants";
import { generateWorld } from "../../world/WorldGenerator";
import type { Terrain } from "../../world/WorldGenerator";

export class PrototypeScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private debugText!: Phaser.GameObjects.Text;
  private debugVisible = true;

  constructor() {
    super("PrototypeScene");
  }

  create(): void {
    const world = generateWorld(WORLD_SEED);
    const worldWidth = world.width * TILE_SIZE;
    const worldHeight = world.height * TILE_SIZE;

    this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

    this.drawTerrain(world.tiles);

    const obstacles = this.physics.add.staticGroup();
    for (const item of world.obstacles) {
      const tree = this.add.rectangle(item.x, item.y, item.width, item.height, 0x34513a)
        .setStrokeStyle(2, 0x203b2b);
      this.physics.add.existing(tree, true);
      obstacles.add(tree);
    }

    const spawnX = Math.floor(world.width / 2) * TILE_SIZE + TILE_SIZE / 2;
    const spawnY = Math.floor(world.height / 2) * TILE_SIZE + TILE_SIZE / 2;
    // Use a generated texture rather than Phaser's internal default texture key.
    const playerTexture = "__HOMESTEAD_PLAYER";
    if (!this.textures.exists(playerTexture)) {
      const graphics = this.make.graphics({ x: 0, y: 0 });
      graphics.fillStyle(0xe8c987).fillRect(3, 1, 10, 7);
      graphics.fillStyle(0x6e4933).fillRect(2, 8, 12, 11);
      graphics.fillStyle(0x283b30).fillRect(3, 19, 4, 5).fillRect(9, 19, 4, 5);
      graphics.generateTexture(playerTexture, 16, 24);
      graphics.destroy();
    }
    this.player = this.physics.add.sprite(spawnX, spawnY, playerTexture)
      .setDisplaySize(20, 30)
      .setCollideWorldBounds(true);
    this.player.setDepth(10);
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    body.setSize(12, 18).setOffset(2, 4);
    this.physics.add.collider(this.player, obstacles);

    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys("W,A,S,D") as Record<string, Phaser.Input.Keyboard.Key>;

    this.debugText = this.add.text(12, 12, "", {
      fontFamily: "monospace", fontSize: "12px", color: "#e8e4c9",
      backgroundColor: "#17251dcc", padding: { x: 8, y: 6 }
    }).setScrollFactor(0).setDepth(1000);

    this.input.keyboard!.on("keydown-F1", this.toggleDebug, this);
    this.add.text(12, 570, "WASD / ARROWS MOVE  ·  F1 DEBUG  ·  ESC MENU", {
      fontFamily: "monospace", fontSize: "11px", color: "#e8e4c9",
      backgroundColor: "#17251dcc", padding: { x: 7, y: 4 }
    }).setScrollFactor(0).setDepth(1000);
    this.input.keyboard!.on("keydown-ESC", this.returnToMenu, this);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.keyboard?.off("keydown-F1", this.toggleDebug, this);
      this.input.keyboard?.off("keydown-ESC", this.returnToMenu, this);
    });

    this.registry.set("worldSeed", world.seed);
    this.registry.set("worldDimensions", { width: worldWidth, height: worldHeight });
  }

  update(): void {
    const left = this.cursors.left.isDown || this.keys.A!.isDown;
    const right = this.cursors.right.isDown || this.keys.D!.isDown;
    const up = this.cursors.up.isDown || this.keys.W!.isDown;
    const down = this.cursors.down.isDown || this.keys.S!.isDown;

    let x = Number(right) - Number(left);
    let y = Number(down) - Number(up);
    if (x !== 0 && y !== 0) {
      const length = Math.hypot(x, y);
      x /= length;
      y /= length;
    }
    this.player.setVelocity(x * PLAYER_SPEED, y * PLAYER_SPEED);

    if (this.debugVisible) {
      this.debugText.setText([
        "PROJECT HOMESTEAD · PHASE 0",
        `SEED: ${WORLD_SEED}`,
        `PLAYER: ${Math.round(this.player.x)}, ${Math.round(this.player.y)}`,
        `FPS: ${Math.round(this.game.loop.actualFps)}`
      ]);
    }
  }

  private toggleDebug(): void {
    this.debugVisible = !this.debugVisible;
    this.debugText.setVisible(this.debugVisible);
  }

  private returnToMenu(): void {
    this.scene.start("MainMenuScene");
  }

  private drawTerrain(tiles: Terrain[][]): void {
    const colors: Record<Terrain, number> = {
      grass: 0x527b4d,
      path: 0x9a865d,
      water: 0x3e7180,
      tree: 0x527b4d
    };
    const graphics = this.add.graphics();
    for (let y = 0; y < tiles.length; y += 1) {
      for (let x = 0; x < tiles[y]!.length; x += 1) {
        const terrain = tiles[y]![x]!;
        graphics.fillStyle(colors[terrain]);
        graphics.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        if (terrain === "grass" && (x * 7 + y * 11) % 9 === 0) {
          graphics.fillStyle(0x668e5d, 0.5);
          graphics.fillRect(x * TILE_SIZE + 7, y * TILE_SIZE + 8, 3, 3);
        }
        if (terrain === "path") {
          graphics.fillStyle(0xb09b6c, 0.35);
          graphics.fillRect(x * TILE_SIZE + 4, y * TILE_SIZE + 5, 5, 4);
        }
      }
    }
  }
}
