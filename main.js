const r = require("raylib");

const setup = () => {
    const world = {
        secretNumber: Math.ceil(Math.random() * 100),
        input: "",
        guess: "",
    };
    console.log(world.secretNumber);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(600, 400, "Guess the number");
    r.SetTargetFPS(60);

    return world;
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.DARKGRAY);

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
            if (world.guess > world.secretNumber) {
                console.log("Number is lower than you guess");
            } else if (world.guess < world.secretNumber) {
                console.log("Number is higher than you guess");
            } else {
                console.log("Yayyy you guessed it!");
            }
        } else {
            console.log("Enter a number");
        }
        world.guess = "";
    }

    r.EndDrawing();
};

const update = (world) => {
    //nothing
};

const loop = (world) => {
    while (!r.WindowShouldClose()) {
        draw(world);
        update(world);
    }
};

const main = () => {
    const world = setup();
    loop(world);
};

main();
