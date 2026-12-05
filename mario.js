runAfterLoad(function() {
    elements.mario = {
        color: ["#ff0000", "#0000ff"],
        category: "life",
        state: "solid",
        density: 1000,
        onPlace: function(pixel) {
            pixel.color = "#0000ff";
            pixel.dir = Math.random() < 0.5 ? 1 : -1;
            if (isEmpty(pixel.x, pixel.y - 1)) {
                createPixel("mario_head", pixel.x, pixel.y - 1);
            }
        },
        tick: function(pixel) {
            if (pixel.dir === undefined) pixel.dir = Math.random() < 0.5 ? 1 : -1;

            var hasHead = !isEmpty(pixel.x, pixel.y - 1) && pixelMap[pixel.x][pixel.y - 1].element === "mario_head";
            if (!hasHead && isEmpty(pixel.x, pixel.y - 1)) {
                createPixel("mario_head", pixel.x, pixel.y - 1);
                hasHead = true;
            }

            function moveMario(dx, dy) {
                var nx = pixel.x + dx;
                var ny = pixel.y + dy;
                if (!outOfBounds(nx, ny) && isEmpty(nx, ny)) {
                    if (hasHead) {
                        if (!outOfBounds(nx, ny - 1) && (isEmpty(nx, ny - 1) || (nx === pixel.x && ny - 1 === pixel.y))) {
                            var oldHeadX = pixel.x;
                            var oldHeadY = pixel.y - 1;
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

            if (!outOfBounds(pixel.x, pixel.y + 1) && !isEmpty(pixel.x, pixel.y + 1)) {
                var below = pixelMap[pixel.x][pixel.y + 1];
                if (below.element === "koopa") {
                    changePixel(below, "koopa_shell");
                    below.dir = pixel.dir;
                    pixel.jump = 4;
                } else if (below.element === "koopa_shell") {
                    below.dir = pixel.dir;
                    pixel.jump = 3;
                }
            }

            if (pixel.jump && pixel.jump > 0) {
                if (moveMario(0, -1)) {
                    pixel.jump--;
                } else {
                    pixel.jump = 0;
                }
            } else {
                if (moveMario(0, 1)) return;
            }

            var frontX = pixel.x + pixel.dir;
            if (!outOfBounds(frontX, pixel.y) && !isEmpty(frontX, pixel.y)) {
                var frontPixel = pixelMap[frontX][pixel.y];
                if (frontPixel.element === "koopa" && (!pixel.jump || pixel.jump === 0)) {
                    pixel.jump = 4;
                } else if (frontPixel.element !== "koopa_shell") {
                    pixel.dir *= -1;
                }
            }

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
            if (outOfBounds(pixel.x, pixel.y + 1) || isEmpty(pixel.x, pixel.y + 1) || pixelMap[pixel.x][pixel.y + 1].element !== "mario") {
                deletePixel(pixel.x, pixel.y);
            }
        }
    };

    elements.koopa = {
        color: "#00cc00",
        category: "life",
        state: "solid",
        density: 950,
        tick: function(pixel) {
            if (pixel.dir === undefined) pixel.dir = Math.random() < 0.5 ? 1 : -1;
            if (!outOfBounds(pixel.x, pixel.y + 1) && isEmpty(pixel.x, pixel.y + 1)) {
                movePixel(pixel, pixel.x, pixel.y + 1);
                return;
            }
            if (Math.random() < 0.35) {
                var nx = pixel.x + pixel.dir;
                if (!outOfBounds(nx, pixel.y) && isEmpty(nx, pixel.y)) {
                    movePixel(pixel, nx, pixel.y);
                } else {
                    pixel.dir *= -1;
                }
            }
        }
    };

    elements.koopa_shell = {
        color: "#00cc00",
        category: "life",
        state: "solid",
        density: 1100,
        tick: function(pixel) {
            if (pixel.dir === undefined) pixel.dir = Math.random() < 0.5 ? 1 : -1;
            if (!outOfBounds(pixel.x, pixel.y + 1) && isEmpty(pixel.x, pixel.y + 1)) {
                movePixel(pixel, pixel.x, pixel.y + 1);
                return;
            }
            var nx = pixel.x + pixel.dir;
            if (!outOfBounds(nx, pixel.y)) {
                if (isEmpty(nx, pixel.y)) {
                    movePixel(pixel, nx, pixel.y);
                } else {
                    var target = pixelMap[nx][pixel.y];
                    if (target.element === "koopa") {
                        deletePixel(nx, pixel.y);
                        movePixel(pixel, nx, pixel.y);
                    } else {
                        pixel.dir *= -1;
                    }
                }
            } else {
                pixel.dir *= -1;
            }
        }
    };

    elements.bowser = {
        color: ["#008800", "#d2b48c"],
        category: "life",
        state: "solid",
        density: 1500,
        onPlace: function(pixel) {
            pixel.color = "#d2b48c";
            pixel.dir = Math.random() < 0.5 ? 1 : -1;
            if (isEmpty(pixel.x, pixel.y - 1)) {
                createPixel("bowser_top", pixel.x, pixel.y - 1);
            }
        },
        tick: function(pixel) {
            if (pixel.dir === undefined) pixel.dir = Math.random() < 0.5 ? 1 : -1;

            var hasTop = !isEmpty(pixel.x, pixel.y - 1) && pixelMap[pixel.x][pixel.y - 1].element === "bowser_top";
            if (!hasTop && isEmpty(pixel.x, pixel.y - 1)) {
                createPixel("bowser_top", pixel.x, pixel.y - 1);
                hasTop = true;
            }

            function moveBowser(dx, dy) {
                var nx = pixel.x + dx;
                var ny = pixel.y + dy;
                if (!outOfBounds(nx, ny) && isEmpty(nx, ny)) {
                    if (hasTop) {
                        if (!outOfBounds(nx, ny - 1) && (isEmpty(nx, ny - 1) || (nx === pixel.x && ny - 1 === pixel.y))) {
                            var oldTopX = pixel.x;
                            var oldTopY = pixel.y - 1;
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

            if (moveBowser(0, 1)) return;

            if (hasTop && Math.random() < 0.08) {
                var fireX = pixel.x + pixel.dir;
                var fireY = pixel.y - 1;
                if (!outOfBounds(fireX, fireY) && isEmpty(fireX, fireY)) {
                    createPixel("fire", fireX, fireY);
                }
            }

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
});
