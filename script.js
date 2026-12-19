// 1. Pre-loaded array of objects (existing data before user adds anything)
let books = [
  { id: "1", title: "Clean Code", author: "Robert C. Martin", category: "Programming" },
  { id: "2", title: "The Hobbit", author: "J.R.R. Tolkien", category: "Fiction" },
  { id: "3", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science" }
];

// State variables for Edit and Delete tracking
let editingIndex = null;
let deletingIndex = null;

// DOM Elements
const bookForm = document.getElementById("bookForm");
const bookIdInput = document.getElementById("bookId");
const bookTitleInput = document.getElementById("bookTitle");
const bookAuthorInput = document.getElementById("bookAuthor");
const bookCategoryInput = document.getElementById("bookCategory");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const errorMsg = document.getElementById("errorMsg");
const tableBody = document.getElementById("bookTableBody");

// Modal Elements
const deleteModal = document.getElementById("deleteModal");
const deleteModalText = document.getElementById("deleteModalText");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");

// 2. Render array data into the HTML table
function renderTable() {
  tableBody.innerHTML = "";

  if (books.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; color: #6b7280;">No books available. Add one above!</td>
      </tr>
    `;
    return;
  }

  books.forEach((book, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${book.id}</td>
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.category}</td>
      <td>
        <div class="action-buttons">
          <button type="button" class="btn-icon edit" title="Edit" onclick="editBook(${index})">
            &#9998;
          </button>
          <button type="button" class="btn-icon delete" title="Delete" onclick="openDeleteModal(${index})">
            &#128465;
          </button>
        </div>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

// 3. Handle Form Submit (Add or Update)
bookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  errorMsg.textContent = "";

  const id = bookIdInput.value.trim();
  const title = bookTitleInput.value.trim();
  const author = bookAuthorInput.value.trim();
  const category = bookCategoryInput.value;

  // Validate empty fields
  if (!id || !title || !author || !category) {
    errorMsg.textContent = "Please fill in all fields before submitting.";
    return;
  }

  if (editingIndex === null) {
    // ADD MODE: Check for duplicate ID
    const isDuplicate = books.some((book) => book.id.toLowerCase() === id.toLowerCase());
    if (isDuplicate) {
      errorMsg.textContent = `Book ID "${id}" already exists. Please use a unique ID.`;
      return;
    }

    books.push({ id, title, author, category });
  } else {
    // UPDATE MODE: Update existing object in array
    books[editingIndex] = { id, title, author, category };
    resetForm();
  }

  resetForm();
  renderTable();
});

// 4. Load selected row data into the form for Editing
function editBook(index) {
  const book = books[index];
  editingIndex = index;

  bookIdInput.value = book.id;
  bookIdInput.disabled = true; // Prevent changing primary ID during edit
  bookTitleInput.value = book.title;
  bookAuthorInput.value = book.author;
  bookCategoryInput.value = book.category;

  // Change button from "Add Book" to "Update Book"
  submitBtn.textContent = "Update Book";
  cancelBtn.classList.remove("hidden");
  errorMsg.textContent = "";
}

// Reset form back to Add mode
function resetForm() {
  editingIndex = null;
  bookForm.reset();
  bookIdInput.disabled = false;
  submitBtn.textContent = "Add Book";
  cancelBtn.classList.add("hidden");
  errorMsg.textContent = "";
}

cancelBtn.addEventListener("click", resetForm);

// 5. Delete Confirmation Flow
function openDeleteModal(index) {
  deletingIndex = index;
  const book = books[index];
  deleteModalText.textContent = `Are you sure you want to delete "${book.title}" (ID: ${book.id})?`;
  deleteModal.classList.remove("hidden");
}

function closeDeleteModal() {
  deletingIndex = null;
  deleteModal.classList.add("hidden");
}

confirmDeleteBtn.addEventListener("click", function () {
  if (deletingIndex !== null) {
    // If deleting the row currently being edited, reset the form
    if (editingIndex === deletingIndex) {
      resetForm();
    }
    books.splice(deletingIndex, 1);
    renderTable();
  }
  closeDeleteModal();
});

cancelDeleteBtn.addEventListener("click", closeDeleteModal);

// Initial load when page opens
renderTable();