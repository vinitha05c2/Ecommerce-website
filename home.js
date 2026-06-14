let product=[];

function fetchdata(){
    fetch("../products.json")
    .then((res)=>{
        return res.json();
    })
    .then((v)=>{
        console.log(v.products);
        product=v.products;
        localStorage.setItem("allproducts",JSON.stringify(product));
        displayproduct(product);
    });
}
function displayproduct(prod){
    let output="";
    prod.map((val)=>{
        output+=`
        <main>
            <div id="image">
                <img src="${val.thumbnail}"/>
            </div>
            <div id="content">
                <h3>${val.title}</h3>
                <div id="ratingbox">
                    <p>Rating :${val.rating}</p>
                    <p>&#8377;${Math.round(val.price*90)}</p>
                </div>
                <div id="detailbox">
                    <p>Instock:${val.stock}</p>
                    <button onclick="viewdetails(${val.id})">Details</button>
                </div>
            </div>
        </main>`;
    });
    document.getElementById("productcontainer").innerHTML=output;
}

fetchdata();

document.getElementById("searchproduct").addEventListener("input",(e)=>{
    let searchitem=e.target.value.toLowerCase();
    let filteredproduct=product.filter((v)=>{
        return(
            v.title.toLowerCase().includes(searchitem)||
            v.category.toLowerCase().includes(searchitem)
        );
    });
    displayproduct(filteredproduct);
});
function viewdetails(id){
    localStorage.setItem("productid",id);
    window.location.href="../viewmore/details.html";
}