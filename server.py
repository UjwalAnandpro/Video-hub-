"""Streaming Media Server with HTTP Byte-Range Support for VideoHub."""

import http.server
import socketserver
import os
import re
import mimetypes
import json
import sys

PORT = 8080
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

class VideoStreamingRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def do_GET(self):
        # API endpoints
        if self.path == "/api/videos":
            videos = self._scan_local_videos()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(json.dumps(videos).encode("utf-8"))
            return

        # Decode path
        path_clean = self.path.split("?")[0].lstrip("/")
        file_path = os.path.join(BASE_DIR, path_clean)

        # Check if requested file is a video requiring HTTP Range streaming
        if os.path.isfile(file_path) and file_path.lower().endswith((".mp4", ".webm", ".mkv", ".mov")):
            self._handle_video_range_request(file_path)
            return

        super().do_GET()

    def _scan_local_videos(self):
        """Scans folder for local video files and returns structured playlist."""
        video_files = [f for f in os.listdir(BASE_DIR) if f.lower().endswith((".mp4", ".webm", ".mkv", ".mov"))]
        playlist = []

        for idx, vf in enumerate(video_files):
            size_mb = os.path.getsize(os.path.join(BASE_DIR, vf)) / (1024 * 1024)
            name_clean = os.path.splitext(vf)[0].replace("#", "").replace("_", " ").title()
            playlist.append({
                "id": f"local-vid-{idx+1}",
                "title": f"{name_clean} (Local Video)",
                "category": "funny" if "funny" in vf.lower() else "tech",
                "url": vf,
                "thumbnail": "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=60",
                "creator": "Ujwal Anand",
                "views": "Local HD",
                "date": f"{size_mb:.1f} MB",
                "duration": "HD 60fps",
                "likes": 1280,
                "liked": False,
                "description": f"High Definition local media stream: {vf}",
                "comments": [
                  {"author": "System", "text": "Local video loaded directly from repository."}
                ]
            })

        # Add curated sample streams
        playlist.extend([
            {
                "id": "sample-1",
                "title": "Building Autonomous AI Agents with Python & LLMs in 2026",
                "category": "tech",
                "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
                "thumbnail": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
                "creator": "TechLab Pro",
                "views": "850K views",
                "date": "1 week ago",
                "duration": "9:56",
                "likes": 38900,
                "liked": False,
                "description": "Deep dive into ReAct agents, dynamic tool execution, and vector memory retrieval architectures.",
                "comments": [{"author": "Rahul", "text": "Best tech explanation so far. Very clear!"}]
            },
            {
                "id": "sample-2",
                "title": "Relaxing 4K Nature Walk: Forest Stream & Peaceful Sunset",
                "category": "nature",
                "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
                "thumbnail": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop&q=60",
                "creator": "Earth Explorers",
                "views": "1.2M views",
                "date": "2 weeks ago",
                "duration": "10:53",
                "likes": 54100,
                "liked": False,
                "description": "Experience the tranquility of untouched nature in ultra-high resolution with natural ambient sound.",
                "comments": []
            }
        ])
        return playlist

    def _handle_video_range_request(self, file_path):
        file_size = os.path.getsize(file_path)
        mime_type, _ = mimetypes.guess_type(file_path)
        if not mime_type:
            mime_type = "video/mp4"

        range_header = self.headers.get("Range")

        if not range_header:
            # Full content
            self.send_response(200)
            self.send_header("Content-Type", mime_type)
            self.send_header("Content-Length", str(file_size))
            self.send_header("Accept-Ranges", "bytes")
            self.end_headers()
            with open(file_path, "rb") as f:
                self.copyfile(f, self.wfile)
            return

        # Range request (HTTP 206 Partial Content)
        range_match = re.match(r"bytes=(\d+)-(\d*)", range_header)
        if not range_match:
            self.send_error(416, "Requested Range Not Satisfiable")
            return

        start = int(range_match.group(1))
        end = int(range_match.group(2)) if range_match.group(2) else file_size - 1

        if start >= file_size or end >= file_size or start > end:
            self.send_error(416, "Requested Range Not Satisfiable")
            return

        content_length = (end - start) + 1

        self.send_response(206)
        self.send_header("Content-Type", mime_type)
        self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
        self.send_header("Content-Length", str(content_length))
        self.send_header("Accept-Ranges", "bytes")
        self.end_headers()

        with open(file_path, "rb") as f:
            f.seek(start)
            bytes_left = content_length
            chunk_size = 64 * 1024
            while bytes_left > 0:
                to_read = min(chunk_size, bytes_left)
                data = f.read(to_read)
                if not data:
                    break
                self.wfile.write(data)
                bytes_left -= len(data)

def start_server(port: int = PORT):
    with socketserver.TCPServer(("", port), VideoStreamingRequestHandler) as httpd:
        print("\n=======================================================")
        print(f"  🎬 VideoHub Streaming Server is running at:")
        print(f"  👉 http://localhost:{port}")
        print("=======================================================\n")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down VideoHub server...")

if __name__ == "__main__":
    port = PORT
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass
    start_server(port)
