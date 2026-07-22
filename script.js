//In Tray區域
document.addEventListener('DOMContentLoaded', function() {
    function createMatrix(rows, cols) {
        clearStartlightTimer();
        const tray = document.querySelector('.in-tray');
        tray.innerHTML = '';
        let count = 1;//新增計數器
        for (let i = 0; i < rows; i++) {
            const row = document.createElement('div');
            row.className = 'tray-row';
            for (let j = 0; j < cols; j++) {
                const btn = document.createElement('button');
                btn.className = 'light';
                btn.textContent = count; // 顯示計數器
                count++;// 計數器遞增
                row.appendChild(btn);
            }
            tray.appendChild(row);
        }
    }

    // 初始生成：優先讀取 localStorage，否則使用預設 3x3
    const num1 = document.getElementById('num1');
    const num2 = document.getElementById('num2');
    const savedInRows = localStorage.getItem('inTrayRows');
    const savedInCols = localStorage.getItem('inTrayCols');
    if (savedInRows && savedInCols) {
        num1.textContent = savedInRows;
        num2.textContent = savedInCols;
        createMatrix(Number(savedInRows), Number(savedInCols));
    } else {
        createMatrix(Number(num1.textContent), Number(num2.textContent));
    }

    // 綁定 ENTER 按鈕
    document.querySelector('.enter-btn').addEventListener('click', function() {
        const rows = Number(num1.textContent);
        const cols = Number(num2.textContent);
        createMatrix(rows, cols);
        // 保存 In Tray 設定
        localStorage.setItem('inTrayRows', String(rows));
        localStorage.setItem('inTrayCols', String(cols));
        console.log(`In Tray updated to ${rows} rows and ${cols} columns`);
        pauseDot.classList.remove('active-red'); // 清除暫停狀態
        showStandby();
    });
});

//Out Tray區域
document.addEventListener('DOMContentLoaded', function() {
    function createMatrix(rows, cols) {
        clearStartlightTimer();
        const tray = document.querySelector('.out-tray');
        tray.innerHTML = '';
        let count = 1;//新增計數器
        for (let i = 0; i < rows; i++) {
            const row = document.createElement('div');
            row.className = 'tray-row';
            for (let j = 0; j < cols; j++) {
                const btn = document.createElement('button');
                btn.className = 'light';
                btn.textContent = count; // 顯示計數器
                count++;// 計數器遞增
                row.appendChild(btn);
            }
            tray.appendChild(row);
        }
    }

    // 初始生成：優先讀取 localStorage，否則使用預設 3x3
    const num3 = document.getElementById('num3');
    const num4 = document.getElementById('num4');
    const savedOutRows = localStorage.getItem('outTrayRows');
    const savedOutCols = localStorage.getItem('outTrayCols');
    if (savedOutRows && savedOutCols) {
        num3.textContent = savedOutRows;
        num4.textContent = savedOutCols;
        createMatrix(Number(savedOutRows), Number(savedOutCols));
    } else {
        createMatrix(Number(num3.textContent), Number(num4.textContent));
    }

    // 綁定 ENTER 按鈕
    document.querySelector('.enter-btn2').addEventListener('click', function() {
        const rows = Number(num3.textContent);
        const cols = Number(num4.textContent);
        createMatrix(rows, cols);
        // 保存 Out Tray 設定
        localStorage.setItem('outTrayRows', String(rows));
        localStorage.setItem('outTrayCols', String(cols));
        console.log(`Out Tray updated to ${rows} rows and ${cols} columns`);
        pauseDot.classList.remove('active-red'); // 清除暫停狀態
        showStandby();
    });
});

//行列設定區
function changeNum1(delta) {
    const span = document.getElementById('num1');
    let val = parseInt(span.textContent, 10);
    val += delta;
    if (val < 0) val = 0; // Prevent negative values
    if (val > 5) val = 5; // Limit to a maximum of 5
    span.textContent = val;
}

function changeNum2(delta) {
    const span = document.getElementById('num2');
    let val = parseInt(span.textContent, 10);
    val += delta;
    if (val < 0) val = 0; // Prevent negative values
    if (val > 5) val = 5; // Limit to a maximum of 5
    span.textContent = val;
}

function changeNum3(delta) {
    const span = document.getElementById('num3');
    let val = parseInt(span.textContent, 10);
    val += delta;
    if (val < 0) val = 0; // Prevent negative values
    if (val > 5) val = 5; // Limit to a maximum of 5
    span.textContent = val;
}

function changeNum4(delta) {
    const span = document.getElementById('num4');
    let val = parseInt(span.textContent, 10);
    val += delta;
    if (val < 0) val = 0; // Prevent negative values
    if (val > 5) val = 5; // Limit to a maximum of 5
    span.textContent = val;
}

// Pick and Drop Functionality
let pickMode = false;
let dropMode = false;

document.querySelector('.pick-btn').addEventListener('click', function() {
    pickMode = true;
    dropMode = false;
});

document.querySelector('.drop-btn').addEventListener('click', function() {
    dropMode = true;
    pickMode = false;
});

document.querySelector('.in-tray').addEventListener('click', handleTrayClick); //In Tray
document.querySelector('.out-tray').addEventListener('click', handleTrayClick); //Out Tray

function handleTrayClick(e) {
    if (e.target.classList.contains('light')) {
        if (pickMode) {
            document.querySelectorAll('.in-tray .light, .out-tray .light').forEach(btn => btn.classList.remove('pick', 'drop'));
            e.target.classList.add('pick');
            pickMode = false;
        } else if (dropMode) {
            document.querySelectorAll('.in-tray .light, .out-tray .light').forEach(btn => btn.classList.remove('pick', 'drop'));
            e.target.classList.add('drop');
            dropMode = false;
        }
    }
}

// Startlight功能 & Pause功能
let startlightTimer = null;
let currentStep = 0; // 控制目前輪到哪個格子
let totalSteps = 0;  // 總步數（in-tray格數 + out-tray格數）
let inTrayLights = [];
let outTrayLights = [];
let isPaused = false;

function clearStartlightTimer() {
    if (startlightTimer !== null) {
        clearTimeout(startlightTimer);
        startlightTimer = null;
    }
    document.querySelectorAll('.in-tray .light, .out-tray .light').forEach(btn => btn.classList.remove('startlight', 'pauselight'));
    currentStep = 0;
    isPaused = false;
}

// 獲取操作指示燈元素
const operatingDot = document.querySelector('.operating-dot');
const pauseDot = document.querySelector('.pause-dot');

// START 按鈕功能
document.querySelector('#startButton').addEventListener('click', function() {
    if (startlightTimer !== null) return; // 已經在執行中

    operatingDot.classList.add('active-green');
    pauseDot.classList.remove('active-orange');
    standbyDot.classList.remove('active-yellow');
    errorDot.classList.remove('active-red');

    inTrayLights = Array.from(document.querySelectorAll('.in-tray .light'));
    outTrayLights = Array.from(document.querySelectorAll('.out-tray .light'));
    totalSteps = Math.max(inTrayLights.length, outTrayLights.length) * 2;

    // 如果不是暫停狀態，才重設 currentStep
    if (!isPaused) {
        currentStep = 0;
        // 清除所有startlight和pauselight
        inTrayLights.forEach(btn => btn.classList.remove('startlight', 'pauselight'));
        outTrayLights.forEach(btn => btn.classList.remove('startlight', 'pauselight'));
    } else {
        // 如果是暫停狀態，將 pauselight 換回 startlight
        const paused = document.querySelector('.in-tray .light.pauselight, .out-tray .light.pauselight');
        if (paused) {
            paused.classList.remove('pauselight');
            paused.classList.add('startlight');
        }
    }
    isPaused = false;

    function step() {
        // 清除所有startlight
        inTrayLights.forEach(btn => btn.classList.remove('startlight'));
        outTrayLights.forEach(btn => btn.classList.remove('startlight'));

        // 判斷目前輪到 in-tray 還是 out-tray
        let index = Math.floor(currentStep / 2);
        if (currentStep % 2 === 0) {
            // in-tray
            if (inTrayLights.length > 0) {
                let inIndex = index % inTrayLights.length; // 循環索引
                inTrayLights[inIndex].classList.add('startlight');
                console.log(inTrayLights[inIndex].textContent + ', In-Tray');
            }
        } else {
            // out-tray
            if (outTrayLights.length > 0) {
                let outIndex = index % outTrayLights.length; // 循環索引
                outTrayLights[outIndex].classList.add('startlight');
                console.log(outTrayLights[outIndex].textContent + ', Out-Tray');
            }
        }

        currentStep++;
        startlightTimer = setTimeout(step, 1000);
    }

    startlightTimer = setTimeout(step, 0); // 立即執行一次
});

// PAUSE 按鈕功能
document.querySelector('#pauseButton').addEventListener('click', function() {
    if (startlightTimer !== null) {
        clearTimeout(startlightTimer);
        startlightTimer = null;
        isPaused = true;
    }

    pauseDot.classList.add('active-orange');
    operatingDot.classList.remove('active-green');
    standbyDot.classList.remove('active-yellow');
    errorDot.classList.remove('active-red');

    // 找到目前startlight的格子
    const current = document.querySelector('.in-tray .light.startlight, .out-tray .light.startlight');
    if (current) {
        current.classList.remove('startlight');
        current.classList.add('pauselight');
        console.log(current.textContent + ', Pause');
    }
});

const standbyDot = document.querySelector('.standby-dot');

window.addEventListener('DOMContentLoaded', function() {
    standbyDot.classList.add('active-yellow');
    console.log('Standby mode activated');
});

function showStandby() {
    clearStartlightTimer();
    operatingDot.classList.remove('active-green');
    pauseDot.classList.remove('active-orange');
    standbyDot.classList.add('active-yellow');
    errorDot.classList.remove('active-red');
    isPaused = false;
}

const errorDot = document.querySelector('.error-dot');

function showError() {
    clearStartlightTimer();
    operatingDot.classList.remove('active-green');
    pauseDot.classList.remove('active-orange');
    standbyDot.classList.remove('active-yellow');
    errorDot.classList.add('active-red');
    isPaused = false;
    console.log('Error mode activated');
}

// RESET 按鈕功能
document.querySelector('#resetButton').addEventListener('click', function() {
    showStandby();
    console.log('System reset to standby mode');
});

// RESTART 按鈕功能
document.querySelector('#restartButton').addEventListener('click', function() {
    if (isPaused) {
        showStandby();
        console.log('System restarted to standby mode');
    } else {
        showError();
    }
});
