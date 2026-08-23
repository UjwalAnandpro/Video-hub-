# 🎬 VideoHub - Stream, Discover & Share

[![Language](https://img.shields.io/badge/Language-HTML5%20%7C%20CSS3%20%7C%20JavaScript%20%7C%20Python-blue.svg)]()
[![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Local%20Streaming-brightgreen.svg)]()
[![License](https://img.shields.io/badge/License-MIT-green.svg)]()

A modern, high-performance, dark-themed video streaming platform and media hub with custom HTML5 video player controls, HTTP byte-range video streaming server (`206 Partial Content`), interactive comments, like counters, video upload modal, and live search filtering.

---

## 🌟 Key Features

- 🎥 **Custom Video Player:**
  - Full custom controls overlay: Play/Pause, 10s Rewind/Forward, Volume & Mute toggle, Speed selector (0.5x - 2.0x), Picture-in-Picture (PiP), and Fullscreen.
  - Keyboard shortcuts (`Space`/`k` to play/pause, `f` for fullscreen, `m` to mute, `ArrowLeft`/`ArrowRight` to seek).
- ⚡ **HTTP Byte-Range Streaming Server (`server.py`):**
  - Native Python server with `Accept-Ranges: bytes` & `206 Partial Content` support for seamless video seeking.
  - Automatically scans and streams local media files (e.g. `#funnyexpression_1080p60.mp4`).
- 🔍 **Live Search & Category Filtering:**
  - Real-time instant search by title, creator, or tags.
  - Filter pills: Funny & Memes, AI & Tech, Tutorials, Nature & 4K, Shorts.
- 💬 **Interactive Comments & Likes:**
  - Live comment submission and persistent likes state.
- 📤 **Video Upload & Media Manager:**
  - Modal to add new local or remote video sources to the library.

---

## 🚀 Quick Start

### 1. Launch Streaming Server
```bash
python server.py
```
Or on Windows:
```cmd
.\run.bat
```
👉 Open your browser at **`http://localhost:8080`**!

### 2. Run Automated Tests
```bash
python -m unittest discover tests
```

---

## 📁 Repository Structure

```
Video-hub-/
├── index.html           # Main streaming web application
├── style.css            # Dark glassmorphic streaming theme
├── app.js               # Frontend player & playlist controller
├── server.py            # HTTP Range streaming & media server
├── tests/
│   └── test_server.py   # Test suite
├── run.bat              # Windows launcher
├── requirements.txt
└── README.md
```