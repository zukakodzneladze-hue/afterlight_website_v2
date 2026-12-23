AFTERLIGHT — TWO-PAGE CINEMATIC WEBSITE
========================================

FILES
-----
index.html       Opening page: a cinematic sequence of videos with crossfades.
explore.html     Second page: a separate visual gallery with category filters.
style.css        Shared visual styling.
home.js          Opening video sequence and sound toggle.
explore.js       Gallery filters.
assets/videos/   Put your opening video clips here.
assets/images/   Optional local still images.

RUN IT
------
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Open index.html with Live Server.
4. Click "ENTER THE LANDSCAPE" to go to the second page.

ADD YOUR VIDEO CLIPS
--------------------
Put up to four MP4 clips in assets/videos and use these exact names:
  01-mountains.mp4
  02-lake.mp4
  03-forest.mp4
  04-summit.mp4

The opening page plays them one after another, crossfading between clips.
You can use fewer clips: edit the "clips" array near the top of home.js
and remove the filenames you are not using.

For best results, use landscape 16:9 MP4 clips, ideally 1080p, with no audio
or with audio you have rights to use. Browsers require muted video for reliable
autoplay. The sound button allows visitors to turn sound on.

SECOND PAGE
-----------
The Explore page currently uses online Unsplash landscape photos as visual
placeholders. Replace the image URLs in style.css with your own image paths
when you have your own photographs. The category filters already work.

NOTE
----
The opening sequence is designed for local clips. Until you add your own MP4
files, the atmospheric background photograph remains visible.
The gallery images and Google Fonts require an internet connection.
