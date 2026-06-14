document.getElementById("formcontainer").addEventListener("Submit",(e)=>{
    e.preventDefault();
    let name=document.getElementById("name").value;
    let password=document.getElementById("password").value;
    let email=document.getElementById("email").value;
    let mobile=document.getElementById("mobile").value;
    let formdata={
        name:name,
        email:email,
        mobile:mobile,
        password:password,
    };
    localStorage.setItem("userdata",JSON.stringify(formdata));
    window.location.href="./login.html";
})