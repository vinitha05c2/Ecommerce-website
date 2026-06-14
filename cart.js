document.addEventListener("DOMContentLoaded",()=>{
    displaycart();
})
function displaycart(){
    let cartcontent=document.getElementById("cartcontent");
    let totalprice=document.getElementById("totalprice");
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    let totalbill=0;
    if (cart.length==0) {
        cartcontent.innerHTML="<p>cart is empty..start shopping....</p>";
        totalprice.innerHTML=" "
    }
    else{
        cart.map((v,i)=>{
            totalbill+=Math.round((v.price)*90);
            let newelement=document.createElement("div");
            newelement.setAttribute("class","prod-info");
            newelement.innerHTML=`
            <div class="img-prod">
                <div class="img">
                    <img src="${v.images[0]}"alt="${v.title}"/>
                </div>
                <div class="productdetails">
                    <h2>${v.title}</h2>
                    <p>Availability:${v.availabilityStatus}</p>
                    <p>Category:${v.category}</p>
                    <p>Return Policy:${v.returnPolicy}</p>
                    <P>Shipping information:${v.shippingInformation}</P>
                    <p>Stock:${v.stock}</p>
                    <P>Warrenty Informaation:${v.warrentyInformation}</P>
                    <p>Price:${v.price}</p>
                </div>
                <div>
                    <button onclick="removefromcart(${i})">Remove</button>
                </div>
            </div>
            `;
            cartcontent.appendChild(newelement);
        });
        totalprice.innerHTML=`<h2>Total price:${totalbill.tofixed(2)}</h2>`;
    }
}
function removefromcart(index){
    let cart=JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    displaycart()
}