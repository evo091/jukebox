import playlistRouter from "#api/playlists";
import trackRouter from "#api/tracks";
import express from "express";
const app = express();
export default app;

app.use(express.json());


app.use('/tracks', trackRouter);
app.use('/playlists', playlistRouter);

app.use((err, req, res, next) => {
    switch (err.code) {
        case "22P02":
            return res.status(400).send(err.messaage);
        case "23505":
        
        case "23503":
            return res.status(400).send(err.detail);
        default:
            next(err);
    }
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).send('Sorry! Something went wrong.');
});