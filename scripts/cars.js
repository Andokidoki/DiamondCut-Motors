const brands = [
  {
    name: "Ferrari",
    img: "../assets/cars/logo ferrari.png",
  },
  {
    name: "McLaren",
    img: "../assets/cars/logo mclaren.png",
  },
  {
    name: "Mercedes",
    img: "../assets/cars/logo mercedes.png",
  },
  {
    name: "Porsche",
    img: "../assets/cars/logo porsche.png",
  },
  {
    name: "Bugatti",
    img: "../assets/cars/logo_bugatti.png",
  },
];

const addBrands = (index) => {
  let maxItems = 4;
  if (window.innerWidth < 768) {
    maxItems = 2;
  }

  const rearranged = [];
  for (let i = 0; i < maxItems; i++) {
    const slideIndex = (index + i) % brands.length;
    rearranged.push(brands[slideIndex]);
  }

  const container = document.querySelector(".carousel");
  container.innerHTML = "";
  rearranged.forEach((brand) => {
    container.innerHTML += `
    <div class="brand">
        <img src="${brand.img}" alt="${brand.name}" />
    </div>
    `;
  });
};

let index = 0;

addBrands(index);

const goPrev = () => {
  index = (index - 1 + brands.length) % brands.length;
  addBrands(index);
};

const goNext = () => {
  index = (index + 1) % brands.length;
  addBrands(index);
};

window.addEventListener("resize", () => {
  addBrands(index);
});

const addCars = (index, isNew) => {
  const carLimit = 3;

  const newCars = [
    {
      name: "Bugatti Divo",
      img: "../assets/cars/Bugatti Divo 2019.jpeg",
      price: "$5,800,000",
      brand: "Bugatti",
    },
    {
      name: "Porsche 911",
      img: "../assets/cars/2023 Porsche 911 Carrera.jpeg",
      price: "$114,000",
      brand: "Porsche",
    },
    {
      name: "Mercedes-Benz GLS",
      img: "../assets/cars/Mercedes-Benz GLS.jpeg",
      price: "$112,000",
      brand: "Mercedes",
    },
    {
      name: "Ferrari SF90",
      img: "../assets/cars/ferrari sf90.jpeg",
      price: "$625,000",
      brand: "Ferrari",
    },
    {
      name: "Bugatti Chiron",
      img: "../assets/cars/bugatti chiron.jpeg",
      price: "$3,000,000",
      brand: "Bugatti",
    },
  ];

  const oldCars = [
    {
      name: "Bugatti Veyron",
      img: "../assets/cars/Veyron.jpeg",
      price: "$1,700,000",
      brand: "Bugatti",
    },
    {
      name: "Ferrari F430",
      img: "../assets/cars/2005 Ferrari F430 Berlinetta.jpeg",
      price: "$150,000",
      brand: "Ferrari",
    },
    {
      name: "Porsche Panamera",
      img: "../assets/cars/Used Porsche Panamera Turbo S E-Hybrid for sale _ Romans International.jpeg",
      price: "$100,000",
      brand: "Porsche",
    },
    {
      name: "McLaren P1",
      img: "../assets/cars/mclaren p1.jpeg",
      price: "$1,150,000",
      brand: "McLaren",
    },
    {
      name: "Porsche Macan",
      img: "../assets/cars/porsche macan.jpeg",
      price: "$55,000",
      brand: "Porche",
    },
  ];

  const container = document.querySelector(isNew ? ".new .cars" : ".old .cars");
  container.innerHTML = "";

  const cars = isNew ? newCars : oldCars;
  for (let i = 0; i < carLimit * index; i++) {
    if (i >= cars.length) {
      break;
    }
    container.innerHTML += `
    <div class="car">
      <img src="${cars[i].img}" alt="${cars[i].name}" />
      <div class="text">
        <h3>${cars[i].name}</h3>
        <h3>Price: ${cars[i].price}</h3>
        <h3>Brand: ${cars[i].brand}</h3>
      </div>
    </div>
    `;
  }
};

let carIndex = 1;
addCars(carIndex, true);
addCars(carIndex, false);

const showMoreNew = () => {
  carIndex++;
  addCars(carIndex, true);
};

const showMoreOld = () => {
  carIndex++;
  addCars(carIndex, false);
};
