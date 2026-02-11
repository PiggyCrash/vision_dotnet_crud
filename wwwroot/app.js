const API_URL = '/api/employees';

const tbody = document.getElementById('employeeBody');
const modal = document.getElementById('modal');
const form = document.getElementById('employeeForm');
const addBtn = document.getElementById('addBtn');
const cancelBtn = document.getElementById('cancelBtn');
const modalTitle = document.getElementById('modalTitle');

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resetBtn = document.getElementById('resetBtn');

let employees = [];

async function fetchEmployees() {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Loading employees...</td></tr>';
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('API returned ' + response.status);
        employees = await response.json();
        renderEmployees();
    } catch (error) {
        console.error('Error fetching employees:', error);
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-danger">
            <strong>Error:</strong> Could not connect to the API.<br>
            <small>Make sure the backend is running and the database is configured.</small>
        </td></tr>`;
    }
}

async function search() {
    const query = searchInput.value.trim();
    if (!query) {
        fetchEmployees();
        return;
    }

    if (!isNaN(query) && query !== '') {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Fetching Employee ID ' + query + '...</td></tr>';
        try {
            const response = await fetch(`${API_URL}/${query}`);
            if (response.ok) {
                const emp = await response.json();
                employees = [emp];
                renderEmployees();
            } else if (response.status === 404) {
                tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Employee ID ' + query + ' not found.</td></tr>';
            } else {
                throw new Error();
            }
        } catch (error) {
            console.error('Search error:', error);
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Error searching for ID ' + query + '</td></tr>';
        }
    } else {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Please enter a valid numeric Employee ID.</td></tr>';
    }
}

searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    search();
});
resetBtn.addEventListener('click', (e) => {
    e.preventDefault();
    searchInput.value = '';
    fetchEmployees();
});
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        search();
    }
});

function renderEmployees(dataToRender = null) {
    const list = dataToRender || employees;
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No employees found.</td></tr>';
        return;
    }

    tbody.innerHTML = list.map((emp) => `
        <tr>
            <td><a href="#">#${emp.id}</a></td>
            <td><span class="badge badge-success">${emp.cardNumber}</span></td>
            <td><strong>${emp.name}</strong></td>
            <td>${emp.position}</td>
            <td>${emp.email}</td>
            <td class="text-right">
                <div class="btn-group">
                    <button class="btn btn-sm btn-info" onclick="editEmployee(${emp.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${emp.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

addBtn.addEventListener('click', () => {
    form.reset();
    document.getElementById('employeeId').value = '';
    modalTitle.textContent = 'Add New Employee';
    $('#modal').modal('show');
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('employeeId').value;
    const employeeData = {
        name: document.getElementById('name').value,
        position: document.getElementById('position').value,
        email: document.getElementById('email').value
    };

    try {
        let response;
        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employeeData)
            });
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employeeData)
            });
        }

        const result = await response.json();
        $('#modal').modal('hide');
        fetchEmployees();
    } catch (error) {
        console.error('Error saving employee:', error);
    }
});

async function editEmployee(id) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    document.getElementById('employeeId').value = emp.id;
    document.getElementById('name').value = emp.name;
    document.getElementById('position').value = emp.position;
    document.getElementById('email').value = emp.email;

    modalTitle.textContent = 'Edit Employee';
    $('#modal').modal('show');
}

async function deleteEmployee(id) {
    if (!confirm('Are you sure you want to remove this employee?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        const result = await response.json();
        fetchEmployees();
    } catch (error) {
        console.error('Error deleting employee:', error);
    }
}

fetchEmployees();
