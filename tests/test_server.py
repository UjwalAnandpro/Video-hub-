"""Unit tests for VideoHub streaming server and video scanning."""

import unittest
import os
from server import VideoStreamingRequestHandler, BASE_DIR

class TestVideoHubServer(unittest.TestCase):
    def test_local_video_files_detected(self):
        handler = VideoStreamingRequestHandler.__new__(VideoStreamingRequestHandler)
        videos = handler._scan_local_videos()
        self.assertTrue(len(videos) >= 1)
        
        # Verify local video file is present in catalog
        local_vids = [v for v in videos if "#funnyexpression" in v["url"]]
        self.assertTrue(len(local_vids) >= 1)
        self.assertEqual(local_vids[0]["category"], "funny")

    def test_html_and_assets_exist(self):
        self.assertTrue(os.path.exists(os.path.join(BASE_DIR, "index.html")))
        self.assertTrue(os.path.exists(os.path.join(BASE_DIR, "style.css")))
        self.assertTrue(os.path.exists(os.path.join(BASE_DIR, "app.js")))

if __name__ == "__main__":
    unittest.main()
