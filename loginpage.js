
const users = [
    { matric: "CBA/CSC/22/0015", password: "GVU"},
    { matric: "CBA/CSC/22/0015", password: "GVU"}
  ];
  
  function login(event) {
    event.preventDefault();
  
    const matric = document.getElementById("matric").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("error-msg");
  
    const user = users.find(u => u.matric === matric && u.password === password);
  
    
    if (user) {
      window.location.href = "courseregg.html";
    } else {
      errorMsg.textContent = "Invalid Matric Number or Password!";
    }
  }

  