const h3 = document.getElementById("h3");

let print = false;

function press() {
  if (print) {
    alert("Data is loaded Succesfully");
    return;
  }

  print = true;
  const data = fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
      setTimeout(() => {
        h3.innerText = "Loaded successfully";
        const da = document.createElement("h3");
        da.innerText =
          "Name                    Email                               phone";
        document.body.appendChild(da);
        for (let i = 0; i < data.length; i++) {
          let name = data[i].name;
          let email = data[i].email;
          let phone = data[i].phone;

          const hName = document.createElement("h4");
          hName.textContent = "Name : " + name;
          document.body.appendChild(hName);

          const hEmail = document.createElement("h4");
          hEmail.textContent = "Email : " + email;
          document.body.appendChild(hEmail);

          const hPhone = document.createElement("h4");
          hPhone.textContent = "Phone : " + phone;
          document.body.appendChild(hPhone);

          const hr = document.createElement("hr");
          document.body.appendChild(hr);
        }
      }, 2000);
    });
  h3.textContent = "Loading...";
}
