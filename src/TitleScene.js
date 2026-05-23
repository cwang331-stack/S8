class TitleScene extends Phaser.Scene {
    constructor() {
        super('TitleScene');
    }

    preload() {
        this.load.image('purple_circle', 'assets/purple_body_circle.png');
        this.load.image('smile', 'assets/face_smile_open_eye.png');
        this.load.image('frown', 'assets/face_frown_open_eye.png');
    }

    create() {
        const cx = 400;

        this.add.text(cx, 80, 'FaceClicker', {
            fontSize: '56px',
            fontFamily: 'Arial',
            color: '#5b2c8e',
            fontStyle: 'bold',
            stroke: '#ffffff',
            strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(cx, 140, 'Catch the smiles before they fall away!', {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#666666'
        }).setOrigin(0.5);

        const rules = [
            '😊  Click a smiling face  →  +10 points',
            '☹️  Click a frowning face  →  -5 points',
            '⬇️  Faces fall from the sky — be quick!',
            '⏱️  You have 30 seconds',
            '📈  It gets faster as time runs on'
        ];

        rules.forEach((rule, i) => {
            this.add.text(cx, 200 + i * 34, rule, {
                fontSize: '18px',
                fontFamily: 'Arial',
                color: '#444444'
            }).setOrigin(0.5);
        });

        const smileBody = this.add.image(cx - 80, 430, 'purple_circle').setScale(0.7);
        const smileFace = this.add.image(cx - 80, 430, 'smile').setScale(0.7);
        this.add.text(cx - 80, 470, '+10', {
            fontSize: '22px',
            fontFamily: 'Arial',
            color: '#00bb44',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        const frownBody = this.add.image(cx + 80, 430, 'purple_circle').setScale(0.7);
        const frownFace = this.add.image(cx + 80, 430, 'frown').setScale(0.7);
        this.add.text(cx + 80, 470, '-5', {
            fontSize: '22px',
            fontFamily: 'Arial',
            color: '#cc0000',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.tweens.add({
            targets: [smileBody, smileFace],
            y: 420,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.tweens.add({
            targets: [frownBody, frownFace],
            y: 440,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        const startBtn = this.add.text(cx, 540, '▶  Click to Start  ▶', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#5b2c8e',
            fontStyle: 'bold',
            backgroundColor: '#e8d5f5',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        this.tweens.add({
            targets: startBtn,
            alpha: 0.6,
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        startBtn.on('pointerover', () => startBtn.setStyle({ backgroundColor: '#d4b8e8' }));
        startBtn.on('pointerout', () => startBtn.setStyle({ backgroundColor: '#e8d5f5' }));
        startBtn.on('pointerdown', () => {
            this.scene.start('GameScene');
        });

        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('GameScene');
        });
    }
}
