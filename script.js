const form = document.getElementById('shorten-form');
const resultArea = document.getElementById('result-area');
const shortUrlText = document.getElementById('short-url-text');
const longUrlInput = document.getElementById('long-url');
const copyBtn = document.querySelector('.btn-copy');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const originalUrl = longUrlInput.value;

    shortUrlText.textContent = "Shortening...";
    resultArea.style.display = 'flex';

    fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(originalUrl)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.text();
        })
        .then(shortLink => {
            shortUrlText.textContent = shortLink;
        })
        .catch(error => {
            console.error('Error:', error);
            shortUrlText.textContent = "Error! Could not shorten link.";
        });
});

function copyToClipboard() {
    const textToCopy = shortUrlText.textContent;
    
    if (!textToCopy.startsWith("http")) return;

    navigator.clipboard.writeText(textToCopy).then(() => {
        copyBtn.textContent = 'Copied!';
        copyBtn.style.backgroundColor = '#e5e7eb';
        
        setTimeout(() => {
            copyBtn.textContent = 'Copy';
            copyBtn.style.backgroundColor = ''; 
        }, 2000);
    });
}