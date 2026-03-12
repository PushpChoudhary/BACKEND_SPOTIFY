// 1. Standardize imports using CommonJS
const ImageKit = require('@imagekit/nodejs');

require('dotenv').config();

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadFile(file) {
    try {
        const result = await client.files.upload({
            file: file,
            fileName: "music_" + Date.now(),
            folder: "yt-complete-backend/music" 
        });

        return result;
    } catch (error) {
        // Log the error for debugging and re-throw it to be handled by your controller
        console.error("ImageKit Upload Error:", error);
        throw error; 
    }
}

module.exports = { uploadFile };