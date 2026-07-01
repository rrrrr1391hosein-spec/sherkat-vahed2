function openVisitor(){


document.getElementById("home").classList.add("hidden");


document.getElementById("visitorPage").classList.remove("hidden");


}





function openAdmin(){


document.getElementById("home").classList.add("hidden");


document.getElementById("adminPage").classList.remove("hidden");


}







function back(){


location.reload();


}









function loginVisitor(){



let name =

document.getElementById("vName").value;



let pass =

document.getElementById("vPass").value;





let user = users.find(u=>


u.name==name && u.pass==pass


);





if(user){


currentUser=user.name;



document.getElementById("saleBox")

.classList.remove("hidden");



document.getElementById("visitorProfile")

.classList.remove("hidden");




document.getElementById("profileImg").src =

user.img ||

"https://via.placeholder.com/120";



document.getElementById("visitorName")

.innerHTML=user.name;



showVisitorStats();



}

else{


alert("نام کاربری یا رمز اشتباه است");


}


}









function showVisitorStats(){



let mySales = sales.filter(s=>


s.user==currentUser


);



let sum=0;



mySales.forEach(s=>{


sum += Number(s.amount);


});




document.getElementById("visitorStats")

.innerHTML=


"تعداد فروش: "

+mySales.length+

"<br>"

+

"مجموع فروش: "

+sum;



}









function saveSale(){



let date =

document.getElementById("saleDate").value;




if(date==""){


date=new Date().toLocaleDateString();


}





let sale={



user:currentUser,


customer:

document.getElementById("customer").value,



product:

document.getElementById("product").value,



amount:

Number(document.getElementById("amount").value),



date:date



};





sales.push(sale);



localStorage.setItem(

"sales",

JSON.stringify(sales)

);





alert("فروش ثبت شد");



showVisitorStats();


}









function loginAdmin(){



let pass=

document.getElementById("adminPass").value;





if(admins.includes(pass)){



document.getElementById("dashboard")

.classList.remove("hidden");



loadDashboard();



showProducts();



}

else{


alert("رمز مدیر اشتباه است");


}



}









function addVisitor(){



let user={



name:

document.getElementById("newName").value,



pass:

document.getElementById("newPass").value,



img:

document.getElementById("newImg").value



};





users.push(user);





localStorage.setItem(

"users",

JSON.stringify(users)

);





alert("ویزیتور ساخته شد");



showUsers();



}









function logout(){



location.reload();



}
