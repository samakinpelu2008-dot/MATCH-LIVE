MATCHLIVE — FIREBASE LIVE BUILD

Connected features
- Admin match creation/editing/deletion
- Live / Half Time / Upcoming / Full Time status
- Live score + match minute
- Live statistics: possession, shots, shots on target, corners, fouls, yellow/red cards
- Match events and goalscorers
- YouTube livestream ID OR full YouTube URL
- Homepage live/upcoming sections from Firebase
- See More -> match.html?type=live/upcoming
- Live match watch page
- Upcoming match details + kickoff countdown
- Fan chat stored in Firebase
- Emoji/sticker-style quick reactions
- Short voice notes using browser MediaRecorder (limited to 8 seconds / small payload)
- Likes
- Winner/draw predictions
- Live online presence count
- Admin announcements
- Admin-triggered viewer ad overlay command
- Admin chat enable/disable
- Country / region field

Firebase Realtime Database URL
https://live-football-studio-default-rtdb.firebaseio.com

Prototype database rules are included in firebase-rules-prototype.json.

IMPORTANT SECURITY NOTE
These prototype rules allow public read/write so the site can work without admin authentication before the match. Do not keep public write access after the event. Add Firebase Authentication and restricted database rules before public production use.

YouTube
The admin can paste either a normal YouTube video ID or a full YouTube URL. The watch page extracts the ID and embeds the stream when the match is Live/Half Time.

Rewarded ad
The admin command currently displays a synchronized MatchLive ad overlay to viewers. A real AdSense/Google Ad Manager rewarded-ad SDK can replace the overlay after the publisher/ad-unit setup is available.
