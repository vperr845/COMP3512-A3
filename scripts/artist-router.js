/* Import artists array, registers 3 artist routes; YearOfBirth from String to Number 
for year compares, ensure country searches are not case sensitive. */
const { artists } = require("./data-provider.js");
const { sendListOrNotFound } = require("./response-helper.js");

const handleAllArtists = (app) => {
    app.get("/api/artists", (req, resp) => {
        resp.json(artists);
    });
};

const handleArtistsByYearAndCountry = (app) => {
    app.get("/api/artists/year/:country/:min/:max", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const min = Number(req.params.min);
        const max = Number(req.params.max);

        const matches = artists.filter(a => {
            const birthYear = Number(a.YearOfBirth);
            return (
                a.Nationality &&
                a.Nationality.toLowerCase() === country &&
                birthYear >= min &&
                birthYear <= max
            );
        });

        sendListOrNotFound(
            resp,
            matches,
            `No artists found from ${req.params.country} born between ${min} & ${max}`
        );
    });
};

const handleArtistsByCountry = (app) => {
    app.get("/api/artists/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = artists.filter(
            a => a.Nationality && a.Nationality.toLowerCase() === country
        );
        sendListOrNotFound(resp, matches, `No artists found from ${req.params.country}`);
    });
};

module.exports = {
    handleAllArtists,
    handleArtistsByYearAndCountry,
    handleArtistsByCountry
};