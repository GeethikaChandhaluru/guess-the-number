const r = require("raylib");
const game = require("./game");

const setup = () => {
    const world = {
        secretNumber: Math.ceil(Math.random() * 100),
        input: "",
        guess: "",
        attempts: 0,
        gameOver: false,
        userGuessed: "",
    };
    // console.log(world.secretNumber);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(600, 400, "Guess the number");
    r.SetTargetFPS(60);

    return world;
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.DARKGRAY);

    const img = r.LoadImage("./congrats.png");
    r.ImageResize(img, 100, 100);
    const texture = r.LoadTextureFromImage(img);

    if (world.gameOver) {
        r.DrawTexture(texture, 250, 260, r.WHITE);
    }

    r.DrawText(
        "Guess the number",
        r.GetScreenWidth() / 2 - 220,
        50,
        50,
        r.WHITE,
    );

    r.DrawText("Enter a number between 1 and 100", 110, 120, 20, r.BLACK);
    r.DrawRectangle(90, 140, 420, 60, r.LIGHTGRAY);
    r.DrawRectangleLines(90, 140, 420, 60, r.WHITE);
    r.DrawText(`${world.input}`, 100, 150, 40, r.BLACK);
    r.DrawText(`${world.userGuessed}`, 50, 220, 30, r.WHITE);

    r.EndDrawing();
};

const update = (world) => {
    game.process(world);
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
