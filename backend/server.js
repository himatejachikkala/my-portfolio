
const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    let filePath = path.join(__dirname, "..", req.url === "/" ? "index.html" : req.url);

    fs.readFile(filePath, (err, content) => {

        if (err) {
            res.writeHead(404);
            res.end("File not found");
            return;
        }

        let ext = path.extname(filePath);

        let contentType = {
            ".html": "text/html",
            ".css": "text/css",
            ".js": "text/javascript",
            ".png": "image/png",
            ".jpg": "image/jpeg",
            ".mp3": "audio/mpeg",
            ".mp4": "video/mp4",
            ".pdf": "application/pdf"
        };

        res.writeHead(200, {
            "Content-Type": contentType[ext] || "application/octet-stream"
        });

        res.end(content);
    });
});

server.listen(3000, () => {
    console.log("Portfolio running at http://localhost:3000");
});
