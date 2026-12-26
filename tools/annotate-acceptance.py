#!/usr/bin/env python3
"""验收截图标注：在目标区域画品牌色描边 + 编号徽标 + 短标签。
只读 base 截图，只写标注后的 PNG。坐标按各图实际像素。
"""
from PIL import Image, ImageDraw, ImageFont
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "preview" / "acceptance"
FONT_PATH = "/System/Library/Fonts/PingFang.ttc"

BRAND = (108, 92, 231, 255)
BRAND_FILL = (108, 92, 231, 22)
INK = (34, 34, 40, 255)
WHITE = (255, 255, 255, 255)
BORDER = (210, 210, 218, 255)


def font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT_PATH, size)


def annotate(src: str, dst: str, items: list, font_size: int, badge_r: int) -> None:
    im = Image.open(src).convert("RGBA")
    # 高亮区域：半透明填充 + 品牌描边
    overlay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    for box, _, _ in items:
        od.rounded_rectangle(box, radius=14, outline=BRAND, width=3, fill=BRAND_FILL)
    im = Image.alpha_composite(im, overlay)
    d = ImageDraw.Draw(im)
    f = font(font_size)
    for box, num, label in items:
        bx, by = box[0], box[1]
        # 编号徽标，压在区域左上角外侧
        cx, cy = bx + badge_r, by + badge_r
        d.ellipse(
            (cx - badge_r, cy - badge_r, cx + badge_r, cy + badge_r),
            fill=BRAND, outline=WHITE, width=2,
        )
        nb = d.textbbox((0, 0), str(num), font=f)
        d.text((cx - (nb[2] - nb[0]) / 2, cy - (nb[3] - nb[1]) / 2 - nb[1]),
               str(num), font=f, fill=WHITE)
        # 标签白牌，接在徽标右侧
        tb = d.textbbox((0, 0), label, font=f)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
        chip_x = cx + badge_r + 8
        chip_y = cy - th / 2 - 6
        d.rounded_rectangle(
            (chip_x, chip_y, chip_x + tw + 20, chip_y + th + 12),
            radius=10, fill=WHITE, outline=BORDER, width=1,
        )
        d.text((chip_x + 10, chip_y + 6), label, font=f, fill=INK)
    im.convert("RGB").save(dst)
    print("OK", dst, im.size)


# 首页 752×1624（2x）
annotate(
    OUT / "home-day.png",
    OUT / "home-day-annotated.png",
    [
        ((160, 1438, 716, 1568), 1, "底栏导航"),
        ((60, 120, 736, 1400), 2, "房间舞台"),
    ],
    font_size=18, badge_r=20,
)

# 工作台 1200×900（1x）
annotate(
    OUT / "tweaks.png",
    OUT / "tweaks-annotated.png",
    [
        ((6, 10, 184, 890), 1, "版本目录"),
        ((368, 38, 632, 872), 2, "设备框"),
        ((970, 16, 1172, 540), 3, "调参面板"),
    ],
    font_size=15, badge_r=16,
)
