import express from 'express';
const trackRouter = express.Router();
import {
    getTracks,
    getTrackById,
} from '#db/queries/tracks';

trackRouter.get('/', async (req, res) => {
    const tracks = await getTracks();
    res.send(tracks);
});

trackRouter.get('/:id', async (req, res) => {
    const track = await getTrackById(req.params.id);
    if (!track) {
        return res.status(404).send('Track not found by that ID.');
    }

    res.send(track);
});

export default trackRouter;