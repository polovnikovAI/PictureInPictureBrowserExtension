function exitPipFunction() {
    if (document.pictureInPictureElement) {
        document
            .exitPictureInPicture()
            .then(() => {
                console.log('Successfully exited Picture-in-Picture mode via Alt+P.')
            })
            .catch((error) => {
                console.error('Error exiting Picture-in-Picture mode:', error)
            })
    } else {
        console.log('Hotkey pressed, but no element is currently in PiP mode.')
    }
}

chrome.commands.onCommand.addListener((command) => {
    if (command === 'exit-pip') {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const tab = tabs[0]

            chrome.scripting.executeScript(
                {
                    target: { tabId: tab.id },
                    func: exitPipFunction,
                },
                (results) => {
                    if (chrome.runtime.lastError) {
                        console.error('Scripting error:', chrome.runtime.lastError.message)
                    }
                },
            )
        })
    }
})
