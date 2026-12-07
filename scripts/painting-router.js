/* Import paintings array, registers 6 painting routes; .find for single object, 
and .filter for returning arrays (gallery, artist, etc.). */
const { paintings } = require("./data-provider.js");
const { sendListOrNotFound, sendItemOrNotFound } = require("./response-helper.js");

const handleAllPaintings = (app) => {
    app.get("/api/paintings", (req, resp) => {
        resp.json(paintings);
    });
};

const handleSinglePainting = (app) => {
    app.get("/api/painting/:id", (req, resp) => {
        const match = paintings.find(p => p.paintingID == req.params.id);
        sendItemOrNotFound(resp, match, `No painting found with ID ${req.params.id}`);
    });
};

const handlePaintingsByGallery = (app) => {
    app.get("/api/painting/gallery/:id", (req, resp) => {
        const matches = paintings.filter(p => p.gallery && p.gallery.galleryID == req.params.id);
        sendListOrNotFound(resp, matches, `No paintings found for the gallery ID ${req.params.id}`);
    });
};

const handlePaintingsByArtist = (app) => {
    app.get("/api/painting/artist/:id", (req, resp) => {
        const matches = paintings.filter(p => p.artist && p.artist.artistID == req.params.id);
        sendListOrNotFound(resp, matches, `No paintings found for the artist ID ${req.params.id}`);
    });
};

const handlePaintingsByYear = (app) => {
    app.get("/api/painting/year/:min/:max", (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        const matches = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);
        sendListOrNotFound(resp, matches, `No paintings found between years ${min} & ${max}`);
    });
};

const handlePaintingsByTitle = (app) => {
    app.get("/api/painting/title/:text", (req, resp) => {
        const search = req.params.text.toLowerCase();
        const matches = paintings.filter(p => p.title && p.title.toLowerCase().includes(search));
        sendListOrNotFound(resp, matches, `No paintings found matching the title "${req.params.text}"`);
    });
};

module.exports = {
    handleAllPaintings,
    handleSinglePainting,
    handlePaintingsByGallery,
    handlePaintingsByArtist,
    handlePaintingsByYear,
    handlePaintingsByTitle
};