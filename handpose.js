// handpose.js

let video;
let hands = [];
let img; 
let fx = 0, fy = 0;
let handpose;

function preload() {
  img = loadImage("iron.png");
  handpose = ml5.handPose({ flipped: true });
}

function setupCameraAndHand() {
  video = createCapture(VIDEO, { flipped: true });
  video.size(600, 600);
  video.hide();
  handpose.detectStart(video, gotHands);
}

function updateHandPosition() {
  if (hands.length > 0) {
    let idx = hands[0].keypoints[8]; // 검지 끝
    let targetX = map(idx.x, 0, video.width, 0, width);
    let targetY = map(idx.y, 0, video.height, 0, height);
    let d = dist(fx, fy, targetX, targetY);
    if (d < 5) {
      fx = targetX;
      fy = targetY;
    } else {
      fx = lerp(fx, targetX, 0.4);
      fy = lerp(fy, targetY, 0.4);
    }
  }
}

function gotHands(results) {
  hands = results;
}
