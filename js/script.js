window.addEventListener("load", () => {
  const $ = (id) => document.querySelector(id);
  $("#empForm").addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("8-Digit Employee ID");
    console.log($("#id").value);
    console.log("Full Name");
    console.log($("#name").value);
    console.log("4-Digit Extension");
    console.log($("#ext").value);
    console.log("Email");
    console.log($("#email").value);
    console.log("Department");
    console.log($("#department").value);
  });
});