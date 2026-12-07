/* Import galleries array, registers 2 gallery routes; return all galleries/
filter by GalleryCountry (also ensure not case sensitive). */
const { galleries } = require("./data-provider.js");
const { sendListOrNotFound } = require("./response-helper.js");

const handleAllGalleries = (app) => {
    app.get("/api/galleries", (req, resp) => {
        resp.json(galleries);
    });
};

const handleGalleriesByCountry = (app) => {
    app.get("/api/galleries/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = galleries.filter(
            g => g.GalleryCountry && g.GalleryCountry.toLowerCase() === country
        );
        sendListOrNotFound(resp, matches, `No galleries found in ${req.params.country}`);
    });
};

module.exports = {
    handleAllGalleries,
    handleGalleriesByCountry
};