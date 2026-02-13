export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
        timeZone: 'IST',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}