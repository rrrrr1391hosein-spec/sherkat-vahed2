function addProduct(){


let name =
document.getElementById("productName").value;


let price =
document.getElementById("productPrice").value;



if(!name || !price){

alert("اطلاعات محصول کامل نیست");

return;

}



products.push({

name:name,

price:Number(price),

count:0

});



localStorage.setItem(

"products",

JSON.stringify(products)

);



showProducts();


alert("محصول اضافه شد");


}






function showProducts(){


let box =
document.getElementById("productsList");


box.innerHTML="";



products.forEach((p,i)=>{


box.innerHTML +=


`

<div>


📦 ${p.name}

<br>

💰 ${p.price}

<br>


<button onclick="deleteProduct(${i})">

حذف

</button>


</div>


`;



});


}





function deleteProduct(i){


products.splice(i,1);



localStorage.setItem(

"products",

JSON.stringify(products)

);



showProducts();


}