function getBrand() {
  const page = window.location.pathname.split("/").pop().toLowerCase();
  if (page.includes("nissan")) return "nissan";
  if (page.includes("kia")) return "kia";
  if (page.includes("honda")) return "honda";
  if (page.includes("mazda")) return "mazda";
  return null;
}

const brand = getBrand();

const headerHTML = `
<header>
  <img src="logo.jpg" alt="Zerosol Logo" class="logo">

  <h1 class="showroom-title">
    ${brand ? `<img src="images/logos/${brand}.png" class="title-logo">` : ""}
    ${
      brand
        ? brand === "bmw"
          ? "BMW"
          : brand.charAt(0).toUpperCase() + brand.slice(1)
        : ""
    } Showroom
  </h1>

  <nav>
    <a href="nissan.html">Nissan</a> |
    <a href="kia.html">Kia</a> |
    <a href="honda.html">Honda</a> |
    <a href="mazda.html">Mazda</a>
  </nav>
</header>
`;

document.getElementById("header-placeholder").innerHTML = headerHTML;