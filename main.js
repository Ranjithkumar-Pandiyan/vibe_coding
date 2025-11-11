// Using global kaboom from script tag in index.html

kaboom({
	global: true,
	debug: false,
	background: [17, 17, 17],
	scale: 1,
});

// World settings
setGravity(1200);

// Colors
const COLOR_PLAYER = rgb(90, 200, 255);
const COLOR_PLATFORM = rgb(180, 180, 180);
const COLOR_GOAL = rgb(120, 255, 120);

// Player config
const MOVE_SPEED = 260;
const JUMP_FORCE = 680;

// Scene
scene("game", () => {
	// Player entity (square)
	const player = add([
		rect(32, 32),
		area(),
		body(),
		anchor("center"),
		color(COLOR_PLAYER),
		pos(0, -100),
		outline(2, rgb(20, 20, 20)),
	]);

	// Platforms helper
	function platform(x, y, w, h = 24) {
		return add([
			pos(x, y),
			rect(w, h),
			area(),
			body({ isStatic: true }),
			color(COLOR_PLATFORM),
			outline(1, rgb(20, 20, 20)),
		]);
	}

	// Level layout (simple)
	platform(-400, 200, 900, 36);        // ground
	platform(150, 120, 160, 20);
	platform(-100, 40, 160, 20);
	platform(-320, -40, 120, 20);
	platform(-40, -120, 140, 20);
	platform(260, -180, 160, 20);

	// A small "goal" block to reach
	const goal = add([
		pos(320, -220),
		rect(24, 24),
		area(),
		body({ isStatic: true }),
		color(COLOR_GOAL),
		outline(2, rgb(20, 20, 20)),
		"goal",
	]);

	// Camera follow
	onUpdate(() => {
		camPos(vec2(player.pos.x, player.pos.y));
		// Optional slight zoom
		camScale(1.2);
	});

	// Movement
	onKeyDown("left", () => {
		player.move(-MOVE_SPEED, 0);
	});
	onKeyDown("a", () => {
		player.move(-MOVE_SPEED, 0);
	});
	onKeyDown("right", () => {
		player.move(MOVE_SPEED, 0);
	});
	onKeyDown("d", () => {
		player.move(MOVE_SPEED, 0);
	});

	// Jumping (only if grounded)
	function tryJump() {
		if (player.isGrounded()) {
			player.jump(JUMP_FORCE);
		}
	}
	onKeyPress("space", tryJump);
	onKeyPress("w", tryJump);
	onKeyPress("up", tryJump);

	// Simple reset if you fall
	onUpdate(() => {
		if (player.pos.y > 1000) {
			go("game");
		}
	});

	// Win condition
	player.onCollide("goal", () => {
		go("win");
	});
});

scene("win", () => {
	add([
		text("You win!\nPress R to restart", {
			size: 32,
			align: "center",
		}),
		anchor("center"),
		pos(center()),
		color(rgb(255, 255, 255)),
	]);

	onKeyPress("r", () => go("game"));
});

go("game");


