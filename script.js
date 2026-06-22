const imgLarge = document.getElementById("large-img");
const videoLarge = document.getElementById("large-video");
const productImages = document.querySelectorAll(".img-small img");
const videoThumb = document.getElementById("video-thumb");

// 1. Thumbnail Image Swap Functionality
productImages.forEach((image) => {
  image.addEventListener("click", (e) => {
    // Hide the tour iframe and clear its source to completely reset it
    videoLarge.style.display = "none";
    videoLarge.setAttribute("src", "");
    
    // Bring back static image display frame
    imgLarge.style.display = "block";
    let src = e.target.getAttribute("src");
    imgLarge.src = src;
  });
});

// 🎥 Virtual Tour htm Trigger Event
videoThumb.addEventListener("click", () => {
  // Hide image window
  imgLarge.style.display = "none";
  
  // Extract tour path, insert it into the iframe src, and make it visible
  const tourUrl = videoThumb.getAttribute("data-tour");
  videoLarge.setAttribute("src", tourUrl);
  videoLarge.style.display = "block";
});

// 2. Property Type Filter Tabs
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    filterButtons.forEach(btn => btn.classList.remove("active", "btn-dark"));
    filterButtons.forEach(btn => btn.classList.add("btn-outline-dark"));
    
    e.target.classList.remove("btn-outline-dark");
    e.target.classList.add("active", "btn-dark");

    const filterValue = e.target.getAttribute("data-filter");

    productImages.forEach((image) => {
      const itemType = image.getAttribute("data-type");
      if (filterValue === "all" || itemType === filterValue) {
        image.style.display = "block";
      } else {
        image.style.display = "none";
      }
    });

    const videoType = videoThumb.getAttribute("data-type");
    if (filterValue === "all" || videoType === filterValue) {
      videoThumb.style.display = "flex";
    } else {
      videoThumb.style.display = "none";
    }
  });
});

// 3. Save / Wishlist Button Toggler
const saveBtn = document.getElementById("save-btn");
const savedCountSpan = document.getElementById("saved-count");

let isSaved = false;
let savedCount = 0;

saveBtn.addEventListener("click", () => {
  isSaved = !isSaved;

  if (isSaved) {
    saveBtn.classList.remove("btn-outline-danger");
    saveBtn.classList.add("btn-danger");
    saveBtn.innerHTML = '<i class="fas fa-heart"></i> Saved';
    savedCount++;
  } else {
    saveBtn.classList.remove("btn-danger");
    saveBtn.classList.add("btn-outline-danger");
    saveBtn.innerHTML = '<i class="far fa-heart"></i> Save Property';
    savedCount--;
  }

  savedCountSpan.textContent = savedCount;
});