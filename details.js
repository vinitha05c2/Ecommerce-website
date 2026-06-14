document.addEventListener("DOMContentLoaded",()=>{
    let productdetails=document.getElementById("productdetails");
    let productid=localStorage.getItem("productid");
    let allproducts=JSON.parse(localStorage.getItem("allproducts"));
    if (productid && allproducts) {
        let selectproduct=allproducts.find((v)=>{
            return v.id==productid;
        })
        if (selectproduct) {
            console.log(selectproduct);
            let price=Math.round(selectproduct.price*90);
            productdetails.innerHTML=`
            <main>
            <div id="tophalf">
                <div id="pimg">
                    <img src="${selectproduct.images[0]}"/>
                </div>
                <div id="pdetail">
                    <h2 id="title">${selectproduct.title}</h2>
                    <p id="brand"><strong>Category:</strong>${selectproduct.category}</p>
                    <P id="descrip"><strong>Description</strong>${selectproduct.description}</P>
                    <p id="price"><strong>Price</strong><i class="fa-solid fa-indian-rupee-sign"></i><strong id="pricer">${price}</strong></p>
                    <div id="butn">
                        <button id="addtocart">Add to Cart</button>
                        <button id="backtohome">Back to Home</button>
                    </div>
                </div>
            </div>
            <div id="review">
                <h1>Customer reviews</h1>
                <hr>
                ${selectproduct.reviews.map((review)=>`
                    <div id="rating">${"❤️".repeat(review.rating)}${"🖤".repeat(5-review.rating)}</div>
                    <P id="comment">${review.comment}</P>
                    <P id="nam">By<strong>${review.reviewername}</strong>on${new Date(review.date)}</P>
                    <hr>
                `,)
                .join("")}
            </div>
            </main>
            `;
            document.getElementById("backtohome").addEventListener("click",()=>{
                window.location.href="../home/home.html"
            })
            document.getElementById("addtocart").addEventListener("click",()=>{
                cartproduct(selectproduct)
            })
        }else{
            productdetails.innerHTML="product is not available!!!"
        }
    }else{
        productdetails.innerHTML=`<p>Product not found</p>`
    }
})

function cartproduct(product){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("product added to cart successfully....")
}