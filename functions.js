function some(box) {
  const b = Object.keys(box);

  for (const key in box) {
    console.log(box[key]);
    console.log(box.key);
    console.log("key =", key);
  }
}

some({
  amin: "twenty one",
  birth: "2005",
});

// Exercise: Dynamic Property Access

// Given the following array of color objects:

const colors = [
  { name: "red", hex: "#FF0000" },
  { name: "green", hex: "#00FF00" },
  { name: "blue", hex: "#0000FF" },
  { name: "yellow", hex: "#FFFF00" },
  { name: "cyan", hex: "#00FFFF" },
  { name: "magenta", hex: "#FF00FF" },
  { name: "black", hex: "#000000" },
  { name: "white", hex: "#FFFFFF" },
  { name: "orange", hex: "#FFA500" },
  { name: "purple", hex: "#800080" },
];
// Write a function that takes two parameters:

// A color object (one item from the colors array)
// A string variable holding the name of a property (for example, "hex" or "name")
// The function should display the value of that property from the object.

function colorToHexa(mappingColors, color) {
  // where is the object which stores my color?

  const idx = mappingColors.findIndex(function (colorElement) {
    return colorElement.name.toLowerCase() === color.toLowerCase();
  });

  const matchedColorObj = mappingColors[idx];

  // retun the hexadecimal corresponding value

  return console.log(matchedColorObj.hex);
}

colorToHexa(colors, "red");
colorToHexa(colors, "blue");
colorToHexa(colors, "yellow");
colorToHexa(colors, "white");
colorToHexa(colors, "black");
