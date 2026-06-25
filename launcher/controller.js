const { exec } = require("child_process");

function startBackend() {
  exec(
    'start powershell -NoExit -Command "cd C:\\k\\KVRAT\\apps\\backend; npm install; npm run start:dev"'
  );
}

function startFrontend() {
  exec(
    'start powershell -NoExit -Command "cd C:\\k\\KVRAT\\apps\\kvrat-landing; npm install; npm run dev"'
  );
}

function stopAll() {
  exec("taskkill /F /IM node.exe");
}

module.exports = {
  startBackend,
  startFrontend,
  stopAll
};