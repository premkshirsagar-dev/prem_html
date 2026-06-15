function login() {

    let username = prompt("Enter username");

    if(username){

        localStorage.setItem("user", username);

        showUser();
    }
}

function logout(){

    localStorage.removeItem("user");

    showUser();
}

function showUser(){

    let user = localStorage.getItem("user");

    let authButtons = document.getElementById("authButtons");

    if(user){

        authButtons.innerHTML = `
            <span>Welcome ${user}</span>
            <button onclick="logout()">Logout</button>
        `;
    }
    else{

        authButtons.innerHTML = `
            <button onclick="login()">Login</button>
        `;
    }
}

showUser();