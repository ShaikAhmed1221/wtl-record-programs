const http = require("http");
const fs = require("fs");
const os = require("os");

var server = http.createServer(function (req, res) {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("Hello World\n");
  res.write("Date:" + Date());
  res.write("Hostname:" + os.hostname());
  res.write("Architecture" + os.arch());
  res.write("Platform" + os.platform());
  res.write("OS" + os.type());
  var text = fs.readFileSync("content.txt", "utf8");
  res.write(text);
  res.end();
});

server.listen(8080);

fs.open("myfile1.txt", "w", function (err, file) {
  if (err) throw err;
  console.log("File opened successfully!");
});

fs.appendFile("myfile1.txt", "this is appended text", function (err) {
  if (err) throw err;
  console.log("Text appended successfully!");
});
fs.writeFile("myfile2.txt", "Hello Content", function (err) {
  if (err) throw err;
  console.log("File created and content written successfully!");
});

fs.rename("myfile1.txt", "renamedfile.txt", function (err) {
  if (err) throw err;
  console.log("File renamed successfully!");
});
