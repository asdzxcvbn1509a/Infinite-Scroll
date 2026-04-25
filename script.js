const count = 10;
const apiKey = "GognuDkdHJIL7ZdksjtgQHpfvIY0KioxtjI95T4jNJ0";
const apiURL = `https://api.unsplash.com/photos/random?client_id=${apiKey}&count=${count}`;

const imageContainer = document.getElementById("img-container");
const loader = document.getElementById("loader");

let isLoading = false;
let imagesLoadedCount = 0;
let totalImages = 0;

function setLoading(state) {
  isLoading = state;
  loader.classList.toggle("hidden", !state);
  loader.setAttribute("aria-busy", state ? "true" : "false");
}

function imageLoaded() {
  imagesLoadedCount++;
  if (imagesLoadedCount >= totalImages) {
    setLoading(false);
  }
}

async function getPhotos() {
  if (isLoading) return;
  setLoading(true);

  try {
    const response = await fetch(apiURL);
    const photos = await response.json();
    displayImages(photos);
  } catch (err) {
    console.error(err);
    setLoading(false);
  }
}

function displayImages(photos) {
  imagesLoadedCount = 0;
  totalImages = photos.length;

  photos.forEach((photo, i) => {
    const item = document.createElement("a");
    item.setAttribute("href", photo.links.html);
    item.setAttribute("target", "_blank");
    item.setAttribute("rel", "noopener");
    item.style.animationDelay = `${i * 60}ms`;

    const img = document.createElement("img");
    img.setAttribute("src", photo.urls.regular);
    img.setAttribute("alt", photo.alt_description || "Unsplash photo");
    img.setAttribute("title", photo.alt_description || "");
    img.setAttribute("loading", "lazy");
    img.setAttribute("decoding", "async");

    img.addEventListener("load", imageLoaded);
    img.addEventListener("error", imageLoaded);

    item.appendChild(img);
    imageContainer.appendChild(item);
  });
}

getPhotos();

window.addEventListener("scroll", () => {
  if (
    window.innerHeight + window.scrollY >= document.body.offsetHeight - 600 &&
    !isLoading
  ) {
    getPhotos();
  }
});
