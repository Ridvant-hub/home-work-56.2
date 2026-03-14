(() => {
  const logList = document.getElementById("logList");
  const runBtn = document.getElementById("runBtn");
  const clearBtn = document.getElementById("clearBtn");

  let logCounter = 0;
  const startTime = () => performance.now();
  const baseTime = startTime();

  function formatTime(ms) {
    return `${ms.toFixed(1)}ms`;
  }

  function appendLog(type, text) {
    logCounter += 1;
    const now = startTime() - baseTime;

    const li = document.createElement("li");
    li.className = "log-item";

    const indexSpan = document.createElement("span");
    indexSpan.className = "log-index";
    indexSpan.textContent = String(logCounter).padStart(2, "0");

    const timeSpan = document.createElement("span");
    timeSpan.className = "log-time";
    timeSpan.textContent = formatTime(now);

    const labelSpan = document.createElement("span");
    labelSpan.className = "log-label";

    switch (type) {
      case "main":
        labelSpan.classList.add("log-label-main");
        labelSpan.textContent = "MAIN";
        break;
      case "async":
        labelSpan.classList.add("log-label-async");
        labelSpan.textContent = "ASYNC";
        break;
      case "micro":
        labelSpan.classList.add("log-label-micro");
        labelSpan.textContent = "MICRO";
        break;
      case "macro":
        labelSpan.classList.add("log-label-macro");
        labelSpan.textContent = "MACRO";
        break;
      default:
        labelSpan.textContent = type.toUpperCase();
    }

    const textSpan = document.createElement("span");
    textSpan.className = "log-text";
    textSpan.textContent = text;

    li.appendChild(indexSpan);
    li.appendChild(timeSpan);
    li.appendChild(labelSpan);
    li.appendChild(textSpan);

    logList.appendChild(li);
    logList.scrollTop = logList.scrollHeight;

    // Дзеркалимо в консоль, щоб видно було і в DevTools
    console.log(`[${labelSpan.textContent}] ${text}`);
  }

  // Умовна асинхронна операція з умови ДЗ
  function asyncOperation(callback) {
    appendLog("async", "Початок asyncOperation");

    setTimeout(() => {
      appendLog("async", "Виконано asyncOperation");
      // викликаємо переданий у цю операцію колбек
      callback("asyncOperation");
    }, 400);
  }

  /**
   * Головна функція згідно ДЗ:
   * - приймає callback
   * - логуює початок і кінець
   * - викликає кілька асинхронних операцій
   * - у кожній асинхронній операції викликаємо переданий callback(...)
   */
  function runAsyncTasks(callback) {
    appendLog("main", "=== Початок runAsyncTasks ===");

    // 1. Макротаска setTimeout
    appendLog("macro", "Початок timeoutOperation");
    setTimeout(() => {
      appendLog("macro", "Виконано timeoutOperation");
      callback("timeoutOperation");
    }, 0);

    // 2. Мікротаска Promise
    appendLog("micro", "Початок promiseOperation");
    Promise.resolve().then(() => {
      appendLog("micro", "Виконано promiseOperation");
      callback("promiseOperation");
    });

    // 3. Окрема асинхронна операція з умови
    asyncOperation((name) => {
      appendLog("async", `Колбек всередині ${name}`);
      callback(name);
    });

    appendLog("main", "=== Кінець синхронної частини runAsyncTasks ===");
  }

  function mainCallback(from) {
    appendLog("main", `Головний callback викликаний з: ${from}`);
  }

  runBtn.addEventListener("click", () => {
    runAsyncTasks(mainCallback);
  });

  clearBtn.addEventListener("click", () => {
    logList.innerHTML = "";
    logCounter = 0;
  });

  // Невеликий стартовий лог
  appendLog(
    "main",
    "Натисни «Запустити runAsyncTasks», а потім подивись порядок логів."
  );
})();

