let allUsers = [];
let currentPage = 1;
const usersPerPage = 3;

async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        allUsers = await response.json();
        displayUsers();
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);

        const errorMessage = document.getElementById('error-message');
        errorMessage.textContent = 'Não foi possível carregar os usuários.';
    }
}

function displayUsers() {
    const userList = document.getElementById('user-list');
    const errorMessage = document.getElementById('error-message');

    errorMessage.textContent = '';
    userList.innerHTML = '';

    const start = (currentPage - 1) * usersPerPage;
    const end = start + usersPerPage;
    const usersToShow = allUsers.slice(start, end);

    usersToShow.forEach(user => {
        const listItem = document.createElement('li');
        listItem.textContent = user.name;
        listItem.onclick = () => showUserDetails(user);
        userList.appendChild(listItem);
    });

    updateButtons();
}

function showUserDetails(user) {
    const userDetails = document.getElementById('user-details');
    userDetails.innerHTML = `
        <h2>${user.name}</h2>
        <p>Email: ${user.email}</p>
        <p>Phone: ${user.phone}</p>
        <p>Website: <a href="http://${user.website}" target="_blank">${user.website}</a></p>
        <p>Address: ${user.address.street}, ${user.address.city}</p>
    `;
}

function updateButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === Math.ceil(allUsers.length / usersPerPage);
}

document.getElementById('prev-btn').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        displayUsers();
    }
});

document.getElementById('next-btn').addEventListener('click', () => {
    if (currentPage < Math.ceil(allUsers.length / usersPerPage)) {
        currentPage++;
        displayUsers();
    }
});

fetchUsers();