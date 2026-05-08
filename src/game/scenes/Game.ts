import { Scene } from "phaser";

export class Game extends Scene {
    constructor() {
        super("Game");
    }

    preload() {
        this.load.spritesheet("luffy", "/assets/luffy.png", {
            frameWidth: 39,
            frameHeight: 55,
        });
    }

    create() {
        this.anims.create({
            key: "idle",
            frames: this.anims.generateFrameNumbers("luffy", {
                start: 0,
                end: 6,
            }),
            frameRate: 6,
            repeat: -1,
        });

        const player = this.add.sprite(
            window.innerWidth / 2,
            window.innerHeight / 2,
            "luffy",
        );

        player.play("idle");
    }

    changeScene() {}
}

