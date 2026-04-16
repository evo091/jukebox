import playlistRouter from "#api/playlists";
import trackRouter from "#api/tracks";
import express from "express";
const app = express();
export default app;

app.use('/tracks', trackRouter);
app.use('/playlists', playlistRouter);

app.use((error, request, response, next) => {
    response.status(500).send('Sorry! Something went wrong.');
});