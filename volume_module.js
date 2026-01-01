export function setVolume(volume) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length > 0) {
            chrome.scripting.executeScript({
                target: { tabId: tabs[0].id },
                func: (vol) => {
                    const video =
                        document.querySelector('video') ||
                        document.querySelector('.html5-main-video')
                    if (video) {
                        video.volume = vol
                        console.log('Volume set to:', vol)
                    }
                },
                args: [volume / 100],
            })
        }
    })
}

export function initVolumeControl(volumeSlider) {
    chrome.storage.local.get(['pipVolume'], (result) => {
        const savedVolume = result.pipVolume !== undefined ? result.pipVolume : 100
        volumeSlider.value = savedVolume
        setVolume(savedVolume)
    })

    volumeSlider.addEventListener('input', () => {
        const newVolume = volumeSlider.value
        chrome.storage.local.set({ pipVolume: newVolume })
        setVolume(newVolume)
    })
}
