Banners =  new Array("image/image1.jpg" , "image/image10.jpg" , "image/image22.jpg" , "image/image5.jpg","image/image1.jpg" , "image/image10.jpg" , "image/image22.jpg" , "image/image5.jpg");
    currentBanner = 0;
        function displayBanner()
         {


              document.rotateBanner.src = Banners[currentBanner];
              document.rotateBanner2.src = Banners[currentBanner+1];
              document.rotateBanner3.src = Banners[currentBanner+2];
              document.rotateBanner4.src = Banners[currentBanner+3];
              if (currentBanner == 4)
              {
                currentBanner = 0;
              }
              else 
              {
                currentBanner++;
              }
              setTimeout("displayBanner()" , 1500);
        }


//Altering the text
var img , pic, i=0 , timerID;
function funMove()
{
  var str = ["Government Polytechnic, Ambad" , "Hard does not mean impossible." , "Climbing  top demands strength", ""];
  document.getElementById('h').innerHTML = str[i];
  i++;
  if (i == 3)
  {
   i = 0;
  }
  timerID = setTimeout(funMove, 2000);
}


function over(param)
{
  var el = document.getElementById(param);
  // el.style.transform = 'rotate(10deg)';
  el.style.transform = 'scale(110%)';
  el.style.border = '10px solid #ffb723';
  // el.style.borderRadius = '25px';
  el.style.align = 'center';
}
function out(pr)
{
  let el = document.getElementById(pr)
  el.style.transform = 'rotate(0deg)';
  el.style.border = '0px solid black';
  el.style.borderRadius = '0px';
}
function open1(im)
{
 win = window.open(im , "MyWindow" , "top =80 left = 200 width = 900 height = 500 toolbar = 0 scrollbar = 0 ");
}
// Clock
var a;
function start1() {
a = setInterval(fun , 1000 );
}
function fun() {
var d = new Date();
document.getElementById("demo").innerHTML = d.toLocaleString();
}
// Form validation
function check() {
  <!-- Name Validation -->
 var name1 = document.myform.name.value;
 var reg1 = /^[a-zA-Z]/;
 var result1 =  reg1.test(name1);
 if (result1 == false) {
   alert("Please Enter only alphabets");
 }

 <!-- Mobile no. Validation -->
 var mob1 = document.myform.mob.value;
 var reg2 = /^[7-9][0-9]{9}/;
  var result2 =  reg2.test(mob1);
  if (!result2) {
    alert("Please enter only numbers");
  }

 <!-- Email Validation -->
 var email1 = document.myform.email.value;
 var reg3 = /^[a-z_]+@{1}[a-z]{5}[.]{1}[a-z]{3}$/;
  var result3 =  reg3.test(email1);
  if (!result3) {
    alert("please enter valid email address");
  }

 <!-- Address Validation -->
 var age1 = document.myform.dob.value;
 var reg4 = /[0-9]/;
  var result4 =  reg4.test(age1);
  if (!result4) {
    alert("please enter proper age");
  }

  var feed1 = document.myform.ta.value;
  var reg5 = /[a-zA-z]/;
   var result5 =  reg5.test(feed1);
   if (!result5) {
     alert("please provide your valuable feedback");
   }


}
