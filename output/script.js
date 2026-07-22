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
        top.ihmi_iovalset("19", "1", String(rows)); //寫入GO[1]
        top.ihmi_iovalset("19", "2", String(cols)); //寫入GO[2]
        pollingRobotIO(); // 重新啟動輪詢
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
        top.ihmi_iovalset("19", "3", String(rows)); //寫入GO[3]
        top.ihmi_iovalset("19", "4", String(cols)); //寫入GO[4]
        pollingRobotIO(); // 重新啟動輪詢
    });
});


let isPolling = true;

function readGO(io_index, callback) {
    top.ihmi_iovalrd("19", io_index, callback, io_index);
} //讀取GO的副程式

function readDO(io_index, callback) {
    top.ihmi_iovalrd("2", io_index, callback, io_index);
} //讀取DO的副程式

function pollingRobotIO() {
    if (!isPolling) return;
    readGO(5, updateInTray); //讀取GO[5]並將對應的in Tray燈號亮起
    readGO(6, updateOutTray); //讀取GO[6]並將對應的out Tray燈號亮起
	readDO(11, updateOperatingDot); //讀取DO[11]並控制對應的燈
    readDO(12, updatePauseDot); //讀取DO[12]並控制對應的燈
    readDO(13, updateReadyDot); //讀取DO[13]並控制對應的燈
    readDO(14, updateErrorDot); //讀取DO[14]並控制對應的燈
    startlightTimer = setTimeout(pollingRobotIO, 1000); //Timer
}

function updateInTray(io_type, io_index, value) {
    const inTrayLights = Array.from(document.querySelectorAll('.in-tray .light'));
    inTrayLights.forEach(btn => btn.classList.remove('startlight'));
    if (Number(value) > 0 && Number(value) <= inTrayLights.length) {
        inTrayLights[Number(value) - 1].classList.add('startlight');
    }

    top.ihmi_iovalset("19", "5", String(value)); //寫入GO[5]狀態
} //讀取GO並將對應的Tray燈號亮起

function updateOutTray(io_type, io_index, value) {
    const outTrayLights = Array.from(document.querySelectorAll('.out-tray .light'));
    outTrayLights.forEach(btn => btn.classList.remove('startlight'));
    if (Number(value) > 0 && Number(value) <= outTrayLights.length) {
        outTrayLights[Number(value) - 1].classList.add('startlight');
    }

    top.ihmi_iovalset("19", "6", String(value)); //寫入GO[6]狀態
}

document.addEventListener('DOMContentLoaded', function() {
    pollingRobotIO(); // 啟動輪詢
});

function updateOperatingDot(io_type, io_index, value) {
    const operatingDot = document.querySelector('.operating-dot');
    if (!operatingDot) return;
    if (Number(value) == 1) {
        operatingDot.classList.add('active-green');
    } else {
        operatingDot.classList.remove('active-green');
    }
    
    // 更新START/RESTART按鈕文字
    updateStartButtonText();
} //讀取DO並控制對應的燈

function updatePauseDot(io_type, io_index, value) {
    const pauseDot = document.querySelector('.pause-dot');
    if (!pauseDot) return;
    if (Number(value) == 1) {
         pauseDot.classList.add('active-yellow');
    } else {
        pauseDot.classList.remove('active-yellow');
    }
    
    // 更新START/RESTART按鈕文字
    updateStartButtonText();
} //讀取DO並控制對應的燈

function updateReadyDot(io_type, io_index, value) {
    const readyDot = document.querySelector('.ready-dot');
    if (!readyDot) return;
    if (Number(value) == 1) {
        readyDot.classList.add('active-green');
    } else {
        readyDot.classList.remove('active-green');
    }
} //讀取DO並控制對應的燈

function updateErrorDot(io_type, io_index, value) {
    const errorDot = document.querySelector('.error-dot');
    if (!errorDot) return;
    if (Number(value) == 1) {
        errorDot.classList.add('active-red');
    } else {
        errorDot.classList.remove('active-red');
    }
} //讀取DO並控制對應的燈

// 更新START/RESTART按鈕文字的函數
function updateStartButtonText() {
    const startButton = document.querySelector('#startButton');
    if (!startButton) return;
    
    const operatingDot = document.querySelector('.operating-dot');
    const pauseDot = document.querySelector('.pause-dot');
    
    // 檢查DO[11](operating)或DO[12](pause)是否為ON
    const isOperatingActive = operatingDot && operatingDot.classList.contains('active-green');
    const isPauseActive = pauseDot && pauseDot.classList.contains('active-yellow');
    
    if (isOperatingActive || isPauseActive) {
        startButton.textContent = 'RESTART';
    } else {
        startButton.textContent = 'START';
    }
}
 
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
// let pickMode = false;
// let dropMode = false;

document.querySelector('.pick-btn').addEventListener('click', function() {
    
    top.ihmi_iovalset("2","5",11); //讀取DO[5]狀態
    
    // pickMode = true;
    // dropMode = false;
});

document.querySelector('.drop-btn').addEventListener('click', function() {

    top.ihmi_iovalset("2","6",11); //讀取DO[6]狀態

    // dropMode = true;
    // pickMode = false;
});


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
// const operatingDot = document.querySelector('.operating-dot');
// const pauseDot = document.querySelector('.pause-dot');

// START 按鈕功能
document.querySelector('#startButton').addEventListener('click', function() {
    
    top.ihmi_iovalset("2", "1", 11); //寫入DO[1]=ON

	if (startlightTimer !== null) return; // 已經在執行中

});

// PAUSE 按鈕功能
document.querySelector('#pauseButton').addEventListener('click', function() {

    top.ihmi_iovalset("2", "2", 10); //寫入DO[2]=OFF

});



// RESET 按鈕功能
document.querySelector('#resetButton').addEventListener('click', function() {

    top.ihmi_iovalset("2", "3", 11); //寫入DO[3]=ON

});

// ABORT 按鈕功能
document.querySelector('#abortButton').addEventListener('click', function() {

    top.ihmi_iovalset("2", "4", 11); //寫入DO[4]=ON

});
