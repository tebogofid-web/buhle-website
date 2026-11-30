var yr=document.getElementById("yr");
if(yr) yr.textContent = new Date().getFullYear();
var qf=document.getElementById("qform");
if(qf) qf.addEventListener("submit", function(e){
  e.preventDefault();
  var f = new FormData(e.target), g = function(k){ return (f.get(k) || "").toString().trim(); };
  var subject = "Quote request: " + g("service");
  var body = "Name: " + g("name") + "\nCompany: " + g("company") + "\nPhone: " + g("phone") +
    "\nEmail: " + g("email") + "\nService: " + g("service") + "\n\nSite and project details:\n" + g("details");
  window.location.href = "mailto:thembekilekraai@icloud.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});
