/* Empty result check so that the routers don't duplicate if else logic.
Instead of having repetition in each route, routers pass filter results here. */
const jsonMessage = (msg) => {
    return { message: msg };
};

function sendListOrNotFound(resp, matches, notFoundMessage) {
    if (matches && matches.length > 0) {
        resp.json(matches);
    } else {
        resp.json(jsonMessage(notFoundMessage));
    }
}

function sendItemOrNotFound(resp, match, notFoundMessage) {
    if (match) {
        resp.json(match);
    } else {
        resp.json(jsonMessage(notFoundMessage));
    }
}

module.exports = {
    sendListOrNotFound,
    sendItemOrNotFound
};