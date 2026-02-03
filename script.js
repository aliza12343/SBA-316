// CACHE ELEMENTS
const form = document.getElementById('item-form');
const container = document.getElementById('clothing-container');
const themeBtn = document.getElementById('theme-toggle');
const resDisplay = document.getElementById('screen-res');

// BOM DATA
resDisplay.innerText = `${window.innerWidth} x ${window.innerHeight}`;

// EVENT LISTENERS
form.addEventListener('submit', createBlogPost);
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    // BOM Interaction
    if (document.body.classList.contains('dark-theme')) {
        window.alert("CAUTION: ACCESSING_DARK_MODE_ARCHIVE");
    }
});

function createBlogPost(e) {
    e.preventDefault();

    const name = document.getElementById('item-name').value;
    const imgUrl = document.getElementById('item-image').value;
    const year = document.getElementById('item-year').value;
    const category = document.getElementById('item-category').value;

    // JS DOM VALIDATION
    if (name.length < 2) {
        alert("LOG ERROR: Title must be provided.");
        return;
    }

    const template = document.getElementById('card-template');
    const clone = template.content.cloneNode(true);

    // Populate Template
    const card = clone.querySelector('.card');
    card.querySelector('h3').textContent = `LOG_ID: ${name}`;
    card.querySelector('.year-tag').textContent = `[ ${year} ]`;
    card.querySelector('.category-tag').textContent = `[ ${category} ]`;
    card.querySelector('img').src = imgUrl;

    // Delete Event
    card.querySelector('.delete-btn').addEventListener('click', function() {
        this.closest('.card').remove();
        updatePostCount();
    });

    // Navigation and Append
    container.prepend(clone);
    updatePostCount();
    form.reset();
}

function updatePostCount() {
    // Iterate over elements for count
    const posts = document.querySelectorAll('.card');
    document.getElementById('item-count').textContent = posts.length;
}
// CACHE THE NEW EDITORIAL ELEMENTS
const readMoreBtn = document.getElementById('read-more-btn');
const moreText = document.getElementById('more-text');

// EVENT LISTENER FOR READ MORE
readMoreBtn.addEventListener('click', () => {
    // Check current display state
    if (moreText.style.display === "none") {
        // MODIFY STYLE (Requirement)
        moreText.style.display = "inline";

        // MODIFY TEXT CONTENT (Requirement)
        readMoreBtn.innerText = "<< SHOW_LESS";

        // LOG INTERACTION (BOM/Console)
        console.log("EDITORIAL_EXPANDED");
    } else {
        moreText.style.display = "none";
        readMoreBtn.innerText = ">> READ_MORE";
    }
});