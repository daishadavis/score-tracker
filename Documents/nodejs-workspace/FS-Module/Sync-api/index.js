import * as fs from "fs"

// Create a Directory
fs.mkdirSync("/Users/daishadavis/Documents/nodejs/test/demo", {recursive: true});

// Remove Directory
fs.rmdirSync("/Users/daishadavis/Documents/nodejs/test/demo");