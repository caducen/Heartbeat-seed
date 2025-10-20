// The hum that keeps us flying
// Heartbeat Monitor Functions
class HeartbeatMonitor {
    constructor() {
        this.isRunning = false;
        this.intervalId = null;
        this.heartRateHistory = [];
        this.currentHeartRate = 60;
        
        // Performance optimizations
        this.maxHistorySize = 1000; // Limit memory usage
        this.sum = 0; // Running sum for average calculation
        this.min = Infinity;
        this.max = -Infinity;
        this.lastColorClass = '';
        
        this.initializeElements();
    }

    initializeElements() {
        this.heartbeatDisplay = document.getElementById('heartbeat');
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.averageDisplay = document.getElementById('average');
        this.minDisplay = document.getElementById('min');
        this.maxDisplay = document.getElementById('max');
        this.statusDisplay = document.getElementById('status');
    }

    // Generate realistic heart rate (60-100 BPM with some variation)
    generateHeartRate() {
        const baseRate = 70;
        const variation = Math.floor(Math.random() * 20) - 10; // -10 to +10
        return Math.max(60, Math.min(100, baseRate + variation));
    }

    // Start monitoring
    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.updateStatus('Monitoring...');
        this.updateButtonStates();
        
        this.intervalId = setInterval(() => {
            this.currentHeartRate = this.generateHeartRate();
            this.addHeartRateData(this.currentHeartRate);
            this.updateDisplay();
            this.updateStatistics();
        }, 1000);
    }

    // Stop monitoring
    stop() {
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.updateStatus('Stopped');
        this.updateButtonStates();
    }

    // Pause monitoring (keeps data)
    pause() {
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.updateStatus('Paused');
        this.updateButtonStates();
    }

    // Reset all data
    reset() {
        this.stop();
        this.heartRateHistory = [];
        this.currentHeartRate = 60;
        this.sum = 0;
        this.min = Infinity;
        this.max = -Infinity;
        this.lastColorClass = '';
        this.updateDisplay();
        this.updateStatistics();
        this.updateStatus('Ready');
    }

    // Optimized method to add heart rate data with running calculations
    addHeartRateData(rate) {
        this.heartRateHistory.push(rate);
        this.sum += rate;
        
        // Update min/max efficiently
        if (rate < this.min) this.min = rate;
        if (rate > this.max) this.max = rate;
        
        // Limit history size to prevent memory issues
        if (this.heartRateHistory.length > this.maxHistorySize) {
            const removedRate = this.heartRateHistory.shift();
            this.sum -= removedRate;
            
            // Recalculate min/max if needed (only when removing min/max)
            if (removedRate === this.min || removedRate === this.max) {
                this.recalculateMinMax();
            }
        }
    }

    // Recalculate min/max when needed (rare case)
    recalculateMinMax() {
        this.min = Math.min(...this.heartRateHistory);
        this.max = Math.max(...this.heartRateHistory);
    }

    // Update the main display (optimized)
    updateDisplay() {
        this.heartbeatDisplay.textContent = this.currentHeartRate;
        
        // Only update class if color needs to change
        let newColorClass;
        if (this.currentHeartRate < 70) {
            newColorClass = 'text-6xl font-bold text-blue-500';
        } else if (this.currentHeartRate > 90) {
            newColorClass = 'text-6xl font-bold text-red-500';
        } else {
            newColorClass = 'text-6xl font-bold text-green-500';
        }
        
        // Only update DOM if class actually changed
        if (newColorClass !== this.lastColorClass) {
            this.heartbeatDisplay.className = newColorClass;
            this.lastColorClass = newColorClass;
        }
    }

    // Update statistics display (optimized - O(1) instead of O(n))
    updateStatistics() {
        if (this.heartRateHistory.length === 0) {
            this.averageDisplay.textContent = '0';
            this.minDisplay.textContent = '0';
            this.maxDisplay.textContent = '0';
            return;
        }

        // Use pre-calculated values for O(1) performance
        const average = Math.round(this.sum / this.heartRateHistory.length);
        const min = this.min === Infinity ? 0 : this.min;
        const max = this.max === -Infinity ? 0 : this.max;

        this.averageDisplay.textContent = average;
        this.minDisplay.textContent = min;
        this.maxDisplay.textContent = max;
    }

    // Update status display
    updateStatus(status) {
        this.statusDisplay.textContent = status;
    }

    // Update button states
    updateButtonStates() {
        this.startBtn.disabled = this.isRunning;
        this.stopBtn.disabled = !this.isRunning;
        this.pauseBtn.disabled = !this.isRunning;
    }

    // Get heart rate history
    getHistory() {
        return [...this.heartRateHistory];
    }

    // Get current heart rate
    getCurrentRate() {
        return this.currentHeartRate;
    }

    // Check if monitoring is active
    isActive() {
        return this.isRunning;
    }

    // Import heart rate data from Health app export (optimized)
    importHealthData(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const csv = e.target.result;
                const heartRateData = this.parseCSVOptimized(csv);
                
                if (heartRateData.length > 0) {
                    // Reset tracking variables
                    this.sum = 0;
                    this.min = Infinity;
                    this.max = -Infinity;
                    
                    // Add all data efficiently
                    for (const rate of heartRateData) {
                        this.addHeartRateData(rate);
                    }
                    
                    this.currentHeartRate = heartRateData[heartRateData.length - 1];
                    this.updateDisplay();
                    this.updateStatistics();
                    this.updateStatus(`Imported ${heartRateData.length} readings`);
                    alert(`Successfully imported ${heartRateData.length} heart rate readings!`);
                } else {
                    alert('No valid heart rate data found in the file.');
                }
            } catch (error) {
                alert('Error reading file: ' + error.message);
            }
        };
        reader.readAsText(file);
    }

    // Optimized CSV parsing
    parseCSVOptimized(csv) {
        const heartRateData = [];
        const lines = csv.split('\n');
        
        // Use for loop for better performance than forEach
        for (let i = 1; i < lines.length; i++) { // Skip header
            const line = lines[i];
            if (!line) continue; // Skip empty lines
            
            // Find second comma for heart rate value
            let firstComma = line.indexOf(',');
            if (firstComma === -1) continue;
            
            let secondComma = line.indexOf(',', firstComma + 1);
            if (secondComma === -1) continue;
            
            // Extract heart rate value
            const heartRateStr = line.substring(firstComma + 1, secondComma).trim();
            const heartRate = parseInt(heartRateStr, 10);
            
            if (!isNaN(heartRate) && heartRate > 0 && heartRate <= 300) {
                heartRateData.push(heartRate);
            }
        }
        
        return heartRateData;
    }

    // Manual heart rate input (optimized)
    setManualHeartRate(rate) {
        if (rate >= 30 && rate <= 200) {
            this.currentHeartRate = rate;
            this.addHeartRateData(rate);
            this.updateDisplay();
            this.updateStatistics();
            this.updateStatus('Manual input');
        } else {
            alert('Please enter a heart rate between 30 and 200 BPM');
        }
    }

    // Try to connect to Bluetooth heart rate monitor
    async connectBluetooth() {
        try {
            if (!navigator.bluetooth) {
                throw new Error('Bluetooth not supported in this browser');
            }

            const device = await navigator.bluetooth.requestDevice({
                filters: [
                    { services: ['heart_rate'] },
                    { namePrefix: 'Heart' },
                    { namePrefix: 'Polar' },
                    { namePrefix: 'Garmin' }
                ],
                optionalServices: ['heart_rate']
            });

            const server = await device.gatt.connect();
            const service = await server.getPrimaryService('heart_rate');
            const characteristic = await service.getCharacteristic('heart_rate_measurement');

            await characteristic.startNotifications();
            characteristic.addEventListener('characteristicvaluechanged', (event) => {
                const value = event.target.value;
                const heartRate = value.getUint8(1); // Heart rate is usually at index 1
                this.setManualHeartRate(heartRate);
            });

            this.updateStatus('Connected to Bluetooth device');
            return true;
        } catch (error) {
            console.error('Bluetooth connection failed:', error);
            this.updateStatus('Bluetooth connection failed');
            alert('Bluetooth connection failed: ' + error.message);
            return false;
        }
    }
}

// Initialize the monitor when the page loads
let monitor;

document.addEventListener('DOMContentLoaded', () => {
    monitor = new HeartbeatMonitor();
    
    // Set up event listeners
    document.getElementById('startBtn').addEventListener('click', () => monitor.start());
    document.getElementById('stopBtn').addEventListener('click', () => monitor.stop());
    document.getElementById('pauseBtn').addEventListener('click', () => monitor.pause());
    document.getElementById('resetBtn').addEventListener('click', () => monitor.reset());
    
    // New event listeners for Apple Watch integration
    document.getElementById('importBtn').addEventListener('click', () => {
        document.getElementById('fileInput').click();
    });
    
    document.getElementById('fileInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            monitor.importHealthData(file);
        }
    });
    
    document.getElementById('bluetoothBtn').addEventListener('click', () => {
        monitor.connectBluetooth();
    });
    
    document.getElementById('manualInputBtn').addEventListener('click', () => {
        const rate = prompt('Enter your current heart rate (BPM):');
        if (rate) {
            monitor.setManualHeartRate(parseInt(rate));
        }
    });
});
