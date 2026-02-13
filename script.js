function openEnvelope() {
    const envelope = document.querySelector(".envelope");
    const music = document.getElementById("music");

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        music.play();
    } else {
        music.pause();
        music.currentTime = 0;
    }
}