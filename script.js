let page = 0;
let query = "bestseller";

// Function to fetch books from Google Books API
async function loadBooks() {
  try {
    const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&startIndex=${page}&maxResults=20`);
    const data = await res.json();
    if(data.items) renderBooks(data.items);
    page += 20;
  } catch (err) {
    console.error("Error fetching books:", err);
  }
}

// Function to render books into the grid
function renderBooks(items) {
  const grid = document.getElementById("grid");
  items.forEach(book => {
    const info = book.volumeInfo;
    const div = document.createElement("div");
    div.className = "book";
    div.innerHTML = `<img src="${info.imageLinks?.thumbnail || ''}">`;
    div.onclick = () => openModal(info);
    grid.appendChild(div);
  });
}

// Function to open modal with book info
function openModal(info) {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");
  content.innerHTML = `
    <h2>${info.title}</h2>
    <p>${info.authors?.join(", ") || "Unknown author"}</p>
    <p>${info.description || "No description available."}</p>
  `;
  modal.classList.remove("hidden");
  modal.onclick = () => modal.classList.add("hidden");
}

// Search bar event
const searchInput = document.getElementById("search");
if (searchInput) {
  searchInput.addEventListener("keypress", e => {
    if (e.key === "Enter") {
      query = e.target.value;
      page = 0;
      document.getElementById("grid").innerHTML = "";
      loadBooks();
    }
  });
}

// Infinite scroll
window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
    loadBooks();
  }
});

// Initial load
loadBooks();