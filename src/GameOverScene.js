class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOverScene');
    }

    preload() {
        this.load.image('purple_circle', 'assets/purple_body_circle.png');
        this.load.image('smile', 'assets/face_smile_open_eye.png');
    }

    create(data) {
        const cx = 400;
        const score = data.score || 0;
        const smilesClicked = data.smilesClicked || 0;
        const frownsClicked = data.frownsClicked || 0;
        const smilesMissed = data.smilesMissed || 0;
        const totalClicks = smilesClicked + frownsClicked;
        const accuracy = totalClicks > 0 ? Math.round((smilesClicked / totalClicks) * 100) : 0;

        const demoBody = this.add.image(cx, 120, 'purple_circle').setScale(0.7);
        const demoFace = this.add.image(cx, 120, 'smile').setScale(0.7);

        this.tweens.add({
            targets: [demoBody, demoFace],
            scaleX: 0.8,
            scaleY: 0.8,
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.add.text(cx, 200, "Time's Up!", {
            fontSize: '48px',
            fontFamily: 'Arial',
            color: '#5b2c8e',
            fontStyle: 'bold',
            stroke: '#ffffff',
            strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(cx, 270, `Final Score: ${score}`, {
            fontSize: '40px',
            fontFamily: 'Arial',
            color: '#333333',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        let rating = 'Keep trying!';
        if (score >= 300) rating = 'Smile Master!';
        else if (score >= 200) rating = 'Amazing!';
        else if (score >= 100) rating = 'Great job!';
        else if (score >= 50) rating = 'Nice work!';

        this.add.text(cx, 320, rating, {
            fontSize: '26px',
            fontFamily: 'Arial',
            color: '#dd6600',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        const stats = [
            `Smiles clicked: ${smilesClicked}`,
            `Frowns clicked: ${frownsClicked}`,
            `Smiles missed: ${smilesMissed}`,
            `Accuracy: ${accuracy}%`
        ];

        stats.forEach((stat, i) => {
            this.add.text(cx, 380 + i * 28, stat, {
                fontSize: '16px',
                fontFamily: 'Arial',
                color: '#777777'
            }).setOrigin(0.5);
        });

        const retryBtn = this.add.text(cx, 500, '▶  Play Again  ▶', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#5b2c8e',
            fontStyle: 'bold',
            backgroundColor: '#e8d5f5',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        this.tweens.add({
            targets: retryBtn,
            alpha: 0.6,
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        retryBtn.on('pointerover', () => retryBtn.setStyle({ backgroundColor: '#d4b8e8' }));
        retryBtn.on('pointerout', () => retryBtn.setStyle({ backgroundColor: '#e8d5f5' }));
        retryBtn.on('pointerdown', () => {
            this.scene.start('GameScene');
        });

        const titleBtn = this.add.text(cx, 558, 'Title Screen', {
            fontSize: '18px',
            fontFamily: 'Arial',
            color: '#888888'
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        titleBtn.on('pointerover', () => titleBtn.setStyle({ color: '#5b2c8e' }));
        titleBtn.on('pointerout', () => titleBtn.setStyle({ color: '#888888' }));
        titleBtn.on('pointerdown', () => {
            this.scene.start('TitleScene');
        });

        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('GameScene');
        });
    }
}
