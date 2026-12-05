export const VGA_WIDTH = 320;
export const VGA_HEIGHT = 200;
/** Builds the default VGA mode 13h palette: 16 CGA colours, 16 greys and 216 colour cube-ish ramps. */
export function createDefaultPalette() {
    const palette = new Uint8Array(256 * 3);
    const set = (i, r, g, b) => {
        palette[i * 3] = r;
        palette[i * 3 + 1] = g;
        palette[i * 3 + 2] = b;
    };
    const cga = [
        [0, 0, 0], [0, 0, 170], [0, 170, 0], [0, 170, 170],
        [170, 0, 0], [170, 0, 170], [170, 85, 0], [170, 170, 170],
        [85, 85, 85], [85, 85, 255], [85, 255, 85], [85, 255, 255],
        [255, 85, 85], [255, 85, 255], [255, 255, 85], [255, 255, 255],
    ];
    cga.forEach((c, i) => set(i, c[0], c[1], c[2]));
    for (let i = 0; i < 16; i++) {
        const v = Math.round((i * 255) / 15);
        set(16 + i, v, v, v);
    }
    // 3 saturation/brightness groups of 24 colours per hue ring, as in the VGA BIOS.
    const levels = [[0, 63], [31, 63], [45, 63], [0, 31], [15, 31], [22, 31], [0, 18], [9, 18], [13, 18]];
    let index = 32;
    for (const [lo, hi] of levels) {
        const l = Math.round((lo * 255) / 63);
        const h2 = Math.round((hi * 255) / 63);
        const m = Math.round(((lo + hi) / 2 * 255) / 63);
        const ring = [
            [h2, l, l], [h2, m, l], [h2, h2, l], [m, h2, l], [l, h2, l], [l, h2, m],
            [l, h2, h2], [l, m, h2], [l, l, h2], [m, l, h2], [h2, l, h2], [h2, l, m],
        ];
        // Each group has 8 colours in the original; we use 8 evenly spread entries of the ring.
        for (let k = 0; k < 24 && index < 248; k += 3) {
            const c = ring[(k / 2) % 12 | 0];
            set(index++, c[0], c[1], c[2]);
        }
    }
    while (index < 256)
        set(index++, 0, 0, 0);
    return palette;
}
