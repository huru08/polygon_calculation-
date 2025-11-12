
let line = [];
let n = 3;
let m = 1;

/** 数値をn/mの形に形成 */
function toFraction(decimal) {
    // 小数部分の桁数を取得
    const decimalString = decimal.toString();
    const decimalLength = decimalString.split('.')[1]?.length || 0;
    // 10のべき乗を分母にし、整数部分と小数部分を整数に変換
    const denominator = Math.pow(10, decimalLength);
    const numerator = decimal * denominator;

    // 最大公約数（GCD）を求めて、分子と分母を約分
    const gcd = (a, b) => {
        while (b !== 0) {
            const temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    };
    const divisor = gcd(numerator, denominator);
    const simplifiedNumerator = numerator / divisor;
    const simplifiedDenominator = denominator / divisor;
    return [simplifiedNumerator, simplifiedDenominator]
}

/** 正多角形の頂点座標を求める関数 */
function getPolygonVertices(t, r, cx, cy) {
    const vertices = [];
    const angleIncrement = (2 * Math.PI) / t;  // 各頂点の角度（ラジアン単位）

    for (let i = 0; i < t; i++) {
        // 各頂点の角度（0度から360度まで均等に分ける）
        const angle = i * angleIncrement;
        // x, y座標の計算
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        // 計算した頂点を配列に追加
        vertices.push([x, y]);
    }

    return vertices;
}

function cal(v) {
    let trnNMSet = toFraction(v);
    n = trnNMSet[0];
    m = trnNMSet[1];
    window.n.innerHTML = n
    window.m.innerHTML = m
    window.nn.innerHTML = n
    window.mm.innerHTML = m - 1
    if (n > 10000) {
        alert("頂点数が10000未満になるように入力してください。")
        return;
    }
    up();
}
function cal2() {
    let vv = Math.round(window.value1.value * 10) / 10;
    if (!vv) {
        return;
    }
    let trnNMSet = toFraction(vv);
    if (n > 10000) {
        alert("頂点数が10000未満になるように入力してください。")
        return;
    }
    if (vv > 999.9 || vv <= 2) {
        alert("2.1以上・1000未満の数値を入力してください。")
        return;
    }
    n = trnNMSet[0];
    m = trnNMSet[1];
    window.n.innerHTML = n
    window.m.innerHTML = m
    window.nn.innerHTML = n
    window.mm.innerHTML = m - 1
    window.z.innerHTML = vv
    up();
}

function up() {
    // 親要素の取得
    const parentElement = document.getElementById("workArea");
    var ctx = parentElement.getContext('2d');
    ctx.clearRect(0, 0, parentElement.width, parentElement.height);
    ctx.beginPath();

    let t = n;
    const r = 150;         // 半径
    const cx = 150;        // 中心のX座標
    const cy = 150;        // 中心のY座標
    line = getPolygonVertices(t, r, cx, cy);

    mnFlg = false;
    if (m != 1) {
        mnFlg = true;
    }

    if (mnFlg) {
        let transList = [];
        let dekoiList = [];
        let allFlg = true;
        let limit = m;
        let count = 0;

        for (let i = 0; i < limit; i++) {
            for (let p = 0; p < line.length; p++) {
                dekoiList.push(line[p]);
            }
        }

        for (let i = 0; allFlg; i++) {

            if (i % limit == 0) {
                transList.push(dekoiList[i])
            }
            if (transList.length == line.length) {
                allFlg = false;
                break;
            }
        }
        line = transList;
    }

    for (let i = 0; i < line.length; i++) {
        ctx.moveTo(line[i][0], line[i][1]);
        if (i + 1 == line.length) {
            ctx.lineTo(line[0][0], line[0][1]);
        } else {
            ctx.lineTo(line[i + 1][0], line[i + 1][1]);
        }
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

}
let rotation = 0
setInterval(() => {
    rotation += 3;
    window.workArea.style.transform = `rotate(${rotation}deg)`;
}, 300);

window.radio1.onclick = function (event) {
    window.nyuryoku1.style.display = 'block'
    window.nyuryoku2.style.display = 'none'
    window.point1.style.display = 'none'
}
window.radio2.onclick = function (event) {
    window.nyuryoku1.style.display = 'none'
    window.nyuryoku2.style.display = 'block'
    window.point1.style.display = 'block'

}

/** 
 * 点を動かしている時(触れるだけでも有効)
 * 
 */
window.point1.onpointermove = function (event) {

    // 右端との距離を取る
    let t = 250
    /*
     * 点を動かす（x方向のみ）
     */
    if (event.buttons) {
        let n = this.offsetLeft + event.movementX

        if (0 < n && n < t) {
            this.style.left = this.offsetLeft + event.movementX + 'px'
        }
        this.style.position = 'absolute'
        this.draggable = false
        this.setPointerCapture(event.pointerId)
    }

    if (event.movementX > 0) {
        window.workArea.style.animation = `Animation 30s infinite`;
    } else {
        window.workArea.style.animation = `Animation_return 30s infinite`;
    }

    let v = window.point1.offsetLeft / 4;

    let b = (Math.floor(v) * 0.25) + 2.25;
    window.z.innerHTML = b
    cal(b)

}

/** 
 * スマホ用
 * 点をタッチした時
 * 
 */
var preLeft = 0;
document.getElementById("point1").addEventListener("touchstart", function (e) {
    // デフォルトイベントをキャンセル
    event.preventDefault();
});

