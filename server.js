/* Express app; import three router modules (rather than one big module) 
and passes app into handler functions. Covers 11 routes */
const express = require("express");
const paintingRouter = require("./scripts/painting-router.js");
const artistRouter = require("./scripts/artist-router.js");
const galleryRouter = require("./scripts/gallery-router.js");

const app = express();
const port = process.env.PORT || 8080;

// Painting
paintingRouter.handleAllPaintings(app); // 1
paintingRouter.handleSinglePainting(app); // 2
paintingRouter.handlePaintingsByGallery(app); // 3
paintingRouter.handlePaintingsByArtist(app); // 4
paintingRouter.handlePaintingsByYear(app); // 5
paintingRouter.handlePaintingsByTitle(app); // 6

// Artists
artistRouter.handleAllArtists(app); // 7
artistRouter.handleArtistsByYearAndCountry(app); // 8
artistRouter.handleArtistsByCountry(app); // 9

// Gallery
galleryRouter.handleAllGalleries(app); // 10
galleryRouter.handleGalleriesByCountry(app); // 11

app.get("/", (req, resp) => {
    resp.json({ message: "Art Gallery API's running. Use /api endpoints to query data." });
});

app.listen(port, () => {
    console.log(`Server now listening on port ${port}`);
});