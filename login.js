document.getElementById("formcontainer").addEventListener("submit",(e)=>{
    e.preventDefault();
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let userdata=JSON.parse(localStorage.getItem("userdata"));
    if (userdata.email===email && userdata.password===password) {
        window.location.href="../home/home.html";
    }else{
        alert("Invalid credentials..");
        window.location.href="./login.html";
    }
})