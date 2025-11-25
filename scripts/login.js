const login = () => {
  const username = document.querySelector("#username").value;
  const password = document.querySelector("#password").value;
  const remember = document.querySelector("#remember").checked;

  if (username === "" || password === "") {
    alert("Please fill in all fields");
    return;
  }

  console.log(
    `Username: ${username}\nPassword: ${password}\nRemember: ${remember}`
  );

  alert("Login successful");
};

const signup = () => {
  const username = document.querySelector("#username").value;
  const password = document.querySelector("#password").value;
  const email = document.querySelector("#email").value;
  const phone = document.querySelector("#phone").value;
  const confirm = document.querySelector("#confirm").value;
  const agree = document.querySelector("#agree").checked;

  if (username === "" || password === "" || email === "" || phone === "") {
    alert("Please fill in all fields");
    return;
  }

  if (email.indexOf("@") === -1) {
    alert("Invalid email address");
    return;
  }

  if (isNaN(parseInt(phone))) {
    alert("Invalid phone number");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match");
    return;
  }

  if (!agree) {
    alert("Please agree to the terms and conditions");
    return;
  }

  console.log(
    `Username: ${username}\nPassword: ${password}\nEmail: ${email}\nPhone: ${phone}\nAgree: ${agree}`
  );

  alert("Signup successful");
};
