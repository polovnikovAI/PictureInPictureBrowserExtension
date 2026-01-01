(function() {
    let videoSelector;
    const url = window.location.href;

    if (url.includes('twitch.tv')) {
        videoSelector = 'video'; 
    } else if (url.includes('youtube.com')) {
        videoSelector = '.html5-main-video'; 
    } else {
        console.warn('Текущая страница не является Twitch или YouTube.');
        alert('Ошибка: Это расширение работает только на twitch и youtube');
        return;
    }
    
    const videoElement = document.querySelector(videoSelector);

    if (videoElement && videoElement.readyState >= 3) {
        if ('pictureInPictureEnabled' in document) {
            
            if (!document.pictureInPictureElement) {
                videoElement.disablePictureInPicture = false;
                
                videoElement.requestPictureInPicture()
                    .then(() => {
                        console.log('Player successfully entered Picture-in-Picture mode.');
                    })
                    .catch(error => {
                        console.error('Could not enter Picture-in-Picture:', error);
                        alert('Не удалось запустить PiP. Убедитесь, что видео воспроизводится.');
                    });
            } else {
                console.log('Player is already in PiP mode. Exiting.');
                document.exitPictureInPicture();
            }
        } else {
            console.error('Picture-in-Picture is not supported by this browser.');
            alert('Ваш браузер не поддерживает режим "Картинка в картинке".');
        }
    } else {
        console.error('Video element not found or not ready on the page.');
        alert('Видео-плеер не найден или не готов. Убедитесь, что стрим/видео запущены.');
    }
})();