// index.js (main branch)

// Some already existing usernames
let usernames = ["ram", "shyam", "rita"];

function signup(userName) {
    if (usernames.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        usernames.push(userName);
        return "Signup Successfull, Please Login";
    }
}

// Testing
console.log(signup("ram"));   // User Already Registered, Please Login
console.log(signup("sita"));  // Signup Successfull, Please Login