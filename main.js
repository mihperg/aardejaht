console.log("Mäng algas");

const playerName = 'Chuck Norris'

console.log(playerName);

let playerX = 2;
let playerY = 0;

console.log(playerName + " on asukohal x= " + playerX + " y= " + playerY);

const map = [
    "###########",
    "#...#.....#",
    "#...#.....#",
    "#...#.....#",
    "#...#.....#",
    "#...#.....#",
    "###########",
];


 for (let y = 0; y < map.length; y++) {
    let row = map[y];

    for (let x = 0; x < row.length; x++) {
        let tile = row[x];
        console.log("x = " + x + ", y = " + y + ": " + tile);
    }
 }