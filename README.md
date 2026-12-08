# COMP3512-A3

## Art Gallery Overview
Web API built with Node.js & Express; serves JSON data for artists, galleries, and paintings, returning a JSON message when there aren't any matches found.

## Technology Used
* **Node.js** – The JavaScript runtime environment.
* **Express** – Web framework and routing.
* **Render** – Cloud web service hosting used.

## Structure of the Project

| File | Description |
| :--- | :--- |
| `server.js` | Initialize Express app, register route handlers, start server. |
| `scripts/data-provider.js` | Load and parse JSON files from `data/` folder into memory on startup. |
| `scripts/response-helper.js` | Send JSON results or JSON not found message if queries returned empty. |
| `scripts/painting-router.js` | Endpoints for querying paintings by: ID, gallery, artist, year range, title. |
| `scripts/artist-router.js` | Endpoints for querying artists by: country and birth year range. |
| `scripts/gallery-router.js` | Endpoints for querying galleries by: country. |
| `data/` | Contain `artists.json`, `galleries.json`, and `paintings-nested.json` files. |

## (API) Endpoints

| # | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| 1. | `GET` | `/api/paintings` | Return JSON for all paintings. |
| 2. | `GET` | `/api/painting/:id` | Return one painting matching `paintingID`. |
| 3. | `GET` | `/api/painting/gallery/:id` | Return all paintings in `galleryID`. |
| 4. | `GET` | `/api/painting/artist/:id` | Return paintings made by `artistID`. |
| 5. | `GET` | `/api/painting/year/:min/:max` | Return paintings made between `:min` and `:max`. |
| 6. | `GET` | `/api/painting/title/:text` | Search for paintings where title contains `:text` (case insensitive). |
| 7. | `GET` | `/api/artists` | Return JSON for all artists. |
| 8. | `GET` | `/api/artists/:country` | Search for artists from `:country` (case insensitive). |
| 9. | `GET` | `/api/artists/year/:country/:min/:max` | Search for artists from `:country` born between `:min` and `:max` (case insensitive). |
| 10. | `GET` | `/api/galleries` | Return JSON for all galleries. |
| 11. | `GET` | `/api/galleries/:country` | Search for galleries located in `:country` (case insensitive). |

## Endpoint Testing

* **All Paintings:** [https://comp3512-a3-vp.onrender.com/api/paintings](https://comp3512-a3-vp.onrender.com/api/paintings)
* **Painting by ID (Valid):** [https://comp3512-a3-vp.onrender.com/api/painting/433](https://comp3512-a3-vp.onrender.com/api/painting/433)
* **Painting by ID (Non-numeric):** [https://comp3512-a3-vp.onrender.com/api/painting/sdfds](https://comp3512-a3-vp.onrender.com/api/painting/sdfds)
* **Painting by ID (Not Found):** [https://comp3512-a3-vp.onrender.com/api/painting/43374534856](https://comp3512-a3-vp.onrender.com/api/painting/43374534856)
* **Paintings by Gallery (Valid):** [https://comp3512-a3-vp.onrender.com/api/painting/gallery/7](https://comp3512-a3-vp.onrender.com/api/painting/gallery/7)
* **Paintings by Gallery (Not Found):** [https://comp3512-a3-vp.onrender.com/api/painting/gallery/43374534856](https://comp3512-a3-vp.onrender.com/api/painting/gallery/43374534856)
* **Paintings by Artist (Valid):** [https://comp3512-a3-vp.onrender.com/api/painting/artist/106](https://comp3512-a3-vp.onrender.com/api/painting/artist/106)
* **Paintings by Artist (Not Found):** [https://comp3512-a3-vp.onrender.com/api/painting/artist/43374534856](https://comp3512-a3-vp.onrender.com/api/painting/artist/43374534856)
* **Paintings by Year Range (Valid):** [https://comp3512-a3-vp.onrender.com/api/painting/year/1850/1900](https://comp3512-a3-vp.onrender.com/api/painting/year/1850/1900)
* **Paintings by Year Range (Inverted):** [https://comp3512-a3-vp.onrender.com/api/painting/year/1900/1850](https://comp3512-a3-vp.onrender.com/api/painting/year/1900/1850)
* **Paintings by Year Range (Out of Range):** [https://comp3512-a3-vp.onrender.com/api/painting/year/2200/2400](https://comp3512-a3-vp.onrender.com/api/painting/year/2200/2400)
* **Paintings by Title (Valid):** [https://comp3512-a3-vp.onrender.com/api/painting/title/self](https://comp3512-a3-vp.onrender.com/api/painting/title/self)
* **Paintings by Title (Not Found):** [https://comp3512-a3-vp.onrender.com/api/painting/title/dfjkghdfkgh](https://comp3512-a3-vp.onrender.com/api/painting/title/dfjkghdfkgh)
* **All Artists:** [https://comp3512-a3-vp.onrender.com/api/artists](https://comp3512-a3-vp.onrender.com/api/artists)
* **Artists by Country (Valid):** [https://comp3512-a3-vp.onrender.com/api/artists/Netherlands](https://comp3512-a3-vp.onrender.com/api/artists/Netherlands)
* **Artists by Country (Not Found):** [https://comp3512-a3-vp.onrender.com/api/artists/sdfjjsdf](https://comp3512-a3-vp.onrender.com/api/artists/sdfjjsdf)
* **Artists by Country & Year (Valid):** [https://comp3512-a3-vp.onrender.com/api/artists/year/France/1800/1900](https://comp3512-a3-vp.onrender.com/api/artists/year/France/1800/1900)
* **Artists by Country & Year (Invalid Country):** [https://comp3512-a3-vp.onrender.com/api/artists/year/dsfdskj/1800/1900](https://comp3512-a3-vp.onrender.com/api/artists/year/dsfdskj/1800/1900)
* **Artists by Country & Year (Inverted Years):** [https://comp3512-a3-vp.onrender.com/api/artists/year/France/1900/1700](https://comp3512-a3-vp.onrender.com/api/artists/year/France/1900/1700)
* **All Galleries:** [https://comp3512-a3-vp.onrender.com/api/galleries](https://comp3512-a3-vp.onrender.com/api/galleries)
* **Galleries by Country (Valid):** [https://comp3512-a3-vp.onrender.com/api/galleries/france](https://comp3512-a3-vp.onrender.com/api/galleries/france)
* **Galleries by Country (Not Found):** [https://comp3512-a3-vp.onrender.com/api/galleries/kcvhvxchbkcj](https://comp3512-a3-vp.onrender.com/api/galleries/kcvhvxchbkcj)
