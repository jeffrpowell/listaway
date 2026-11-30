require("../navbar")

document.addEventListener('DOMContentLoaded', (event) => {
    
    const shareLinks = document.querySelectorAll('.share-link');
    const collectionShareLinks = document.querySelectorAll('.collection-share-link');
    const copyShareLinkButtons = document.querySelectorAll('.btn-copy-share-link');
    const copyShareLinkEmptyIcons = document.querySelectorAll('.clipboard-empty');
    const copyShareLinkCheckIcons = document.querySelectorAll('.clipboard-check');
    
    shareLinks.forEach(shareLink => {
        shareLink.textContent = window.location.origin + "/" + shareLink.dataset.sharedListPath + "/" + shareLink.dataset.shareCode;
    });
    
    collectionShareLinks.forEach(shareLink => {
        shareLink.textContent = window.location.origin + "/" + shareLink.dataset.sharedCollectionPath + "/" + shareLink.dataset.shareCode;
    });

    copyShareLinkButtons.forEach(copyShareLinkBtn => {
        copyShareLinkBtn.addEventListener('click', async (event) => {
            const sharedPath = copyShareLinkBtn.dataset.sharedListPath ?? copyShareLinkBtn.dataset.sharedCollectionPath;
            var result = writeClipboardText(window.location.origin + "/" + sharedPath + "/" + copyShareLinkBtn.dataset.shareCode);
            if (result) {
                copyShareLinkEmptyIcons.forEach(icon => {
                    if (icon.getAttribute('data-share-code') === copyShareLinkBtn.dataset.shareCode) {
                        icon.classList.add("hidden")
                    }
                });
                copyShareLinkCheckIcons.forEach(icon => {
                    if (icon.getAttribute('data-share-code') === copyShareLinkBtn.dataset.shareCode) {
                        icon.classList.remove("hidden")
                    }
                });
            }
        });
    });

    async function writeClipboardText(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (error) {
            console.error(error.message);
            return false;
        }
    }
});