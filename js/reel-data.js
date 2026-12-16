/* Storyboard Reel: the sets of frames shown in the viewer.

   Each set is one story block on the page (for example "Entre Mesas" and
   "The Pet Ordeal"), stacked one under the other in this order. Each set is a
   numbered sequence of images in its own folder.

   HOW TO UPDATE A SET (no other file needs to change):
   1. Put the images in the set's folder, named frame-001.webp, frame-002.webp, ...
      and, optionally, small thumbnails named thumb-001.webp, thumb-002.webp, ...
      (same numbers). Text that belongs on a frame should already be in the image;
      the page does not show a caption under the picture.
   2. Set "count" to the number of frames. Frames are shown in numeric order.
   3. To add another set, copy one entry below and change id, title, folder and count.

   Fields of a set:
     id      short name used in the page address (storyboard-reel.html#entre-mesas) and as the block id
     title   name shown above the story and used in the image descriptions
     folder  folder that holds the images
     count   number of frames
     ext     file extension of the full-size images (default "webp")
     thumbs  true when thumb-NNN files exist (default true)

   The counter ("3 / 153") and the thumbnails are generated from the set. */
window.MAGU_REEL = {
  sets: [
    { id: "the-pet-ordeal", title: "The Pet Ordeal", folder: "images/Storyboard/reel/the-pet-ordeal", count: 167, ext: "webp", thumbs: true },
    { id: "entre-mesas",    title: "Entre Mesas",    folder: "images/Storyboard/reel/entre-mesas",    count: 153, ext: "webp", thumbs: true },
    { id: "aa-meeting",     title: "AA Meeting",     folder: "images/Storyboard/reel/aa-meeting",     count: 94,  ext: "webp", thumbs: true, width: 1280, height: 767, thumbWidth: 320, thumbHeight: 192 }
  ]
};
