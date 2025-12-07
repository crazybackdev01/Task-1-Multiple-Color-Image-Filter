// <div></div>
const container = document.createElement("div");
container.style.width = "800px";
container.style.margin = "20px auto";
container.style.fontFamily = "Arial, sans-serif";
document.body.appendChild(container);

/*
<div>
<h1>Multiple Color Image Filter</h1>
</div>
*/
const title = document.createElement("h1");
title.textContent = "Multiple Color Image Filter";
title.style.textAlign = "center";
title.style.color = "#333";
container.appendChild(title);

/*
<div>
<h1>Multiple Color Image Filter</h1>
<div><div/>
</div>
*/
const buttonContainer = document.createElement("div");
buttonContainer.style.textAlign = "center";
buttonContainer.style.margin = "20px 0";
container.appendChild(buttonContainer);

// Create buttons
const buttons = ["All", "Red", "Green", "Blue"];
const buttonElements = [];

/*
<div>
<h1>Multiple Color Image Filter</h1>
<div>
<button>All</button>
<button>Red</button>
<button>Green</button>
<button>Blue</button>
<div/>
</div>
*/

buttons.forEach((color) => {
  const button = document.createElement("button");
  button.textContent = color;
  button.style.margin = "5px";
  button.style.padding = "10px 20px";
  button.style.border = "none";
  button.style.borderRadius = "4px";
  button.style.backgroundColor =
    color === "All"
      ? "#555"
      : color === "Red"
      ? "#f44336"
      : color === "Green"
      ? "#4CAF50"
      : "#2196F3";
  button.style.color = "white";
  button.style.cursor = "pointer";
  button.style.fontSize = "14px";

  buttonContainer.appendChild(button);
  buttonElements.push(button);
});

/*
<div>
<h1>Multiple Color Image Filter</h1>
<div>
<button>All</button>
<button>Red</button>
<button>Green</button>
<button>Blue</button>
<div/>
<div>
<label>Filter by color: </label>
<select>
    <option value="all">All</option>
    <option value="red">Red</option>
    <option value="green">Green</option>
    <option value="blue">Blue</option>
</select>
</div>
<div>
    <Main image container with border>
<div>
    <Main image will be rendered here>
</div>
</div>
</div>
*/
const dropdownContainer = document.createElement("div");
dropdownContainer.style.textAlign = "center";
dropdownContainer.style.margin = "20px 0";
container.appendChild(dropdownContainer);

const dropdownLabel = document.createElement("label");
dropdownLabel.textContent = "Filter by color: ";
dropdownLabel.style.marginRight = "10px";
dropdownContainer.appendChild(dropdownLabel);

const dropdown = document.createElement("select");
dropdown.style.padding = "8px";
dropdown.style.borderRadius = "4px";
dropdown.style.border = "1px solid #ccc";

buttons.forEach((color) => {
  const option = document.createElement("option");
  option.value = color.toLowerCase();
  option.textContent = color;
  dropdown.appendChild(option);
});

dropdownContainer.appendChild(dropdown);

// Create main image container
const mainImageContainer = document.createElement("div");
mainImageContainer.style.width = "400px";
mainImageContainer.style.height = "250px";
mainImageContainer.style.margin = "30px auto";
mainImageContainer.style.border = "2px solid #ddd";
mainImageContainer.style.borderRadius = "8px";
mainImageContainer.style.display = "flex";
mainImageContainer.style.justifyContent = "center";
mainImageContainer.style.alignItems = "center";
mainImageContainer.style.backgroundColor = "#f9f9f9";
container.appendChild(mainImageContainer);

const mainImage = document.createElement("div");
mainImage.style.width = "300px";
mainImage.style.height = "180px";
mainImage.style.backgroundColor = "#e57373";
mainImage.style.borderRadius = "4px";
mainImageContainer.appendChild(mainImage);

// Create thumbnails container
const thumbnailsContainer = document.createElement("div");
thumbnailsContainer.style.display = "flex";
thumbnailsContainer.style.flexWrap = "wrap";
thumbnailsContainer.style.justifyContent = "center";
thumbnailsContainer.style.gap = "10px";
thumbnailsContainer.style.margin = "30px auto";
thumbnailsContainer.style.width = "600px";
container.appendChild(thumbnailsContainer);

/*

Final HTML jo javascript se render hogi :

<div (main-container)>
<h1>Multiple Color Image Filter</h1>
<div>
<button>All</button>
<button>Red</button>
<button>Green</button>
<button>Blue</button>
<div/>
<div>
<label>Filter by color: </label>
<select>
    <option value="all">All</option>
    <option value="red">Red</option>
    <option value="green">Green</option>
    <option value="blue">Blue</option>
</select>
</div>

<div>
    <Main image container with border>
<div>
    <Main image will be rendered here>
</div>
</div>

<div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 30px auto; width: 600px;">

< Thumbnail Container jisme saare color honge >
<div style="background-color: #ffebee;"></div>
<div style="background-color: #ffcdd2;"></div>
<div style="background-color: #ef9a9a;"></div>
<div style="background-color: #e57373;"></div>
<div style="background-color: #ef5350;"></div>
<div style="background-color: #f44336;"></div>

<div style="background-color: #e8f5e9;"></div>
<div style="background-color: #c8e6c9;"></div>
<div style="background-color: #a5d6a7;"></div>
<div style="background-color: #81c784;"></div>
<div style="background-color: #66bb6a;"></div>
<div style="background-color: #4caf50;"></div>

<div style="background-color: #e3f2fd;"></div>
<div style="background-color: #bbdefb;"></div>
<div style="background-color: #90caf9;"></div>
<div style="background-color: #64b5f6;"></div>
<div style="background-color: #42a5f5;"></div>
<div style="background-color: #2196f3;"></div>

</div>

</div>
*/

// Create thumbnails array to iterate over each thumbnail to create new thumbnail element
const thumbnails = [];

// Define 4 different shades for each color
const colorShades = {
  Red: ["#e57373", "#ef9a9a", "#ffcdd2", "#f44336"], // Light to dark red
  Green: ["#4CAF50", "#a5d6a7", "#81c784", "#c8e6c9"], // Light to dark green
  Blue: ["#64b5f6", "#90caf9", "#bbdefb", "#2196F3"], // Light to dark blue
};

// 1 se initalize karenge taaki label par 1-12 text aaye
let thumbnailIndex = 1;

// Red thumbnails
colorShades.Red.forEach((shade, index) => {
  const thumbnail = createThumbnail("Red", shade, thumbnailIndex);
  thumbnailsContainer.appendChild(thumbnail);
  thumbnails.push(thumbnail);
  thumbnailIndex++;
});

// Green thumbnails
colorShades.Green.forEach((shade, index) => {
  const thumbnail = createThumbnail("Green", shade, thumbnailIndex);
  thumbnailsContainer.appendChild(thumbnail);
  thumbnails.push(thumbnail);
  thumbnailIndex++;
});

// Blue thumbnails
colorShades.Blue.forEach((shade, index) => {
  const thumbnail = createThumbnail("Blue", shade, thumbnailIndex);
  thumbnailsContainer.appendChild(thumbnail);
  thumbnails.push(thumbnail);
  thumbnailIndex++;
});

function createThumbnail(color, shade, index) {
  const thumbnail = document.createElement("div");
  thumbnail.style.width = "120px";
  thumbnail.style.height = "80px";
  thumbnail.style.backgroundColor = shade;
  thumbnail.style.border = "2px solid #ddd";
  thumbnail.style.borderRadius = "4px";
  thumbnail.style.cursor = "pointer";
  thumbnail.style.display = "flex";
  thumbnail.style.justifyContent = "center";
  thumbnail.style.alignItems = "center";
  thumbnail.style.color = "white";
  thumbnail.style.fontSize = "12px";
  thumbnail.style.textShadow = "1px 1px 2px rgba(0,0,0,0.5)";
  thumbnail.textContent = `${color} ${index}`;

  /*
  Dataset me color aur shade store isliye kiya kyunki ID unique honi chahiye, har thumbnail ki alag ID hona jaruri hai. Dataset yaani data-attributes custom data ke liye specifically banaye gaye hain, yeh ek hi color ko multiple thumbnails pe rakh sakte hain. ID element identification ke liye hai, class styling ke liye, aur dataset custom data storage ke liye hota hai
  */
  thumbnail.dataset.color = color;
  thumbnail.dataset.shade = shade;

  return thumbnail;
}

function filterImages(color) {
  thumbnails.forEach((thumbnail) => {
    if (
      color === "all" ||
      thumbnail.dataset.color.toLowerCase() === color.toLowerCase()
    ) {
      thumbnail.style.display = "flex";
    } else {
      thumbnail.style.display = "none";
    }
  });

  // Jo saare color thumbnail filter hue hai unko ek array me store kardo aur phir unme se pehle element ko Main thumbnail ki image set kardo
  const visibleThumbnails = Array.from(thumbnails).filter(
    (thumb) => thumb.style.display !== "none"
  );

  if (visibleThumbnails.length > 0) {
    const firstThumb = visibleThumbnails[0];
    mainImage.style.backgroundColor = firstThumb.dataset.shade;
  }
}

buttonElements.forEach((button) => {
  button.addEventListener("click", () => {
    const color = button.textContent.toLowerCase();
    filterImages(color);

    // Dropdown ki bhi value update karni padhegi UI consistency ke liye par zaruri nahi hai
    dropdown.value = color;
  });
});

dropdown.addEventListener("change", () => {
  const color = dropdown.value;
  filterImages(color);
});

// Event listeners for thumbnails
thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    // When clicking any thumbnail, change main image to that exact shade
    mainImage.style.backgroundColor = thumbnail.dataset.shade;
  });
});

filterImages("all");
// Initialize with all images visible
// thumbnails.forEach((thumbnail) => {
//   thumbnail.style.display = "flex";
// });

// Set main image to dark blue initially that is last blue shade
// mainImage.style.backgroundColor = "#2196F3";

// Set dropdown to "All" initially
// dropdown.value = "all";
