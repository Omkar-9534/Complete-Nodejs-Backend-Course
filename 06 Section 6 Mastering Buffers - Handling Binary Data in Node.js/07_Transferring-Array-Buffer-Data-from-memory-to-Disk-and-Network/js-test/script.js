fetch("http://localhost:3000/")
  .then((response) => response.text())
  .then((data) => {
    console.log(data);

    document.querySelector("#name").textContent = data;
  });