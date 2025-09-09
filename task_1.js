let test = 0, deg = 0;
do {
    if (test == 0) {
        deg = prompt("give me your deg bettwen 0 and 100");
    }
    else {
        deg = prompt("give me your real deg proooooo bettwen 0 and 100");
    }
    test++;
} while (deg > 100 || deg < 0);

if (deg > 85) {
    console.log("A");
}
else if (deg > 65) {
    console.log("B");
}
else if (deg > 50) {
    console.log("c");
}
else {
    console.log("D");
}