const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#ffffff',
    scene: [TitleScene, GameScene, GameOverScene]
};

const game = new Phaser.Game(config);
