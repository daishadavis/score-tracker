import { error } from "console";
import * as fs from "fs";

fs.mkdir("/Users/daishadavis/Documents/nodejs/", (error) => {
    if (error) throw error
    console.log('Directory Created ...');
})