import kaplay from "kaplay";

export default function makeKaplayCtx() {
    return kaplay({
        global: false,
        pixelDensity: 1,
        touchToMouse: true,
        debug: import.meta.env.DEV,
        debugKey: "f1",
        canvas: document.getElementById("game"),

    });
}