// sketch.js

let balls = [];
let score = 0;
let gameOver = false;
let gameStartTime;

function setup() {
  createCanvas(800, 600);
  setupCameraAndHand();
  gameStartTime = millis();
}

function draw() {
  image(video, 0, 0, width, height);

  let now = millis();

  // 게임 오버 처리
  if (now - gameStartTime > 30000) {
    gameOver = true;
  }

  // 손 추적 업데이트
  updateHandPosition();

  // 아이언맨 이미지 출력
  image(img, fx - 25, fy - 25, 50, 50);  // 중심 기준 위치로 보정

  // 공 처리
  for (let i = balls.length - 1; i >= 0; i--) {
    balls[i].show();

    if (!gameOver) {
      // 아이언맨 이미지의 중심
      let imgCenterX = fx;
      let imgCenterY = fy;

      let d = dist(imgCenterX, imgCenterY, balls[i].x, balls[i].y);
      if (d < (balls[i].r / 2 + 25)) {
        // 충돌 처리
        if (balls[i].isBad) {
          score = max(0, score - 1);  // 점수 감소, 최소 0
        } else {
          score += 1;  // 점수 증가
        }
        balls.splice(i, 1); // 공 제거
        continue;
      }
    }

    // 공 시간 초과 제거
    if (now - balls[i].createdAt > 3000) {
      balls.splice(i, 1);
    }
  }

  // 새로운 공 생성
  if (!gameOver && balls.length < 5 && random(1) < 0.02) {
    balls.push(new Ball());
  }
  
  noStroke();

  // 점수 출력
  fill(255, 255, 0);
  textSize(32);
  text("Score: " + score, 70, 40);

  // 게임 오버 메시지
  if (gameOver) {
    fill(255, 0, 0);
    textSize(48);
    textAlign(CENTER, CENTER);
    text("Game Over", width / 2, height / 2);
  }
  
  // 남은 시간 계산 및 출력
  let totalTime = 30000; // 전체 시간: 30초 (ms)
  let timeLeft = max(0, floor((totalTime - (now - gameStartTime)) / 1000));

  fill(0, 255, 0);
  textSize(32);
  text("Time Left: " + timeLeft, width - 200, 40);
}

class Ball {
  constructor() {
    this.x = random(width);
    this.y = random(height - 100);
    this.r = 40;
    this.createdAt = millis();
    this.isBad = random(1) < 0.2; // 20% 확률로 나쁜 공
  }

  show() {
    if (this.isBad) {
      fill(255, 0, 0);
      noStroke();
      circle(this.x, this.y, this.r);
      
      // X 표시
      stroke(255);
      strokeWeight(4);
      line(this.x - 10, this.y - 10, this.x + 10, this.y + 10);
      line(this.x + 10, this.y - 10, this.x - 10, this.y + 10);
    } else {
      fill(255);
      noStroke();
      circle(this.x, this.y, this.r);
    }
  }
}

