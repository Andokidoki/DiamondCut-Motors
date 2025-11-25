const showPage = (index) => {
  const cars = [
    {
      name: "Bugatti W16 Mistral",
      img: "../assets/home/Bugatti W16.jpeg",
      brandImg: "../assets/showroom/1 buggati w16 wistral/bugatti logo.png",
      bottomImg: [
        "../assets/showroom/1 buggati w16 wistral/bg.png",
        "../assets/showroom/1 buggati w16 wistral/buggati back.png",
        "../assets/showroom/1 buggati w16 wistral/buggati front.png",
      ],
      desc: `
            At the heart of the Mistral roars a monstrous W 16 engine, meticulously engineered to deliver unparalleled performance. With its symphony of 16 cylinders arranged in a W configuration, this powerhouse generates awe-inspiring levels of power and torque, propelling the Mistral to extraordinary speeds with effortless grace. Every curve and contour of the Mistral's exterior is a testament to Bugatti's unwavering commitment to aerodynamic efficiency and aesthetic elegance. From its sleek silhouette to its distinctive Bugatti grille, every detail is meticulously crafted to evoke a sense of awe and admiration. Step inside the Mistral's opulent cabin, and you're greeted by a sanctuary of luxury and refinement. Premium materials envelop every surface, while state-of-the-art technology seamlessly integrates with timeless craftsmanship to create an ambiance of unrivaled comfort and sophistication. Whether carving through winding mountain roads or cruising down the boulevard in style, the Bugatti W 16 Mistral redefines the boundaries of automotive excellence, setting a new standard for performance, luxury, and craftsmanship. Experience the pinnacle of automotive engineering — experience the Bugatti W 16 Mistral.
      `,
    },
    {
      name: "Porche 718 Cayman",
      img: "../assets/home/Porsche Cayman.jpeg",
      brandImg: "../assets/showroom/3 porsche 718 cayman/logo porsche.png",
      bottomImg: [
        "../assets/showroom/3 porsche 718 cayman/bg.png",
        "../assets/showroom/3 porsche 718 cayman/porsche back.png",
        "../assets/showroom/3 porsche 718 cayman/porsche front.png",
      ],
      desc: `
        The Porsche 718 Cayman is a testament to Porsche's legacy of precision engineering and dynamic performance. This iconic sports car embodies the spirit of driving pleasure, blending exhilarating performance with everyday usability. At the heart of the 718 Cayman beats a high-revving 4-cylinder turbocharged engine, delivering an exhilarating driving experience with every press of the throttle. The 718 Cayman's mid-engine layout and lightweight construction provide exceptional balance and agility, allowing you to carve through corners with confidence and precision. Step inside the 718 Cayman's driver-focused cockpit, and you're greeted by a blend of luxury and performance. From the ergonomic sport seats to the intuitive infotainment system, every detail is designed to enhance your driving experience. Whether you're tackling a twisty mountain pass or cruising down the open highway, the Porsche 718 Cayman delivers a driving experience that is pure, unadulterated fun. Discover the thrill of driving — discover the Porsche 718 Cayman.
      `,
    },
    {
      name: "Mercedes AMG GT",
      img: "../assets/home/mercedes amg gt.jpeg",
      brandImg: "../assets/showroom/2 mercedes amg gt/mercedes logo.png",
      bottomImg: [
        "../assets/showroom/2 mercedes amg gt/pngegg.png",
        "../assets/showroom/2 mercedes amg gt/Mercedes-Benz-AMG-GT-Tampak-Belakang.png",
        "../assets/showroom/2 mercedes amg gt/Mercedes-Benz-AMG-GT-Merah-Tampak-Depan.png",
      ],
      desc: `
        The Mercedes-AMG GT stands as a symbol of automotive excellence, combining breathtaking performance with luxurious comfort in a sleek and elegant package. Born from the racing pedigree of Mercedes-AMG, this high-performance sports car sets new standards for driving dynamics and style. At the heart of the AMG GT lies a handcrafted V8 engine, meticulously engineered to deliver exhilarating performance and a symphony of power. From its distinctive Panamericana grille to its sculpted body lines, the AMG GT exudes a sense of power and sophistication. Step inside the AMG GT's cabin, and you're enveloped in a world of luxury and performance. Premium materials and cutting-edge technology combine to create an ambiance of refined elegance and comfort. Whether you're pushing the limits on the track or cruising through the city streets, the Mercedes-AMG GT delivers a driving experience that is as exhilarating as it is luxurious. Experience the best of both worlds — experience the Mercedes-AMG GT.
      `,
    },
  ];

  const carCount = cars.length;

  let car = cars[index % carCount];
  if (index < 0) {
    car = cars[(carCount - index) % carCount];
  }

  const main = document.querySelector("main");

  main.innerHTML = `
    <img src="${car.brandImg}" alt="Brand" />
      <div class="container">
        <button onclick="prevPage()">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-chevron-left"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <img
          src="${car.img}"
          alt="${car.name}"
        />
        <button onclick="nextPage()">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-chevron-right"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
      </div>
      <h2>
        ${car.name}
      </h2>
      <p>
        ${car.desc}
      </p>
      <div class="extra">
        <img
          src="${car.bottomImg[0]}"
          alt=""
        />
        <img
          src="${car.bottomImg[1]}"
          alt=""
        />
        <img
          src="${car.bottomImg[2]}"
          alt=""
        />
      </div>
    `;
};

const params = new URLSearchParams(location.search);
let index = parseInt(params.get("id"));
if (isNaN(index)) {
  index = 0;
}
showPage(index);

const nextPage = () => {
  index++;
  showPage(index);
};

const prevPage = () => {
  index--;
  showPage(index);
};
