/* Storyboard Reel: images and reference video.

   HOW TO UPDATE THE REEL (no other file needs to change):
   1. Put the reel images in images/Storyboard/reel/ (any web format: .webp, .jpg, .png).
   2. List them below in the order they should appear. Each entry is:
        { src: "images/Storyboard/reel/my-frame.webp", caption: "Short description" }
      - src      (required) path to the full-size image.
      - caption  (required) short text; it is also the image's alt text for screen readers.
      - thumb    (optional) path to a smaller image for the thumbnail column.
                 If left out, the full image is used.
   3. Delete the placeholder entries (frame-01 ... frame-12) when the real images are in.
   4. For the reference video (the "REF" box on the left), copy the file to videos/
      (e.g. videos/reel-reference.mp4) and set video.src below. Add a poster image in
      images/posters/ and set video.poster. Leave video.src empty to show "coming soon".

   The counter ("3 / 12") and the thumbnails are generated from this list. */
window.MAGU_REEL = {
  frames: [
    { src: "images/Storyboard/reel/frame-01.webp", thumb: "images/Storyboard/reel/thumb-01.webp", caption: "Frame 1 (placeholder)" },
    { src: "images/Storyboard/reel/frame-02.webp", thumb: "images/Storyboard/reel/thumb-02.webp", caption: "Frame 2 (placeholder)" },
    { src: "images/Storyboard/reel/frame-03.webp", thumb: "images/Storyboard/reel/thumb-03.webp", caption: "Frame 3 (placeholder)" },
    { src: "images/Storyboard/reel/frame-04.webp", thumb: "images/Storyboard/reel/thumb-04.webp", caption: "Frame 4 (placeholder)" },
    { src: "images/Storyboard/reel/frame-05.webp", thumb: "images/Storyboard/reel/thumb-05.webp", caption: "Frame 5 (placeholder)" },
    { src: "images/Storyboard/reel/frame-06.webp", thumb: "images/Storyboard/reel/thumb-06.webp", caption: "Frame 6 (placeholder)" },
    { src: "images/Storyboard/reel/frame-07.webp", thumb: "images/Storyboard/reel/thumb-07.webp", caption: "Frame 7 (placeholder)" },
    { src: "images/Storyboard/reel/frame-08.webp", thumb: "images/Storyboard/reel/thumb-08.webp", caption: "Frame 8 (placeholder)" },
    { src: "images/Storyboard/reel/frame-09.webp", thumb: "images/Storyboard/reel/thumb-09.webp", caption: "Frame 9 (placeholder)" },
    { src: "images/Storyboard/reel/frame-10.webp", thumb: "images/Storyboard/reel/thumb-10.webp", caption: "Frame 10 (placeholder)" },
    { src: "images/Storyboard/reel/frame-11.webp", thumb: "images/Storyboard/reel/thumb-11.webp", caption: "Frame 11 (placeholder)" },
    { src: "images/Storyboard/reel/frame-12.webp", thumb: "images/Storyboard/reel/thumb-12.webp", caption: "Frame 12 (placeholder)" },
  ],
  video: {
    src: "",                                  /* e.g. "videos/reel-reference.mp4" */
    poster: "images/posters/reel-reference.jpg"
  }
};
