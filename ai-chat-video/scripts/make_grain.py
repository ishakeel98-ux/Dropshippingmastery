"""Paper-and-film texture for the vintage look -> public/grain.png (multiplied over the picture)"""
import numpy as np, zlib, struct
r = np.random.default_rng(4); W, H = 1240, 2080
def soft(n):
    a = r.random((H // n + 3, W // n + 3)); y, x = np.mgrid[0:H, 0:W] / n; i, j = y.astype(int), x.astype(int); fy, fx = y - i, x - j
    return (a[i, j] * (1 - fx) + a[i, j + 1] * fx) * (1 - fy) + (a[i + 1, j] * (1 - fx) + a[i + 1, j + 1] * fx) * fy
v = .5 * r.normal(0, .5, (H, W)) + .9 * (soft(3) - .5) + .7 * (soft(24) - .5) + .6 * (soft(190) - .5)
v = np.clip(235 + v * 30, 150, 255).astype(np.uint8)
raw = b"".join(b"\0" + v[i].tobytes() for i in range(H)); c = lambda k, d: struct.pack(">I", len(d)) + k + d + struct.pack(">I", zlib.crc32(k + d))
open("public/grain.png", "wb").write(b"\x89PNG\r\n\x1a\n" + c(b"IHDR", struct.pack(">IIBBBBB", W, H, 8, 0, 0, 0, 0)) + c(b"IDAT", zlib.compress(raw, 9)) + c(b"IEND", b""))
