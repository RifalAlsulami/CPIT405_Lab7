const ACCESS_KEY = "r-PZV1s9k6UvCi2oe1kC-vYqwFIWBzcyTvRVt1MO4zQ";

const searchInput = document.getElementById("searchInput");
const gallery = document.getElementById("gallery");
const message = document.getElementById("message");

const xhrBtn = document.getElementById("xhrBtn");
const promiseBtn = document.getElementById("promiseBtn");
const asyncBtn = document.getElementById("asyncBtn");

function getSearchTerm() {
  const keyword = searchInput.value.trim();

  if (keyword === "") {
    alert("Please enter a search keyword");
    return null;
  }

  return keyword;
}

function displayImages(images) {
  gallery.innerHTML = "";

  if (images.length === 0) {
    message.textContent = "No images found.";
    return;
  }

  message.textContent = "";

  images.forEach(function(photo) {
    const card = document.createElement("div");
    card.className = "image-card";

    const img = document.createElement("img");
    img.src = photo.urls.regular;
    img.alt = photo.alt_description || "Unsplash image";

    card.appendChild(img);
    gallery.appendChild(card);
  });
}

/* Method 1: XHR */
function searchUsingXHR() {
  const keyword = getSearchTerm();
  if (!keyword) return;

  message.textContent = "Loading images using XHR...";

  const url = `https://api.unsplash.com/search/photos?query=${keyword}&per_page=8`;

  const xhr = new XMLHttpRequest();
  xhr.open("GET", url);

  xhr.setRequestHeader("Authorization", `Client-ID ${ACCESS_KEY}`);

  xhr.onload = function() {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data.results);
    } else {
      message.textContent = "Error loading images with XHR.";
    }
  };

  xhr.onerror = function() {
    message.textContent = "Network error.";
  };

  xhr.send();
}

/* Method 2: Fetch with Promises */
function searchUsingPromises() {
  const keyword = getSearchTerm();
  if (!keyword) return;

  message.textContent = "Loading images using fetch promises...";

  const url = `https://api.unsplash.com/search/photos?query=${keyword}&per_page=8`;

  fetch(url, {
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`
    }
  })
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Fetch error");
      }
      return response.json();
    })
    .then(function(data) {
      displayImages(data.results);
    })
    .catch(function(error) {
      message.textContent = "Error loading images with fetch promises.";
      console.log(error);
    });
}

/* Method 3: Fetch with Async/Await */
async function searchUsingAsyncAwait() {
  const keyword = getSearchTerm();
  if (!keyword) return;

  message.textContent = "Loading images using async/await...";

  const url = `https://api.unsplash.com/search/photos?query=${keyword}&per_page=8`;

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`
      }
    });

    if (!response.ok) {
      throw new Error("Async await error");
    }

    const data = await response.json();
    displayImages(data.results);

  } catch (error) {
    message.textContent = "Error loading images with async/await.";
    console.log(error);
  }
}

/* Button Events */
xhrBtn.addEventListener("click", searchUsingXHR);
promiseBtn.addEventListener("click", searchUsingPromises);
asyncBtn.addEventListener("click", searchUsingAsyncAwait);

/* Keyboard Event */
searchInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    searchUsingAsyncAwait();
  }
});

/* Mouse Event */
gallery.addEventListener("mouseover", function() {
  console.log("Mouse is over the image gallery");
});