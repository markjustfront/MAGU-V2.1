/* Storyboard Reel: the list of frames shown in the viewer.

   HOW TO UPDATE THE REEL (no other file needs to change):
   1. Put the reel images in images/Storyboard/reel/ (any web format: .webp, .jpg, .png).
      Text that belongs on a frame should already be in the image itself;
      the page does not show a caption under the picture.
   2. List them below in the order they should appear. Each entry is:
        { src: "images/Storyboard/reel/my-frame.webp", alt: "Short description" }
      - src    (required) path to the full-size image.
      - alt    (optional) alt text for screen readers. If left out, the page
               uses "Storyboard frame N".
      - thumb  (optional) path to a smaller image for the thumbnail column.
               If left out, the full image is used.
   3. Delete the placeholder entries (frame-01 ... frame-12) when the real images are in.

   The counter ("3 / 12") and the thumbnails are generated from this list. */
window.MAGU_REEL = {
  frames: [
    { src: "images/Storyboard/reel/frame-01.webp", thumb: "images/Storyboard/reel/thumb-01.webp", alt: "Storyboard frame 1" },
    { src: "images/Storyboard/reel/frame-02.webp", thumb: "images/Storyboard/reel/thumb-02.webp", alt: "Storyboard frame 2" },
    { src: "images/Storyboard/reel/frame-03.webp", thumb: "images/Storyboard/reel/thumb-03.webp", alt: "Storyboard frame 3" },
    { src: "images/Storyboard/reel/frame-04.webp", thumb: "images/Storyboard/reel/thumb-04.webp", alt: "Storyboard frame 4" },
    { src: "images/Storyboard/reel/frame-05.webp", thumb: "images/Storyboard/reel/thumb-05.webp", alt: "Storyboard frame 5" },
    { src: "images/Storyboard/reel/frame-06.webp", thumb: "images/Storyboard/reel/thumb-06.webp", alt: "Storyboard frame 6" },
    { src: "images/Storyboard/reel/frame-07.webp", thumb: "images/Storyboard/reel/thumb-07.webp", alt: "Storyboard frame 7" },
    { src: "images/Storyboard/reel/frame-08.webp", thumb: "images/Storyboard/reel/thumb-08.webp", alt: "Storyboard frame 8" },
    { src: "images/Storyboard/reel/frame-09.webp", thumb: "images/Storyboard/reel/thumb-09.webp", alt: "Storyboard frame 9" },
    { src: "images/Storyboard/reel/frame-10.webp", thumb: "images/Storyboard/reel/thumb-10.webp", alt: "Storyboard frame 10" },
    { src: "images/Storyboard/reel/frame-11.webp", thumb: "images/Storyboard/reel/thumb-11.webp", alt: "Storyboard frame 11" },
    { src: "images/Storyboard/reel/frame-12.webp", thumb: "images/Storyboard/reel/thumb-12.webp", alt: "Storyboard frame 12" },
  ]
};
