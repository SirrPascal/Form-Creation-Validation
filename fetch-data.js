// Step 1: Initialize the async function
async function fetchUserData() {
    // Step 2: Define the API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // Step 3: Select the container where user data will appear
    const dataContainer = document.getElementById('api-data');

    try {
        // Step 4: Fetch the data asynchronously
        const response = await fetch(apiUrl);

        // Convert response to JSON
        const users = await response.json();

        // Step 5: Clear the loading message
        dataContainer.innerHTML = '';

        // Step 6: Create a <ul> list
        const userList = document.createElement('ul');

        // Step 7: Loop through users and append each name
        users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.textContent = user.name;
            userList.appendChild(listItem);
        });

        // Append the full list to the container
        dataContainer.appendChild(userList);

    } catch (error) {
        // Step 8: Handle any errors
        dataContainer.innerHTML = '';
        dataContainer.textContent = 'Failed to load user data.';
    }
}

// Step 9: Call the function when the DOM loads
document.addEventListener('DOMContentLoaded', fetchUserData);
