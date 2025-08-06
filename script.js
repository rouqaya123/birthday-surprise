document.getElementById('celebrate-btn').addEventListener('click', function() {
    const isReady = confirm('مستعد تشوف المفاجأة؟ 🎉');

    if (!isReady) {
        alert('طب خلاص لما تبقى جاهز دوس تاني 😂');
        return;
    }

    const song = document.getElementById('birthday-song');
    song.currentTime = 0;
    song.play();

    // خلي البراجراف ينور
    const message = document.querySelector('.message');
    message.classList.add('shine-text');

    // خلي العنوان يكبر وينور
    const title = document.getElementById('birthday-title');
    title.classList.add('pop-title');

    // خلي الجملة الختامية تظهر
    const finalMessage = document.getElementById('final-message');
    finalMessage.classList.add('show-final');

    // فرقعة الورق (Confetti)
    confetti({
        particleCount: 200,
        spread: 90,
        origin: { y: 0.6 }
    });
});