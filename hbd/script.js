// Play/pause Happy Birthday music when called
function playBirthdayMusic() {
	let audio = document.getElementById('birthday-audio');
	if (!audio) {
		audio = document.createElement('audio');
		audio.id = 'birthday-audio';
		audio.src = '../birthday/hbd.mp3';
		audio.type = 'audio/mpeg';
		audio.autoplay = true;
		audio.controls = true;
		audio.style.display = 'block';
		audio.style.margin = '20px auto';
		audio.style.maxWidth = '90%';
		// Insert into music screen if available
		const musicContent = document.querySelector('.music-content');
		if (musicContent) {
			musicContent.insertBefore(audio, musicContent.firstChild);
		} else {
			document.body.appendChild(audio);
		}
	} else {
		audio.currentTime = 0;
		audio.play();
	}
}
