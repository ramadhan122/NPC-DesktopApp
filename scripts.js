const sprite = document.getElementById("sprite");

const FRAME_WIDTH = 510;
const TOTAL_FRAME = 23;

let frame = 0;
setInterval(() =>  {
    sprite.style.backgroundPositionX = 
    `${-frame * FRAME_WIDTH}px`;

    frame++;

    if(frame >= TOTAL_FRAME) {
        frame = 0;
    }
},1000/12);