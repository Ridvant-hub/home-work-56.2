/**
 * ДЗ 56 – Асинхронність та Event Loop (Node.js)
 *
 * Функція runAsyncTasks(callback) приймає колбек, викликає його в кожній
 * асинхронній операції та логує початок / кінець.
 */

let logCounter = 0;
const startTime = () => performance.now();
let baseTime = startTime();

function formatTime(ms) {
  return `${ms.toFixed(1)}ms`;
}

function appendLog(type, text) {
  logCounter += 1;
  const now = startTime() - baseTime;
  const label = type.toUpperCase();
  const line = `[${String(logCounter).padStart(2, "0")}] [${formatTime(now)}] [${label}] ${text}`;
  console.log(line);
}

/**
 * Асинхронна операція з умови ДЗ:
 * викликає переданий callback після затримки.
 */
function asyncOperation(callback) {
  appendLog("async", "Початок asyncOperation");

  setTimeout(() => {
    appendLog("async", "Виконано asyncOperation");
    callback("asyncOperation");
  }, 400);
}

/**
 * Головна функція згідно ДЗ:
 * - приймає callback
 * - логуює початок і кінець
 * - викликає кілька асинхронних операцій (setTimeout, Promise, asyncOperation)
 * - у кожній асинхронній операції викликає переданий callback(...)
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

  // 3. Асинхронна операція з умови
  asyncOperation((name) => {
    appendLog("async", `Колбек всередині ${name}`);
    callback(name);
  });

  appendLog("main", "=== Кінець синхронної частини runAsyncTasks ===");
}

// Запуск при виконанні файлу
function mainCallback(from) {
  appendLog("main", `Головний callback викликаний з: ${from}`);
}

baseTime = startTime();
appendLog("main", "Запуск runAsyncTasks (Node.js)...");
runAsyncTasks(mainCallback);

export { runAsyncTasks, asyncOperation, appendLog };
