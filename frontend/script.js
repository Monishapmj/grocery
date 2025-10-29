const API_URL = 'http://localhost:5000/api/shopping';
const form = document.getElementById('shoppingForm');
const list = document.getElementById('shoppingList');

window.onload = loadItems;

// CREATE
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const item = {
    itemName: form.itemName.value,
    quantity: form.quantity.value,
    category: form.category.value,
    status: 'Pending'
  };

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });

  form.reset();
  loadItems();
});

// READ
async function loadItems() {
  const res = await fetch(API_URL);
  const data = await res.json();
  list.innerHTML = '';

  data.forEach(item => {
    const row = document.createElement('tr');
    if (item.status === 'Bought') row.classList.add('bought');

    row.innerHTML = `
      <td>${item.itemName}</td>
      <td>
        <span class="quantity-text">${item.quantity}</span>
        <input type="number" class="edit-quantity" style="display:none;" value="${item.quantity}">
      </td>
      <td>${item.category}</td>
      <td>
        <select class="status-select">
          <option value="Pending" ${item.status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option value="Bought" ${item.status === 'Bought' ? 'selected' : ''}>Bought</option>
        </select>
      </td>
      <td>
        <button class="action-btn edit-btn" onclick="editItem('${item._id}', this)">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
      </td>
    `;

    // Update status on dropdown change
    row.querySelector('.status-select').addEventListener('change', (e) => {
      updateItem(item._id, { status: e.target.value });
    });

    list.appendChild(row);
  });
}

// UPDATE - quantity & status
async function updateItem(id, updatedFields) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedFields)
  });
  loadItems();
}

// EDIT button (toggle between text and input)
function editItem(id, btn) {
  const row = btn.closest('tr');
  const quantityText = row.querySelector('.quantity-text');
  const quantityInput = row.querySelector('.edit-quantity');

  if (btn.textContent === 'Edit') {
    quantityText.style.display = 'none';
    quantityInput.style.display = 'inline-block';
    btn.textContent = 'Save';
  } else {
    const newQuantity = quantityInput.value;
    updateItem(id, { quantity: newQuantity });
    btn.textContent = 'Edit';
  }
}

// DELETE
async function deleteItem(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadItems();
}
