class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    preload() {
        const colors = ['blue', 'green', 'pink', 'purple', 'red', 'yellow'];
        const shapes = ['circle', 'rhombus', 'square'];
        colors.forEach(color => {
            shapes.forEach(shape => {
                this.load.image(`${color}_${shape}`, `assets/${color}_body_${shape}.png`);
            });
        });
        this.load.image('smile', 'assets/face_smile_open_eye.png');
        this.load.image('smile2', 'assets/face_smile_open_eye_2.png');
        this.load.image('smile3', 'assets/face_smile_open_eye_3.png');
        this.load.image('smile_closed', 'assets/face_smile_closed_eye.png');
        this.load.image('frown', 'assets/face_frown_open_eye.png');
        this.load.image('frown2', 'assets/face_frown_open_eye_2.png');
        this.load.image('frown_closed', 'assets/face_frown_closed_eye.png');
        this.load.image('frown_closed2', 'assets/face_frown_closed_eye_2.png');
        this.load.image('grimace', 'assets/face_grimace_open_eye.png');
    }

    create() {
        this.score = 0;
        this.timeLeft = 30;
        this.smilesClicked = 0;
        this.frownsClicked = 0;
        this.smilesMissed = 0;
        this.nextSpawn = 0;
        this.characters = [];
        this.gameOver = false;

        this.scoreText = this.add.text(16, 12, 'Score: 0', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#333333',
            fontStyle: 'bold'
        }).setDepth(100);

        this.timerText = this.add.text(784, 12, '30', {
            fontSize: '42px',
            fontFamily: 'Arial',
            color: '#5b2c8e',
            fontStyle: 'bold'
        }).setOrigin(1, 0).setDepth(100);

        this.add.text(784, 56, 'seconds', {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#999999'
        }).setOrigin(1, 0).setDepth(100);

        this.timerBarBg = this.add.rectangle(400, 80, 768, 8, 0xe0e0e0).setDepth(100);
        this.timerBar = this.add.rectangle(16, 76, 768, 8, 0x5b2c8e).setOrigin(0, 0.5).setDepth(100);

        this.timerEvent = this.time.addEvent({
            delay: 1000,
            callback: this.onSecondTick,
            callbackScope: this,
            loop: true
        });
    }

    onSecondTick() {
        if (this.gameOver) return;
        this.timeLeft--;
        this.timerText.setText(String(this.timeLeft));

        const ratio = this.timeLeft / 30;
        this.timerBar.width = 768 * ratio;

        if (this.timeLeft <= 5) {
            this.timerText.setColor('#cc0000');
            this.timerBar.setFillStyle(0xcc0000);
            this.tweens.add({
                targets: this.timerText,
                scaleX: 1.15,
                scaleY: 1.15,
                duration: 100,
                yoyo: true
            });
        } else if (this.timeLeft <= 10) {
            this.timerText.setColor('#dd6600');
            this.timerBar.setFillStyle(0xdd6600);
        }

        if (this.timeLeft <= 0) {
            this.endGame();
        }
    }

    update(time, delta) {
        if (this.gameOver) return;

        const elapsed = 30 - this.timeLeft;
        const difficulty = Math.min(elapsed / 30, 1);
        const spawnInterval = 1200 - difficulty * 600;

        if (time > this.nextSpawn) {
            this.spawnFace();
            this.nextSpawn = time + spawnInterval + Phaser.Math.Between(-150, 150);
        }

        const fallSpeed = (1.2 + difficulty * 0.8) * (delta / 8);

        for (let i = this.characters.length - 1; i >= 0; i--) {
            const ch = this.characters[i];
            if (ch.clicked) continue;

            ch.body.y += fallSpeed;
            ch.face.y += fallSpeed;

            if (ch.body.y > 680) {
                if (ch.isSmile) this.smilesMissed++;
                ch.body.destroy();
                ch.face.destroy();
                this.characters.splice(i, 1);
            }
        }
    }

    spawnFace() {
        const colors = ['blue', 'green', 'pink', 'purple', 'red', 'yellow'];
        const shapes = ['circle', 'rhombus', 'square'];
        const color = Phaser.Utils.Array.GetRandom(colors);
        const shape = Phaser.Utils.Array.GetRandom(shapes);

        const roll = Phaser.Math.Between(1, 100);
        let faceKey, isSmile;

        if (roll <= 50) {
            const smileKeys = ['smile', 'smile2', 'smile3'];
            faceKey = Phaser.Utils.Array.GetRandom(smileKeys);
            isSmile = true;
        } else if (roll <= 65) {
            faceKey = 'smile_closed';
            isSmile = true;
        } else if (roll <= 85) {
            const frownKeys = ['frown', 'frown2'];
            faceKey = Phaser.Utils.Array.GetRandom(frownKeys);
            isSmile = false;
        } else if (roll <= 95) {
            const frownKeys = ['frown_closed', 'frown_closed2'];
            faceKey = Phaser.Utils.Array.GetRandom(frownKeys);
            isSmile = false;
        } else {
            faceKey = 'grimace';
            isSmile = false;
        }

        const bodyKey = `${color}_${shape}`;
        const x = Phaser.Math.Between(60, 740);
        const y = -80;

        const body = this.add.image(x, y, bodyKey).setScale(0.7).setAlpha(0.9);
        const face = this.add.image(x, y, faceKey).setScale(0.7);

        body.setInteractive();
        face.setInteractive();

        const ch = {
            body, face,
            isSmile,

            clicked: false
        };

        const clickHandler = () => this.onClick(ch);
        body.on('pointerdown', clickHandler);
        face.on('pointerdown', clickHandler);

        this.tweens.add({
            targets: [body, face],
            scaleX: 0.85,
            scaleY: 0.85,
            duration: 200,
            ease: 'Back.easeOut'
        });

        this.characters.push(ch);
    }

    onClick(ch) {
        if (ch.clicked || this.gameOver) return;
        ch.clicked = true;

        const x = ch.body.x;
        const y = ch.body.y;

        if (ch.isSmile) {
            this.score += 10;
            this.smilesClicked++;
            this.scoreText.setText(`Score: ${this.score}`);
            this.showPopText(x, y - 40, '+10', '#00bb44');
            this.popOff(ch);
        } else {
            this.score = Math.max(0, this.score - 5);
            this.frownsClicked++;
            this.scoreText.setText(`Score: ${this.score}`);
            this.showPopText(x, y - 40, '-5', '#cc0000');
            this.cameras.main.shake(120, 0.008);
            this.shrinkOff(ch);
        }
    }

    popOff(ch) {
        this.tweens.add({
            targets: [ch.body, ch.face],
            scaleX: 1.1,
            scaleY: 1.1,
            alpha: 0,
            duration: 250,
            ease: 'Power2',
            onComplete: () => {
                ch.body.destroy();
                ch.face.destroy();
                const idx = this.characters.indexOf(ch);
                if (idx !== -1) this.characters.splice(idx, 1);
            }
        });
    }

    shrinkOff(ch) {
        this.tweens.add({
            targets: [ch.body, ch.face],
            scaleX: 0,
            scaleY: 0,
            alpha: 0,
            duration: 180,
            ease: 'Power2',
            onComplete: () => {
                ch.body.destroy();
                ch.face.destroy();
                const idx = this.characters.indexOf(ch);
                if (idx !== -1) this.characters.splice(idx, 1);
            }
        });
    }

    showPopText(x, y, text, color) {
        const pop = this.add.text(x, y, text, {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: color,
            fontStyle: 'bold',
            stroke: '#ffffff',
            strokeThickness: 3
        }).setOrigin(0.5).setDepth(90);

        this.tweens.add({
            targets: pop,
            y: y - 50,
            alpha: 0,
            duration: 800,
            ease: 'Power2',
            onComplete: () => pop.destroy()
        });
    }

    endGame() {
        this.gameOver = true;
        this.timerEvent.remove(false);

        this.characters.forEach(ch => {
            ch.body.destroy();
            ch.face.destroy();
        });
        this.characters = [];

        this.tweens.add({
            targets: [this.scoreText, this.timerText, this.timerBar, this.timerBarBg],
            alpha: 0,
            duration: 300
        });

        this.time.delayedCall(500, () => {
            this.scene.start('GameOverScene', {
                score: this.score,
                smilesClicked: this.smilesClicked,
                frownsClicked: this.frownsClicked,
                smilesMissed: this.smilesMissed
            });
        });
    }
}
