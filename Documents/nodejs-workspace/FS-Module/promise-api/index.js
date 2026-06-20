import * as fs from 'fs/promises';

//Creating Directory / Folder
// try {
//     await fs.mkdir("/Users/daishadavis/Documents/nodejs/courses/redux/redux-toolkit", {recursive: true})
//     console.log("Folder Created ...");
    
// } catch (error) {
//     console.log(error);
// }


// Read the Content of a file
// try {
//     const files = await fs.readdir("/Users/daishadavis/Documents/nodejs/");
//     for (const file of files) {
//         console.log(file);
//     }
// } catch (error) {
//     console.log(error)
// }

// Remove Folder / Directory
// try {
//     await fs.rmdir("/Users/daishadavis/Documents/nodejs/courses");
// } catch (error) {
//     console.log(error);
// }

// Create and Write Files 
// try {
//     fs.writeFile("README.md", "Hello Daisha Davis ");
// } catch (error) {
//     console.log(error);
// }

// Appending information
// try {
//     await fs.appendFile("README.md", "Daisha is the best developer in the world \n");
// } catch (error) {
//     console.log(error);
// }

// Copy a File
// try {
//     await fs.copyFile('README.md', 'info.txt');
// } catch (error) {
//     console.log(error)
// }

// Get File Information
try {
    const info = await fs.stat("info.txt");
    console.log(info.isDirectory());
    console.log(info.isFile());
} catch (error) {
    console.log(error)
}
