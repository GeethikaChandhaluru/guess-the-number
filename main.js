const r = require("raylib");

const setup = () => {
    const world = {
        secretNumber: Math.ceil(Math.random() * 100),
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

    const pressed = r.GetCharPressed();
    if (pressed != 0) {
        world.guess += String.fromCharCode(pressed);
    }
    if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
        world.guess = world.guess.slice(0, world.guess.length - 1);
    }
    if (r.IsKeyPressed(r.KEY_ENTER)) {
        console.log(world.guess);
        if (world.guess == world.secretNumber) {
            console.log("Yayyyy");
            world.guess = "";
        } else {
            console.log("Nope");
            world.guess = "";
        }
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
