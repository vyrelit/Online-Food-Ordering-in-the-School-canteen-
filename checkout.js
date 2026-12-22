
const form = document.getElementById("checkoutForm");
const message = document.getElementById("message");

form.addEventListener("submit",  async function (e) {
  e.preventDefault();
  

  const reg = document.getElementById("REGISTRATIONNUMBER").value.trim();
  const method = document.getElementById("PAYMENTMETHOD").value;
  const name= document.getElementById("STUDENTNAME").value;
  const phone = document.getElementById("PHONENUMBER").value;



  if (reg=== "") {
    message.innerHTML = "Enter your registration number";
    return;
  }
  if (method === "") {
    message.innerHTML = "Choose a payment method";
    return;
  }

     if (name=== "") {
    message.innerHTML = "Enter students name";
    return;
     }
if (phone=== "") {
    message.innerHTML = "Enter phone number";
    return;
}
const res = await fetch("/pay",{
  method: "post",
  headers: {"content-type":"application/json" },
  body:JSON.stringify({name, reg, method, phone })
});
const result =await res.json();


message.innerHTML=
"REGISTRATIONNUMBER :"+ reg + "<br>"+
"PAYMENTMETHOD:"+ method + "<br>"+
"STUDENTSNAME :"+ name + "<br>"+
"PHONENUMBER :"+ phone ;

  });

  
