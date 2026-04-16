import express from 'express';
const trackRouter = express.Router();
import {
    getTracks,
    getTrackById,
} from '#db/queries/tracks';

trackRouter.get('/', (req, res) => {
    const tracks = getTracks();
    res.send(tracks);
});

trackRouter.param('id', (req, res, next, id) => {
    const track = getTrackById(id);
    if (!track) {
        return res.status(404).send('Track not found by that ID.');
    }

    req.track = track;
    next();
});

trackRouter.get('/:id', (req, res) => {
    res.send(req.track);
});

export default trackRouter;