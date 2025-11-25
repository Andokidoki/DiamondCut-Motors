const fillCarousel = (index) => {
  const cars = [
    {
      name: "McLaren Artura",
      img: "../assets/home/mc laren artura.jpeg",
    },
    {
      name: "Porche 911",
      img: "../assets/home/porsche 911.jpeg",
    },
    {
      name: "Bugaati Chiron",
      img: "../assets/home/bugatti chiron.jpeg",
    },
  ];

  const carousel = document.querySelector(".carousel");
  const car = cars[index];
  carousel.innerHTML = `
      <div class="carousel-item">
        <img src="${car.img}" alt="${car.name}" />
        <div>${car.name}</div>
      </div>
    `;
};

let selectedIndex = 0;

fillCarousel(selectedIndex);

const goPrev = () => {
  selectedIndex = selectedIndex === 0 ? 2 : selectedIndex - 1;
  fillCarousel(selectedIndex);
};

const goNext = () => {
  selectedIndex = selectedIndex === 2 ? 0 : selectedIndex + 1;
  fillCarousel(selectedIndex);
};

const fillCars = () => {
  const cars = [
    {
      name: "Bugatti W16 Mistral",
      img: "../assets/home/Bugatti W16.jpeg",
      bg: "../assets/showroom/1 buggati w16 wistral/buggati front.png",
      desc: "The Bugatti W16 Mistral is the epitome of automotive excellence, embodying the fusion of power, precision, and luxury. Crafted by the master artisans at Bugatti, the Mistral represents the pinnacle of engineering ingenuity and design prowess.",
      price: "$5,000,000",
    },
    {
      name: "Porche 718 Cayman",
      img: "../assets/home/Porsche Cayman.jpeg",
      bg: "../assets/showroom/3 porsche 718 cayman/porsche front.png",
      desc: "The Porsche 718 Cayman is a testament to Porsche's legacy of precision engineering and dynamic performance. This iconic sports car embodies the spirit of driving pleasure, blending exhilarating performance with everyday usability.",
      price: "$100,000",
    },
    {
      name: "Mercedes AMG GT",
      img: "../assets/home/mercedes amg gt.jpeg",
      bg: "../assets/showroom/2 mercedes amg gt/Mercedes-Benz-AMG-GT-Merah-Tampak-Depan.png",
      desc: "The Mercedes-AMG GT stands as a symbol of automotive excellence, combining breathtaking performance with luxurious comfort in a sleek and elegant package. Born from the racing pedigree of Mercedes-AMG, this high-performance sports car sets new standards for driving dynamics and stye.",
      price: "$170,000",
    },
  ];

  const main = document.querySelector("main");

  cars.forEach((car, i) => {
    const div = document.createElement("a");
    div.href = `/showroom.html?id=${i}`;
    div.classList.add("car");
    if (i % 2 !== 0) {
      div.innerHTML = `
        <div class="text left">
        <h3>${car.name}</h3>
        <p>${car.desc}</p>
        <img src="${car.bg}" alt="bg" />
        </div>
        <div class="img-container">
        <h3>${car.name}</h3>
        <img src="${car.img}" alt="Car" />
        <h3>${car.price}</h3>
        </div>
        `;
    } else {
      div.innerHTML = `
        <div class="img-container">
        <h3>${car.name}</h3>
        <img src="${car.img}" alt="Car" />
        <h3>${car.price}</h3>
        </div>
        <div class="text">
        <h3>${car.name}</h3>
        <p>${car.desc}</p>
        <img src="${car.bg}" alt="bg" />
        </div>
        `;
    }
    main.appendChild(div);
  });
};

fillCars();
