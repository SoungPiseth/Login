// ប្តូរ icon សម្រាប់បង្ហាញ/លាក់ពាក្យសម្ងាត់
function ChangeIcon(){
   var toggle = document.getElementById("toggleeyes");
   var password = document.getElementById("login-pass");
   var passwords = document.getElementById("reg-pass");
   
   var toggleicon = document.getElementById("toggleeye");
   var passwordes = document.getElementById("reg-confirm-pass");
    var toggleconfirm = document.getElementById("toggleconfirm");
   if(password.type == "text"){
    password.type ="password";
    toggle.classList.remove("fa-eye");
    toggle.classList.add ("fa-eye-slash");     
   }
   if(passwords.type == "text"){
        passwords.type ="password";
        toggleicon.classList.remove("fa-eye");
        toggleicon.classList.add ("fa-eye-slash");
     }
    if(passwordes.type == "text"){
        passwordes.type ="password";
        toggleconfirm.classList.remove("fa-eye");
        toggleconfirm.classList.add ("fa-eye-slash");
     } 
   else{
    password.type = "text";
    passwords.type="text";
    passwordes.type="text";
    toggle.classList.remove("fa-eye-slash");
    toggle.classList.add ("fa-eye");
    toggle.style.color= "gray";
    toggleicon.classList.remove("fa-eye-slash");
    toggleicon.classList.add ("fa-eye");
    toggleconfirm.classList.add("fa-eye");
    toggleconfirm.classList.remove("fa-eye-slash");
    }  
   
}

// pop up login form
function changeLogin() {
    var overlay = document.getElementById("Overlay");
    var button = document.getElementById("btn-Log-in");
    overlay.classList.toggle("show");
    if (overlay.classList.contains("show")) {
        button.innerText = "Logout";
        button.style.backgroundColor = "red";
    } else {
        button.innerText = "Login";
        button.style.backgroundColor = "#007bff";
    }
}

// ប្តូររវាង Login និង sign up Form
function toggleForm() {
    var loginForm = document.getElementById('login-form');
    var regForm = document.getElementById('register-form');
    var isRegFormHidden = regForm.style.display === "none" || regForm.style.display === "";
    if (isRegFormHidden) {
        regForm.style.display = "block";
        loginForm.style.display = "none";
    } else {
        regForm.style.display = "none";
        loginForm.style.display = "block";
    }
}

// មុខងារចុះឈ្មោះ (sign up)
function register() {
    var user = document.getElementById('reg-user').value;
    var pass = document.getElementById('reg-pass').value;
    var confirmPass = document.getElementById('reg-confirm-pass').value;

    if (pass !== confirmPass) {
        alert("Passwords do not match.");
        return;
    }

    if (user === "" || pass === "") {
        alert("Email is required.");
    } else {
        // រក្សាទុកព័ត៌មានអ្នកប្រើនៅក្នុង localStorage 
        localStorage.setItem('username', user);
        localStorage.setItem('password', pass);
        localStorage.setItem('reg-confirm-pass', pass);
        alert("Sign up successful! Please log in.");
        toggleForm(); // ប្តូរទៅកាន់ Login Form ក្រោយ Register រួច
    }
}

// មុខងារចូលប្រើប្រាស់ (Login)
function login() {
    var user = document.getElementById('login-user').value;
    var pass = document.getElementById('login-pass').value;

    if (user === "") {
        alert("Email is required.");
        return;
    }
    else if (pass === "") {
        alert("Password is required.")
        return;
    }


    // ទាញយកព័ត៌មានអ្នកប្រើពី localStorage ហើយប្រៀបធៀបវាជាមួយនឹងអ្វីដែលអ្នកប្រើបានបញ្ចូល
    var storedUser = localStorage.getItem('username');
    var storedPass = localStorage.getItem('password');
    // បើព័ត៌មានត្រូវគ្នា បង្ហាញសារ "Login successful!" ហើយបញ្ជូនទៅកាន់គេហទំព័រថ្មី
    if (user === storedUser && pass === storedPass) {
        alert("Login successful!");
        
        // នេះគឺជាកូដសម្រាប់បញ្ជូនទៅកាន់គេហទំព័រថ្មី
        window.location.href = "page.html"; 
    } else {
        alert("Invalid username or password!");
        document.getElementById('login-user').value = "";
        document.getElementById('login-pass').value = "";
    }
    
      
}  