async function fetchProducts()
{
    try{
        let response=await fetch('https://fakestoreapi.com/products')
        let products=await response.json()
        console.log(products)
        let container=document.getElementById('productcontainer')
    products.forEach((product,index)=>{
        let productBox=document.createElement('div')
        productBox.innerHTML=`
        <h4>${product.title}
        <img src="${product.image}" alt="">
        <p>${product.price}</p>
        <button>View Details</button>`
        container.appendChild(productBox)
        const price=products.reduce((total,product)=>total+product.price+1,0)
         console.log(price)
    })
}catch(error)
{
    alert("failed to fetch the products")
}
finally{
    alert("successfully!")
}
   
}
fetchProducts()