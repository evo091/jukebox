import { createPlaylist } from '#db/queries/playlists';
import { createTrack } from '#db/queries/tracks';
import { createPlaylistsTracks } from '#db/queries/playlists_tracks';

import db from "#db/client";
await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  for (let i = 1; i <= 10; i++) {
    await createPlaylist("Name: " + 1, "Description: " + 1);
  }

  for (let i = 1; i <= 20; i++) {
    const minutes = Math.floor(Math.random() * 3) + 2;
    const seconds = Math.floor(Math.random() * 60);
    await createTrack("Name: " + 1, `Duration: ${minutes}:${seconds}`);
  }

  for (let i = 1; i <= 15; i++) {
    const playlistId = 1 + Math.floor(Math.random() * (10 - 1) + 1);
    const trackId = 1 + Math.floor(Math.random() * (20 - 1) + 1);
    await createPlaylistsTracks(playlistId, trackId);
  }
};