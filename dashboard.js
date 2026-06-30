function loadDashboard(){


let total = 0;


sales.forEach(s=>{

total += Number(s.amount);

});



document.getElementById("totalSale").innerHTML = total;



document.getElementById("saleCount").innerHTML = sales.length;



document.getElementById("visitorCount").innerHTML = users.length;



showUsers();


showReports();


showRanking();


drawChart();


}





function showUsers(){


let box=document.getElementById("usersList");


box.innerHTML="";



users.forEach((u,i)=>{


box.innerHTML +=


`

<div>


👤 ${u.name}


<br>


<button onclick="editVisitor(${i})">

✏️ ویرایش

</button>



<button onclick="deleteVisitor(${i})">

❌ حذف

</button>


</div>


`;



});


}







function editVisitor(i){



let name=prompt(

"نام جدید",

users[i].name

);



let pass=prompt(

"رمز جدید",

users[i].pass

);



if(name && pass){


users[i].name=name;


users[i].pass=pass;



localStorage.setItem(

"users",

JSON.stringify(users)

);



showUsers();


}


}






function deleteVisitor(i){



if(confirm("حذف شود؟")){


users.splice(i,1);



localStorage.setItem(

"users",

JSON.stringify(users)

);



showUsers();



}


}









function showReports(){


let box=document.getElementById("reports");


box.innerHTML="";



sales.forEach(s=>{


box.innerHTML +=


`

<div>


👤 ${s.user}

<br>

مشتری: ${s.customer}

<br>

محصول: ${s.product}

<br>

💰 ${s.amount}

<br>

📅 ${s.date}


</div>


`;



});


}








function showRanking(){


let box=document.getElementById("ranking");


box.innerHTML="";



let rank={};



sales.forEach(s=>{


rank[s.user]=

(rank[s.user]||0)+Number(s.amount);



});



Object.entries(rank)

.sort((a,b)=>b[1]-a[1])

.forEach((r,i)=>{


box.innerHTML +=


`

<div>


🏆 رتبه ${i+1}


<br>


${r[0]}


<br>


${r[1]} تومان


</div>


`;



});


}








function drawChart(){



let canvas=document.getElementById("chart");


let ctx=canvas.getContext("2d");



ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);




let x=20;



sales.forEach(s=>{


let h=

(Number(s.amount)/100);



ctx.fillStyle="#22d3ee";



ctx.fillRect(

x,

250-h,

30,

h

);



ctx.fillStyle="black";


ctx.fillText(

s.amount,

x,

240-h

);



x+=50;



});



}