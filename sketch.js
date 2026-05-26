/*
* p5.mapper
* https://github.com/jdeboi/p5.mapper
*
* Jenna deBoisblanc
* jdeboi.com
*
*/

let pMapper;
let quadMap;

let video;
let isPlaying = false;

let myFont;


function preload() {
    myFont = loadFont('assets/Roboto.ttf');
    video = createVideo(['assets/v-web-0.mp4']);
    //video = createVideo(['https://faltas.crd.co/assets/videos/vkleid.mp4']);
    video.hide();
}

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);

    textFont(myFont);
    textAlign(CENTER);
    textSize(20);

    pMapper = createProjectionMapper(this);
    // quadMap = pMapper.createQuadMap(video.width, video.height);
    quadMap = pMapper.createPolyMap(9);
    pMapper.load("maps/map.json");
    pMapper.toggleCalibration();

    video.noLoop();
    video.play();
    video.pause();
}

function draw() {
    background(0);

    // displayFrameRate();

     quadMap.displayTexture(video);

    if (isPlaying) {
        // quadMap.displayTexture(video);
    }
    else {
        fill(0);
        text("M to toggle mapping", 0, 70);
        text("F: Fullscreen, P: Replay, Space: Pause", 0, 100);

    }
}

function keyPressed() {
    switch (key) {
        case 'm':
            pMapper.toggleCalibration();
            break;
        case 'f':
            let fs = fullscreen();
            fullscreen(!fs);
            break;
        case 'p':
            video.stop();
            video.play();
            isPlaying=true;
            break;
        case ' ':
          video.pause();
          isPlaying=false;
          break;
        case 'l':
            pMapper.load("maps/map.json");
            break;
        case 's':
            pMapper.save("map.json");
            break;


    }
}

// function mousePressed() {
//     isPlaying = true;
//     video.loop();
// }

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

function displayFrameRate() {
    fill(255);
    noStroke();
    text(round(frameRate()), -width / 2 + 20, -height / 2 + 20);
}
