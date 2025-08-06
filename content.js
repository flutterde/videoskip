const videos = document.querySelectorAll("video");


// - 00:00:01 - 00:00:10 *
// - 00:03:14 - 00:03:18 *
// - 00:24:59 - 00:25:05 *
// - 00:49:59 - 00:50:05 *
// - 1:09:29 -  1:09:35 *
// - 1:09:43 -  1:09:56 -*
// - 1:10:12 -  1:10:21 -*
// - 1:10:33 -  1:10:38 -*------------
// - 1:10:42 -  1:10:44 -*
// - 1:11:43 -  1:11:49
// - 1:14:59 -  1:15:05 *
// - 1:22:54 -  1:28:31




// These are the time ranges to skip
const myData = [
    { start: 1, end: 10 }, 
    { start: 194, end: 198 },
    { start: 1498, end: 1506 },
    { start: 2998, end: 3006 },
    { start: 4169, end: 4175 },
    { start: 4183, end: 4196 }, 
    { start: 4212, end: 4221 },
    { start: 4233, end: 4239 },
    { start: 4242, end: 4246 },
    { start: 4303, end: 4309 },
    { start: 4498, end: 4506 },
    { start: 4974, end: 5089 }
];

if (videos.length > 0) {
  const video = videos[0]; // You're only using one video

  // Wait for metadata to load
  video.addEventListener("loadedmetadata", () => {
    console.log("Video metadata loaded.");
    console.log("Duration:", video.duration, "seconds");
  });

  video.addEventListener("timeupdate", () => {
    const currentTime = video.currentTime;

    // Check if current time is in any skip range
    for (const range of myData) {
      if (currentTime >= range.start && currentTime < range.end) {
        console.log(`⏭️ Skipping from ${currentTime.toFixed(2)}s to ${range.end}s`);
        video.currentTime = range.end;
        break;
      }
    }
  });

  // Optional: Logging
  video.addEventListener("play", () => console.log("▶️ Video is playing."));
  video.addEventListener("pause", () => console.log("⏸️ Video is paused."));
  video.addEventListener("ended", () => console.log("🏁 Video ended."));
} else {
  console.log("No <video> tags found on this page.");
}
