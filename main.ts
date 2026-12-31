//% color=#00897b weight=100 icon="\uf031" block="新しい文字"
namespace katakanaFont {

    let defaultInterval = 150;
    let defaultSpaceCols = 1;
    let stopFlag = false;

    const CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾞﾟﾗﾘﾙﾚﾛﾜヰヱｦﾝｧｨｩｪｫｯｬｭｮヮ`!?！？-.:：ーｰ+＋";

    const BITMAP_ALL =
        "0111001010010100101001110" +
        "0010001100001000010001110" +
        "0111000010011100100001110" +
        "0111000010011100001001110" +
        "0101001010011100001000010" +
        "0111001000011100001001110" +
        "0100001000011100101001110" +
        "0111000010000100001000010" +
        "0111001010011100101001110" +
        "0111001010011100001000010" +
        "0110010010111101001010010" +
        "1110010010111001001011100" +
        "0111010000100001000001110" +
        "1110010010100101001011100" +
        "1111010000111101000011110" +
        "1111010000111101000010000" +
        "0111010000100111000101110" +
        "1001010010111101001010010" +
        "0111000100001000010001110" +
        "1111000100001001010001000" +
        "1001010100110001010010010" +
        "1000010000100001000011110" +
        "1000111011101011000110001" +
        "1001011010101101001010010" +
        "0110010010100101001001100" +
        "1110010010111001000010000" +
        "0110010010100101011001110" +
        "1110010010111001001010010" +
        "0111010000011000001011100" +
        "1111100100001000010000100" +
        "1001010010100101001001100" +
        "1000110001100010101000100" +
        "1010110101101011010101010" +
        "1000101010001000101010001" +
        "1000101010001000010000100" +
        "1111100010001000100011111" +
        "1111100001001100010000100" +
        "0000100010111000010000100" +
        "0010011111100010001000100" +
        "1111100100001000010011111" +
        "0001011111001100101010010" +
        "0010011111001010100100010" +
        "0010011111001001111100100" +
        "0111110001000010001000100" +
        "1000011111100100001000010" +
        "1111100001000010000111111" +
        "0101011111010100001000100" +
        "1100100001110010001011100" +
        "1111000010001000101010001" +
        "0100011111010010100000111" +
        "1000110001010010001011100" +
        "0111010010111100001000100" +
        "0001111100001001111100100" +
        "1010110101000010001011100" +
        "0111000000111110001001100" +
        "0100001000011000101001000" +
        "0001011111000100010001000" +
        "0111000000000000000011111" +
        "1111100001001010001011101" +
        "0010011111000010111010101" +
        "0000100001000010001011100" +
        "0101001010100101000110001" +
        "1000011111100001000001111" +
        "1111100001000010001001100" +
        "0000001000101001001010001" +
        "0010011111001001010110101" +
        "1111100001010100010000010" +
        "1111100000111110000011111" +
        "0100001000100101000111111" +
        "0001001010001000101010000" +
        "1111101000111110100000111" +
        "0100011111010010101001000" +
        "1111000010001000010011111" +
        "1111100001111110000111111" +
        "1100011000000000000000000" +
        "0100010100010000000000000" +
        "0111000000111110000101110" +
        "1001010010100100001001100" +
        "1010010100101011010110110" +
        "1000010000100011001011100" +
        "1111110001100011000111111" +
        "1111110001000010001000100" +
        "0001011111010101111100010" +
        "1111100101001100010011111" +
        "1111100001111110001000100" +
        "1110100001000010001011100" +
        "0000001111000010011000100" +
        "0000000001000110010100001" +
        "0000000100011110100100010" +
        "0000000000001110001000111" +
        "0000000010011110011001010" +
        "0000000000010110000100110" +
        "0000000100011110010100100" +
        "0000000000011100001001111" +
        "0000000000011110011101111" +
        "0000000000011110100100010" +
        "0100000100000000000000000" +
        "0010000100001000000000100" +
        "0111010001001100000000100" +
        "0010000100001000000000100" +
        "0111010001001100000000100" +
        "0000000000011100000000000" +
        "0000000000000000000000100" +
        "0000000100000000010000000" +
        "0000000100000000010000000" +
        "0000000000111110000000000" +
        "0000000000111110000000000" +
        "0000000100011100010000000" +
        "0000000100011100010000000";

    const ZEN_SRC = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンァィゥェォッャュョ゛゜abcdefghijklmnopqrstuvwxyz";
    const HAN_DST = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜｦﾝｧｨｩｪｫｯｬｭｮﾞﾟABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const DAKU_SRC = "ガギグゲゴザジズゼゾダヂヅデドバビブベボヴ";
    const DAKU_DST = "ｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾊﾋﾌﾍﾎｳ";

    const HANDAKU_SRC = "パピプペポ";
    const HANDAKU_DST = "ﾊﾋﾌﾍﾎ";

    function clampCols(cols: number): number {
        if (cols < 0) return 0;
        if (cols > 5) return 5;
        return cols;
    }

    function normalizeText(text: string): string {
        let res = "";
        for (let i = 0; i < text.length; i++) {
            const ch = text.charAt(i);
            const dIdx = DAKU_SRC.indexOf(ch);
            if (dIdx >= 0) {
                res += DAKU_DST.charAt(dIdx) + "ﾞ";
                continue;
            }
            const hIdx = HANDAKU_SRC.indexOf(ch);
            if (hIdx >= 0) {
                res += HANDAKU_DST.charAt(hIdx) + "ﾟ";
                continue;
            }
            const zIdx = ZEN_SRC.indexOf(ch);
            if (zIdx >= 0) {
                res += HAN_DST.charAt(zIdx);
                continue;
            }
            res += ch;
        }
        return res;
    }

    function makeSpace(cols: number): Image {
        if (cols <= 1) return images.createImage(`.\n.\n.\n.\n.`);
        if (cols == 2) return images.createImage(`..\n..\n..\n..\n..`);
        if (cols == 3) return images.createImage(`...\n...\n...\n...\n...`);
        if (cols == 4) return images.createImage(`....\n....\n....\n....\n....`);
        return images.createImage(`.....\n.....\n.....\n.....\n.....`);
    }

    function buildImage(offset: number): Image {
        let minX = 5;
        let maxX = -1;
        for (let i = 0; i < 25; i++) {
            if (BITMAP_ALL.charAt(offset + i) == "1") {
                const x = i % 5;
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
            }
        }
        if (maxX < minX) return makeSpace(1);
        const width = maxX - minX + 1;
        const img = makeSpace(width);
        for (let i = 0; i < 25; i++) {
            if (BITMAP_ALL.charAt(offset + i) == "1") {
                const x = (i % 5) - minX;
                const y = Math.idiv(i, 5);
                img.setPixel(x, y, true);
            }
        }
        return img;
    }

    function shiftLeftOne(): void {
        for (let x = 0; x < 4; x++) {
            for (let y = 0; y < 5; y++) {
                led.plotBrightness(x, y, led.pointBrightness(x + 1, y));
            }
        }
    }

    function scrollImageCols(img: Image, interval: number): boolean {
        const w = img.width();
        for (let col = 0; col < w; col++) {
            if (stopFlag) return false;
            const currentBrightness = led.brightness();
            for (let y = 0; y < 5; y++) {
                if (img.pixel(col, y)) {
                    led.plotBrightness(4, y, currentBrightness);
                } else {
                    led.plotBrightness(4, y, 0);
                }
            }
            basic.pause(interval);
            if (stopFlag) return false;
            if (col < w - 1) {
                shiftLeftOne();
            }
        }
        return true;
    }

    //% block="文字列・数値を表示 %value||間隔 %interval ms 隙間 %spaceCols 列"
    //% value.shadow="text"
    //% interval.defl=150
    //% spaceCols.min=0 spaceCols.max=5 spaceCols.defl=1
    //% expandableArgumentMode="toggle"
    //% weight=100
    export function showString(value: any, interval?: number, spaceCols?: number): void {
        stopFlag = false;
        const useInterval = interval !== undefined ? (interval < 10 ? 10 : interval) : defaultInterval;
        const useCols = spaceCols !== undefined ? clampCols(spaceCols) : defaultSpaceCols;

        const normalized = normalizeText("" + value);
        const charGap = useCols > 0 ? makeSpace(useCols) : null;
        const endGap = makeSpace(5);

        basic.clearScreen();

        for (let i = 0; i < normalized.length; i++) {
            if (stopFlag) break;
            const ch = normalized.charAt(i);
            const idx = CHARS.indexOf(ch);
            const img = idx >= 0 ? buildImage(idx * 25) : makeSpace(3);

            if (!scrollImageCols(img, useInterval)) break;

            if (i < normalized.length - 1) {
                if (charGap) {
                    shiftLeftOne();
                    if (!scrollImageCols(charGap, useInterval)) break;
                }
                shiftLeftOne();
            }
        }
        if (!stopFlag) {
            shiftLeftOne();
            scrollImageCols(endGap, useInterval);
        }
        basic.clearScreen();
    }

    //% block="スクロール設定 間隔 %interval ms 隙間 %spaceCols 列"
    //% interval.defl=150
    //% spaceCols.min=0 spaceCols.max=5 spaceCols.defl=1
    //% weight=90
    export function setScrollStyle(interval: number, spaceCols: number): void {
        defaultInterval = interval < 10 ? 10 : interval;
        defaultSpaceCols = clampCols(spaceCols);
    }
    //% block="強制停止"
    //% weight=95
    export function stop(): void {
        stopFlag = true;
        basic.clearScreen();
    }
}
