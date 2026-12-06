const r = require("raylib");

const process = (world) => {
    if (world.gameOver) {
        return;
    }
    let pressed = r.GetCharPressed();

    while (pressed != 0) {
        world.input += String.fromCharCode(pressed);
        pressed = r.GetCharPressed();
        console.log(world.input);
    }

    if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
        world.input = world.input.slice(0, world.input.length - 1);
        console.log(world.input);
    }
    if (r.IsKeyPressed(r.KEY_ENTER)) {
        world.guess = Number(world.input);
        world.input = "";
        console.log(world.guess);
        if (world.guess) {
            world.attempts += 1;
            if (world.guess > world.secretNumber) {
                world.userGuessed = `            ${world.guess} is too high`;
            } else if (world.guess < world.secretNumber) {
                world.userGuessed = `            ${world.guess} is too low`;
            } else {
                world.userGuessed = `Yayyy you guessed it!! Attempts:${world.attempts}`;
                world.gameOver = true;
            }
        } else {
            world.userGuessed = "    You should enter a number";
        }
        world.guess = "";
    }
};
module.exports = {
    process,
};
