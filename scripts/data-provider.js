// fs and path to read the 3 json files (artists, galleries, paintings-nested) once server started > parse > export.
const fs = require("node:fs");
const path = require("node:path");

function loadJsonData(filename) {
    const filePath = path.join(__dirname, "..", "data", filename);
    const rawData = fs.readFileSync(filePath, "utf8");
    return JSON.parse(rawData);
}

const artists = loadJsonData("artists.json");
const galleries = loadJsonData("galleries.json");
const paintings = loadJsonData("paintings-nested.json");

module.exports = {
    artists,
    galleries,
    paintings
};