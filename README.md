# Tauri Minimal Template

A minimal Tauri boilerplate for building small, fast, secure, cross-platform applications.

## Features

- Minimal configuration
- Vanilla HTML, CSS, and JavaScript
- Ready to use for rapid prototyping
- Cross-platform support (Windows, macOS, Linux)

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [Rust](https://www.rust-lang.org/tools/install)
- Platform-specific dependencies:
  - **Linux**: See [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/#linux)
  - **macOS**: Xcode Command Line Tools
  - **Windows**: Microsoft Visual Studio C++ Build Tools

## Setup

1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   cd tauri-minimal
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run in development mode:
   ```bash
   npm run dev
   ```

## Build

Create a production build:
```bash
npm run build
```

The compiled application will be available in `src-tauri/target/release`.

## Project Structure

```
tauri-minimal/
├── index.html          # Main HTML file
├── styles.css          # Application styles
├── script.js           # Frontend JavaScript
├── package.json        # Node.js dependencies and scripts
├── src-tauri/          # Tauri backend
│   ├── src/
│   │   └── main.rs     # Rust entry point
│   ├── Cargo.toml      # Rust dependencies
│   ├── tauri.conf.json # Tauri configuration
│   └── build.rs        # Build script
└── README.md
```

## Customization

- **App Name**: Update `productName` in `src-tauri/tauri.conf.json`
- **Window Size**: Modify `width` and `height` in `src-tauri/tauri.conf.json`
- **App Identifier**: Change `identifier` in `src-tauri/tauri.conf.json`
- **Icons**: Add your app icons to `src-tauri/icons/`

## Documentation

For more information, visit the [Tauri documentation](https://v2.tauri.app/).

## License

See LICENSE file for details.
