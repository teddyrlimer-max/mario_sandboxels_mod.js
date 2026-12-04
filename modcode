// Mario, Koopas, Shells, and Bowser Mod for Sandboxels

// 1. MARIO (Two-pixel structure: Red Head on top, Blue Body on bottom)
elements.mario = {
    color: ["#ff0000", "#0000ff"],
    category: "life",
    state: "solid",
    density: 1000,
    related: ["mario_head"],
    // Spawns the blue body and places the red head directly above it
    onPlace: function(pixel) {
        pixel.color = "#0000ff";
        pixel.dir = Math.random() < 0.5 ? 1 : -1;
        if (isEmpty(pixel.x, pixel.y - 1)) {
            createPixel("mario_head", pixel.x, pixel.y - 1);
            pixelMap[pixel.x][pixel.y - 1].color = "#ff0000";
        }
    },
    tick: function(pixel) {
        if (pixel.dir === undefined) pixel.dir = Math.random() < 0.5 ? 1 : -1;

        // Keep head attached; if missing (and not mid-jump), recreate it
        let hasHead = !isEmpty(pixel.x, pixel.y - 1) && pixelMap[pixel.x][pixel.y - 1].element === "mario_head";
        if (!hasHead && isEmpty(pixel.x, pixel.y - 1)) {
            createPixel("mario_head", pixel.x, pixel.y - 1);
            pixelMap[pixel.x][pixel.y - 1].color = "#ff0000";
            hasHead = true;
        }

        // Helper to move both body and head together safely
        function moveMario(dx, dy) {
            let nx = pixel.x + dx;
            let ny = pixel.y + dy;
            if (!outOfBounds(nx, ny) && isEmpty(nx, ny)) {
                if (hasHead) {
                    if (!outOfBounds(nx, ny - 1) && (isEmpty(nx, ny - 1) || (nx === pixel.x && ny - 1 === pixel.y))) {
                        let oldHeadX = pixel.x;
                        let oldHeadY = pixel.y - 1;
                        movePixel(pixel, nx, ny);
                        if (!isEmpty(oldHeadX, oldHeadY) && pixelMap[oldHeadX][oldHeadY].element === "mario_head") {
                            movePixel(pixelMap[oldHeadX][oldHeadY], nx, ny - 1);
                        }
                        return true;
                    }
                } else {
                    movePixel(pixel, nx, ny);
                    return true;
                }
            }
            return false;
        }

        // Check directly below Mario for Koopas or Shells to stomp
        if (!outOfBounds(pixel.x, pixel.y + 1) && !isEmpty(pixel.x, pixel.y + 1)) {
            let below = pixelMap[pixel.x][pixel.y + 1];
            if (below.element === "koopa") {
                changePixel(below, "koopa_shell");
                below.dir = pixel.dir;
                pixel.jump = 4; // Bounce upward after stomping
            } else if (below.element === "koopa_shell") {
                below.dir = pixel.dir; // Kick the shell
                pixel.jump = 3;
            }
        }

        // Handle upward jump momentum vs. gravity
        if (pixel.jump && pixel.jump > 0) {
            if (moveMario(0, -1)) {
                pixel.jump--;
            } else {
                pixel.jump = 0;
            }
        } else {
            // Apply gravity if nothing is beneath Mario
            if (moveMario(0, 1)) {
                return;
            }
        }

        // Look ahead for Koopas to jump over/onto, or walls to turn around
        let frontX = pixel.x + pixel.dir;
        if (!outOfBounds(frontX, pixel.y) && !isEmpty(frontX, pixel.y)) {
            let frontPixel = pixelMap[frontX][pixel.y];
            if (frontPixel.element === "koopa" && (!pixel.jump || pixel.jump === 0)) {
                pixel.jump = 4; // Jump when approaching a Koopa
            } else if (frontPixel.element !== "koopa_shell") {
                pixel.dir *= -1; // Turn around at walls
            }
        }

        // Walk horizontally
        if (Math.random() < 0.4) {
            if (!moveMario(pixel.dir, 0)) {
                pixel.dir *= -1;
            }
        }
    }
};

elements.mario_head = {
    color: "#ff0000",
    category: "life",
    state: "solid",
    density: 1000,
    hidden: true,
    tick: function(pixel) {
        // Delete orphaned head if Mario's body was destroyed
        if (outOfBounds(pixel.x, pixel.y + 1) || isEmpty(pixel.x, pixel.y + 1) || pixelMap[pixel.x][pixel.y + 1].element !== "mario") {
            deletePixel(pixel.x, pixel.y);
        }
    }
};

// 2. KOOPA (Single green pixel that patrols back and forth)
elements.koopa = {
    color: "#00cc00",
    category: "life",
    state: "solid",
    density: 950,
    tick: function(pixel) {
        if (pixel.dir === undefined) pixel.dir = Math.random() < 0.5 ? 1 : -1;

        // Gravity
        if (!outOfBounds(pixel.x, pixel.y + 1) && isEmpty(pixel.x, pixel.y + 1)) {
            movePixel(pixel, pixel.x, pixel.y + 1);
            return;
        }

        // Patrol horizontally on the floor
        if (Math.random() < 0.35) {
            let nx = pixel.x + pixel.dir;
            if (!outOfBounds(nx, pixel.y) && isEmpty(nx, pixel.y)) {
                movePixel(pixel, nx, pixel.y);
            } else {
                pixel.dir *= -1;
            }
        }
    }
};

// 3. KOOPA SHELL (Visually identical green pixel that bounces rapidly along the floor)
elements.koopa_shell = {
    color: "#00cc00",
    category: "life",
    state: "solid",
    density: 1100,
    tick: function(pixel) {
        if (pixel.dir === undefined) pixel.dir = Math.random() < 0.5 ? 1 : -1;

        // Gravity
        if (!outOfBounds(pixel.x, pixel.y + 1) && isEmpty(pixel.x, pixel.y + 1)) {
            movePixel(pixel, pixel.x, pixel.y + 1);
            return;
        }

        // Fast horizontal sliding and wall bouncing
        let nx = pixel.x + pixel.dir;
        if (!outOfBounds(nx, pixel.y)) {
            if (isEmpty(nx, pixel.y)) {
                movePixel(pixel, nx, pixel.y);
            } else {
                let target = pixelMap[nx][pixel.y];
                // Knock out other Koopas in its path
                if (target.element === "koopa") {
                    deletePixel(nx, pixel.y);
                    movePixel(pixel, nx, pixel.y);
                } else {
                    // Bounce off walls or other obstacles
                    pixel.dir *= -1;
                }
            }
        } else {
            pixel.dir *= -1;
        }
    }
};

// 4. BOWSER (Two-pixel structure: Green Top, Tan Bottom, breathes fire)
elements.bowser = {
    color: ["#008800", "#d2b48c"],
    category: "life",
    state: "solid",
    density: 1500,
    related: ["bowser_top"],
    onPlace: function(pixel) {
        pixel.color = "#d2b48c"; // Tan bottom
        pixel.dir = Math.random() < 0.5 ? 1 : -1;
        if (isEmpty(pixel.x, pixel.y - 1)) {
            createPixel("bowser_top", pixel.x, pixel.y - 1);
            pixelMap[pixel.x][pixel.y - 1].color = "#008800"; // Green top
        }
    },
    tick: function(pixel) {
        if (pixel.dir === undefined) pixel.dir = Math.random() < 0.5 ? 1 : -1;

        let hasTop = !isEmpty(pixel.x, pixel.y - 1) && pixelMap[pixel.x][pixel.y - 1].element === "bowser_top";
        if (!hasTop && isEmpty(pixel.x, pixel.y - 1)) {
            createPixel("bowser_top", pixel.x, pixel.y - 1);
            pixelMap[pixel.x][pixel.y - 1].color = "#008800";
            hasTop = true;
        }

        function moveBowser(dx, dy) {
            let nx = pixel.x + dx;
            let ny = pixel.y + dy;
            if (!outOfBounds(nx, ny) && isEmpty(nx, ny)) {
                if (hasTop) {
                    if (!outOfBounds(nx, ny - 1) && (isEmpty(nx, ny - 1) || (nx === pixel.x && ny - 1 === pixel.y))) {
                        let oldTopX = pixel.x;
                        let oldTopY = pixel.y - 1;
                        movePixel(pixel, nx, ny);
                        if (!isEmpty(oldTopX, oldTopY) && pixelMap[oldTopX][oldTopY].element === "bowser_top") {
                            movePixel(pixelMap[oldTopX][oldTopY], nx, ny - 1);
                        }
                        return true;
                    }
                } else {
                    movePixel(pixel, nx, ny);
                    return true;
                }
            }
            return false;
        }

        // Gravity
        if (moveBowser(0, 1)) {
            return;
        }

        // Breathe fire forward from Bowser's top pixel (head level)
        if (Math.random() < 0.08) {
            let fireX = pixel.x + pixel.dir;
            let fireY = hasTop ? pixel.y - 1 : pixel.y;
            for (let i = 1; i <= 3; i++) {
                let targetX = pixel.x + (pixel.dir * i);
                if (!outOfBounds(targetX, fireY) && isEmpty(targetX, fireY)) {
                    createPixel("fire", targetX, fireY);
                } else {
                    break;
                }
            }
        }

        // Slow heavy movement
        if (Math.random() < 0.15) {
            if (!moveBowser(pixel.dir, 0)) {
                pixel.dir *= -1;
            }
        }
    }
};

elements.bowser_top = {
    color: "#008800",
    category: "life",
    state: "solid",
    density: 1500,
    hidden: true,
    tick: function(pixel) {
        if (outOfBounds(pixel.x, pixel.y + 1) || isEmpty(pixel.x, pixel.y + 1) || pixelMap[pixel.x][pixel.y + 1].element !== "bowser") {
            deletePixel(pixel.x, pixel.y);
        }
    }
};
