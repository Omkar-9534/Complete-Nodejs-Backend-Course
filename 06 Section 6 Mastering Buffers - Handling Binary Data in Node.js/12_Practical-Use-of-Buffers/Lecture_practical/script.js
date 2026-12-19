fetch("http://localhost:3000/", {
  method: "POST",
  body: "Omkar Narendra Patil ",
})
  .then((res) => res.text())
  .then((data) => console.log(data));
