import { initVolumeControl } from './volume_module.js'

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('activateButton')
    const workDisplay = document.getElementById('work-display')
    const volumeSlider = document.getElementById('volumeSlider')

    initVolumeControl(volumeSlider)

    button.addEventListener('click', () => {
        const workText = document.createElement('div')
        workText.className = 'work-text'
        workText.textContent = 'WORK!'
        workDisplay.innerHTML = ''
        workDisplay.appendChild(workText)

        setTimeout(() => {
            workText.classList.add('visible')
        }, 10)

        setTimeout(() => {
            workText.classList.remove('visible')
            setTimeout(() => {
                if (workDisplay.contains(workText)) {
                    workDisplay.removeChild(workText)
                }
            }, 500)
        }, 2000)

        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs.length > 0) {
                chrome.scripting.executeScript(
                    {
                        target: { tabId: tabs[0].id },
                        files: ['content.js'],
                    },
                    () => {
                        if (chrome.runtime.lastError) {
                            console.error(
                                'Error executing script:',
                                chrome.runtime.lastError.message,
                            )
                            alert(
                                'Ошибка: Убедитесь, что вы находитесь на странице Twitch или Youtube.',
                            )
                        }
                    },
                )
            }
        })
    })
})
