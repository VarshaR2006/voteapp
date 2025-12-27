const { spawn } = require('child_process');
const path = require('path');

// Colors for console output
const colors = {
    backend: '\x1b[34m', // Blue
    frontend: '\x1b[32m', // Green
    reset: '\x1b[0m',
    error: '\x1b[31m' // Red
};

console.log(`${colors.backend}Starting Backend...${colors.reset}`);

const backend = spawn('npm', ['start'], {
    cwd: path.join(__dirname, 'backend'),
    shell: true,
    stdio: ['ignore', 'pipe', 'pipe']
});

let backendPort = null;

backend.stdout.on('data', (data) => {
    const output = data.toString();
    process.stdout.write(`${colors.backend}[Backend] ${output}${colors.reset}`);

    // Detect port from backend output
    const match = output.match(/Server running on port (\d+)/);
    if (match && !backendPort) {
        backendPort = match[1];
        console.log(`${colors.backend}Backend started on port: ${backendPort}${colors.reset}`);
        startFrontend(backendPort);
    }
});

backend.stderr.on('data', (data) => {
    process.stderr.write(`${colors.error}[Backend Error] ${data.toString()}${colors.reset}`);
});

function startFrontend(port) {
    console.log(`${colors.frontend}Starting Frontend connected to port ${port}...${colors.reset}`);

    const frontend = spawn('npm', ['run', 'dev'], {
        cwd: path.join(__dirname, 'frontend'),
        shell: true,
        env: { ...process.env, VITE_API_URL: `http://localhost:${port}/api/polls` },
        stdio: 'inherit'
    });

    frontend.on('close', (code) => {
        console.log(`${colors.frontend}Frontend process exited with code ${code}${colors.reset}`);
        backend.kill();
        process.exit(code);
    });
}

backend.on('close', (code) => {
    console.log(`${colors.backend}Backend process exited with code ${code}${colors.reset}`);
    process.exit(code);
});
