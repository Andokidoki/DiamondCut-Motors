const header = document.querySelector("header");
const currentRoute = window.location.pathname;
header.innerHTML = `
    <nav>
    <div class="logo">
        <img src="./assets/logo.png" alt="Logo" />
        <h1>DIAMONDCUT MOTORS</h1>
    </div>
    <div>
        <a href="index.html">HOME</a>
        <a href="cars.html">CARS</a>
        <a href="showroom.html">SHOWROOM</a>
        <a href="about.html">ABOUT US</a>
        <a href="login.html">
        <button>
        LOGIN
        </button>
        </a>
    </div>
    </nav>
`;

if (currentRoute !== "/login.html" && currentRoute !== "/signup.html") {
  header.innerHTML += `
    <div class="search">
    <input type="text" placeholder="Search" />
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="black"
        width="30"
        height="30"
    >
        <path d="M0 0h24v24H0z" fill="none" />
        <path
        d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 0 0 1.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 0 0-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 0 0 5.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
        />
    </svg>
    </div>
    `;
}

const footer = document.querySelector("footer");
footer.innerHTML = `
         <div class="contact">
        <span>
          <img src="./assets/footer/Gmail.jpeg" alt="Email" />
          <a href="mailto:diamondcutmotors@gmail.com">
            diamondcutmotors@gmail.com
          </a>
        </span>
        <span>
          <img
            src="./assets/footer/Phone Call icon symbol vector  in trendy flat style Call icon, sign for  app, logo, web Call icon flat vector illustration Telephone symbol.jpeg"
            alt="Phone"
          />
          <a href="tel:0812-3456-7890">0812-3456-7890</a>
        </span>
      </div>
      <div class="middle">
        <img src="./assets/logo.png" alt="Logo" />
        <p>
          DiamondCut Motors is your premier destination for purchasing
          high-quality new and pre-owned vehicles. Our extensive inventory
          features a wide range of cars from top brands, ensuring you find the
          perfect match for your needs and lifestyle. We are committed to
          providing exceptional customer service, transparent pricing, and a
          seamless buying experience.
        </p>
      </div>
      <div class="contact">
        <span>
          <img src="./assets/footer/Elon Musk.jpeg" alt="yilong ma (twitter)" />
          <a href="https://twitter.com/diamondcutmotors">@diamondcutmotors</a>
        </span>
        <span>
          <img
            src="./assets/footer/Facebook Icon Social Media PNG & SVG Design For T-Shirts.jpeg"
            alt="facebook"
          />
          <a href="https://www.facebook.com/diamondcutmotors"
            >@diamondcutmotors</a
          >
        </span>
        <span>
          <img src="./assets/footer/instagram.jpeg" alt="instagram" />
          <a href="https://www.instagram.com/diamondcutmotors/"
            >@diamondcutmotors</a
          >
        </span>
      </div>
`;
