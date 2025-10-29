// make the points go around the circle
// add velocity to the right tz = tz + t

// initial center of circle x = 150, y = 150
// radius = 100
// sun moves tz = 150  + 1.5
// x = arc in degrees 360 / 5

let x = 0,
    tx = 50,
    ty = 150,
    tz = 50;
const t = 5;
let count = 360 / t;

let id = 1;
let b;
let c;

function draw() {
    "use strict";
    b.style.width = "100%";
    // make blue earth
    c.beginPath();
    c.rect(tx, ty, 3, 3);
    c.fillStyle = '#00f';
    c.fill();
    // make yellow sun and move-it
    console.log(tz);
    c.beginPath();
    c.rect(tz, 150, 1.5, 1.5);
    c.fillStyle = '#ff0';
    c.fill();
    // make first big sun
    if (tz === 77) {
        c.beginPath();
        c.arc(tz, 150, 10, 0, 2 * Math.PI);
        c.stroke();
        c.fillStyle = '#ff0';
        c.fill();
    }
    // make earth rotate around sun
    ty = Math.sin(x * Math.PI / 180) * 100 + 150;
    tx = Math.cos(x * Math.PI / 180) * 100 + tz;
    // the -t makes ccw
    x = x - t;
    tz = tz + 1.5;
    // make big sun at orbit intersects
    count = count + t;
    if (tz === 185 || tz === 293 || tz === 401 || tz === 509 || tz === 617 || tz === 725 || tz === 833 || tz === 941 || tz === 1049) {
        c.beginPath();
        c.arc(tz, 150, 10, 0, 2 * Math.PI);
        c.stroke();
        c.fillStyle = '#ff0';
        c.fill();
    // clear canvas and start over
    } else if (tz > 1049) {
        c.clearRect(0, 0, b.width, b.height);
        x = 0;
        tx = 50;
        ty = 150;
        tz = 50;
/*        clearInterval(id);*/
    }
}

function init() {
    "use strict";
    b = document.getElementById('can');
    c = b.getContext('2d');
    id = setInterval(draw, 10);
}
init();