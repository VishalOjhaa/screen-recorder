# Screen Recorder

A production-ready browser screen recorder built with Next.js, React, and Tailwind CSS. Features screen and microphone recording, live preview, pause/resume functionality, and WebM export with a modern dark theme.

## Project Overview

Screen Recorder is a browser-based recording tool that leverages modern Chrome APIs to capture screen activity and microphone audio. The application features a clean, modular architecture with custom React hooks for business logic and reusable components for the UI. Built without external recording libraries, it demonstrates best practices in React development while delivering a premium user experience.

## 🎬 Demo

![Screen Recorder Demo](public/demo.gif)

## 📸 Screenshots

### Home

![Home](public/screenshots/home1.png)

### Audio Options

![Audio Options](public/screenshots/home2.png)

### Recording

![Recording](public/screenshots/recording.png)

### Paused

![Paused](public/screenshots/paused.png)

### Recording Complete

![Completed](public/screenshots/completed.png)

## Features

- **Screen Recording**: Capture entire screen, application windows, or browser tabs
- **Microphone Audio**: Record system audio with echo cancellation and noise suppression
- **Live Preview**: Real-time video preview during recording
- **Pause/Resume**: Pause and resume recordings without stopping
- **Recording Timer**: Precision timing display (MM:SS format)
- **Status Indicators**: Visual feedback for recording state (Ready, Recording, Paused, Completed, Error)
- **WebM Export**: Download recordings as optimized WebM files with timestamped filenames
- **Auto-Stop**: Automatically stops recording when screen sharing ends
- **Error Handling**: Comprehensive error handling with user-friendly error messages
- **Loading States**: Visual feedback while requesting permissions
- **Keyboard Shortcuts**: R (Start), Space (Pause/Resume), S (Stop), D (Download)
- **Responsive Design**: Fully responsive UI that works on all screen sizes
- **Chrome Optimized**: Specifically optimized for Chrome browser with fallback MIME type support

## Folder Structure

```
screenRecorder/
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.js            # Root layout component
│   └── page.js              # Main recorder page component
├── components/
│   ├── Button.js            # Reusable button component
│   ├── Card.js              # Reusable card container
│   ├── Controls.js          # Recording control buttons
│   ├── Preview.js           # Video preview with empty state
│   ├── StatusIndicator.js   # Animated status indicator
│   └── Timer.js             # Time display component
├── hooks/
│   ├── useKeyboardShortcuts.js  # Keyboard event handling
│   ├── useScreenRecorder.js     # MediaRecorder wrapper and stream management
│   └── useTimer.js              # Precision timer utility
├── package.json             # Dependencies and scripts
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── postcss.config.js        # PostCSS configuration
```

## Architecture Decisions

### Custom Hooks for Business Logic

**Why**: Separating business logic from UI components makes the codebase more testable, reusable, and maintainable. Each hook has a single responsibility:

- **useScreenRecorder**: Encapsulates MediaRecorder API, stream management, and recording lifecycle
- **useTimer**: Provides precision timing with start, pause, resume, and stop operations
- **useKeyboardShortcuts**: Centralizes keyboard event handling

### Component-Based UI

**Why**: Breaking the UI into small, reusable components follows React best practices and makes the codebase easier to understand and modify:

- **Button**: Consistent button styling with variants (primary, secondary, danger, success) and loading states
- **Card**: Reusable container with consistent styling
- **Preview**: Handles video display and empty states
- **StatusIndicator**: Visual feedback for recording state
- **Controls**: Orchestrates all recording control buttons

### Flat Structure

**Why**: For a project of this size, a flat structure without unnecessary nesting keeps the codebase simple and easy to navigate. No overengineering with complex folder hierarchies or abstraction layers.

### Client-Side Only

**Why**: The application uses browser APIs that only work in the client, so we use `'use client'` directive. This is appropriate for this use case and avoids unnecessary server-side complexity.

## Browser APIs Used

- **MediaDevices API**
  - `getDisplayMedia()` - Screen capture
  - `getUserMedia()` - Microphone access

- **MediaRecorder API**
  - Recording media streams
  - Data chunk collection
  - MIME type detection with fallbacks

- **MediaStream API**
  - Stream track management
  - Video/audio track combination

- **Blob API**
  - Recording data aggregation
  - WebM file generation

- **URL API**
  - Object URL creation for downloads

## Installation

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- Chrome browser (version 72 or higher)

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd screenRecorder
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Running the Project

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Usage

1. Click **Start Recording** or press `R`
2. Select the screen, window, or tab you want to record
3. Allow microphone access when prompted
4. Use **Pause** (`Space`) and **Resume** (`Space`) to control recording
5. Click **Stop** or press `S` to finish recording
6. Click **Download Recording** or press `D` to save as WebM file

## Screenshots

*Note: Screenshots will be added here demonstrating the application interface.*

- [ ] Main interface with empty state
- [ ] Active recording with live preview
- [ ] Paused recording state
- [ ] Completed recording with download option

## Future Improvements

- [ ] Add audio-only recording mode
- [ ] Implement video annotations/drawing tools
- [ ] Add recording quality settings (resolution, bitrate)
- [ ] Support for additional output formats (MP4, GIF)
- [ ] Cloud storage integration (direct upload)
- [ ] Recording history and management
- [ ] Webcam overlay support
- [ ] Audio level visualization
- [ ] Recording trimming/editing capabilities
- [ ] Multi-language support
- [ ] Customizable keyboard shortcuts
- [ ] Export settings presets
- [ ] Picture-in-picture mode for preview

## Browser Compatibility

- **Chrome**: 72+ (full support)
- **Edge**: 79+ (full support)
- **Firefox**: Partial support (screen sharing may vary)
- **Safari**: Limited support (MediaRecorder support varies)

*Note: This application is optimized for Chrome browser.*

## License

MIT License

Copyright (c) 2026 Screen Recorder

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

For issues, questions, or suggestions, please open an issue on the repository.

---

Built with Next.js, React, and Tailwind CSS • Chrome optimized
