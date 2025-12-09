
const MAX_DOWNLOADS = 5;
const TIME_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours

export function checkDownloadLimit(event) {
    const now = Date.now();
    let history = JSON.parse(localStorage.getItem('downloadHistory') || '[]');

    // 1. Filter out old downloads (older than 24 hours)
    history = history.filter(timestamp => (now - timestamp) < TIME_WINDOW_MS);

    // 2. Check if limit reached
    if (history.length >= MAX_DOWNLOADS) {
        event.preventDefault(); // Stop the download

        // Calculate when the next download will be available
        const oldestDownload = Math.min(...history);
        const nextAvailableTime = new Date(oldestDownload + TIME_WINDOW_MS);
        const timeString = nextAvailableTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        alert(`Download Limit Reached!\n\nYou have reached the limit of ${MAX_DOWNLOADS} downloads per 24 hours.\n\nPlease try again after ${timeString}.`);
        return false;
    }

    // 3. Add new download timestamp
    history.push(now);
    localStorage.setItem('downloadHistory', JSON.stringify(history));
    return true;
}
