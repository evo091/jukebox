import express from 'express';
const playlistRouter = express.Router();
import { 
    createPlaylist,
    getPlaylists,
    getPlaylistById,
} from '#db/queries/playlists';
import { getTracks } from '#db/queries/tracks';
import { createPlaylistsTracks, getTracksByPlaylistId } from '#db/queries/playlists_tracks';

playlistRouter.get('/', async (req, res) => {
    const playlists = await getPlaylists();
    res.send(playlists);
});

playlistRouter.param('id', async (req, res, next, id) => {
    const playlist = await getPlaylistById(id);
    if (!playlist) {
        return res.status(404).send('No playlist found by that ID.');
    }

    req.playlist = playlist;
    next();
});

playlistRouter.get('/:id', (req, res) => {
    res.send(req.playlist);
});

playlistRouter.get('id', async (req, res, next, id) => {
    const playlist = getTracksByPlaylistId(id);
    if (!playlist) {
        return res.status(404).send('No playlist found by that ID.');
    }

    req.tracks = playlist;
    next();
});

playlistRouter.get('/:id/tracks', (req, res) => {
    res.send(req.tracks);
});

playlistRouter.post('/id:tracks', async (req, res) => {
    if (!req.body) {
        return res.status(400).send('Request must have a body.');
    }

    const { trackId, name, durationMs } = req.body;

    if (!trackId || !name || !durationMs) {
        return res.status(400).send('Missing required field(s) for request.');
    }

    const newPlaylistTrack = await createPlaylistsTracks(
        trackId, name, durationMs
    );

    res.status(201).send(newPlaylistTrack);
});

export default playlistRouter;