# 💓 Heartbeat Monitor

A modern, efficient web-based heartbeat monitor with Apple Watch integration and real-time statistics.

## ✨ Features

- **Real-time Heart Rate Monitoring** - Live heart rate simulation with color-coded display
- **Apple Watch Integration** - Import data from Health app, manual entry, and Bluetooth support
- **Smart Statistics** - Real-time average, minimum, and maximum calculations
- **Responsive Design** - Beautiful UI built with Tailwind CSS
- **Performance Optimized** - O(1) statistics calculation and efficient memory management
- **Control Functions** - Start, stop, pause, and reset monitoring

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/heartbeat-seed.git
   cd heartbeat-seed
   ```

2. **Open in browser**
   ```bash
   open index.html
   ```
   Or simply double-click `index.html` to open in your default browser.

## 📱 Apple Watch Integration

### Method 1: Health App Export (Recommended)
1. Open Health app on your iPhone
2. Navigate to Heart Rate → Export Data
3. Choose CSV format and export
4. Click "Import Health Data" in the web app
5. Select your exported file

### Method 2: Manual Entry
- Click "Manual Entry" and input your current heart rate from your Apple Watch

### Method 3: Bluetooth Heart Rate Monitor
- Connect compatible Bluetooth heart rate devices (Polar, Garmin, etc.)

## 🎯 Usage

1. **Start Monitoring** - Click "Start" to begin heart rate simulation
2. **View Statistics** - Real-time average, min, and max values
3. **Control Monitoring** - Use Start/Stop/Pause/Reset buttons
4. **Import Data** - Upload your Apple Watch data for analysis

## 🎨 Color Coding

- 🔵 **Blue**: Below 70 BPM (low heart rate)
- 🟢 **Green**: 70-90 BPM (normal heart rate)  
- 🔴 **Red**: Above 90 BPM (high heart rate)

## ⚡ Performance Features

- **O(1) Statistics** - Constant-time calculations regardless of data size
- **Memory Management** - Automatic cleanup with 1000 reading limit
- **Optimized DOM Updates** - Minimal reflows and repaints
- **Efficient CSV Parsing** - Fast import of large Health app exports

## 🛠️ Technical Details

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Styling**: Tailwind CSS (CDN)
- **Performance**: Optimized algorithms and memory management
- **Browser Support**: Modern browsers with Web Bluetooth API support

## 📁 Project Structure

```
heartbeat-seed/
├── index.html          # Main HTML file
├── script.js           # JavaScript application logic
├── style.css           # Custom CSS animations
├── README.md           # Project documentation
└── .gitignore          # Git ignore rules
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Tailwind CSS](https://tailwindcss.com/)
- Inspired by modern health monitoring applications
- Optimized for performance and user experience
