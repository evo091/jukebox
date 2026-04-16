import express from 'express';
const playlistRouter = express.Router();
import { 
    createPlaylist,
    getPlaylists,
    getPlaylistById,
} from '#db/queries/playlists';
import { getTracks, getTracksByPlaylistId } from '#db/queries/tracks';
import { createPlaylistsTracks } from '#db/queries/playlists_tracks';

playlistRouter.get('/', async (req, res) => {
    const playlists = await getPlaylists();
    res.send(playlists);
});

playlistRouter.post('/', async (req, res) => {
    if (!req.body) {
        return res.status(400).send('Request must have a body.');
    }

    const { name, description } = req.body;
    if (!name || !description) {
        return res.status(400).send('Missing required field(s) for request.');
    }

    const playlist = await createPlaylist(name, description);
    res.status(201).send(playlist);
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

playlistRouter.get('/:id/tracks', async (req, res) => {
    const tracks = await getTracksByPlaylistId(req.playlist.id);
    res.send(tracks);
});

playlistRouter.post('/:id/tracks', async (req, res) => {
    if (!req.body) {
        return res.status(400).send('Request must have a body.');
    }

    const { trackId } = req.body;

    if (!trackId) {
        return res.status(400).send('Missing required field for request.');
    }

    const newPlaylistTrack = await createPlaylistsTracks(
        req.playlist.id, trackId
    );

    res.status(201).send(newPlaylistTrack);
});

export default playlistRouter;