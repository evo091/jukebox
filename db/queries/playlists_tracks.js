import db from "#db/client";

export async function createPlaylistsTracks(playlistId, trackId) {
    const sql = `
    INSERT INTO playlists_tracks (playlist_id, track_id)
    VALUES ($1, $2)
    RETURNING *
    `;
    const { rows: [playlists_tracks] } = await db.query(sql, [playlistId, trackId]);
    return playlists_tracks;
}

export async function getTracksByPlaylistId(id) {
    const sql = `
    SELECT *
    FROM playlists_tracks
        JOIN playlists on playlist.name = playlists.name
        JOIN tracks on track.name = tracks.name
    WHERE playlist_id = $1
    `;
    const { rows: playlists_tracks } = await db.query(sql, [id]);
    return playlists_tracks;
}