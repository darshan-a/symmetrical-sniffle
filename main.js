const myImage = document.querySelector("img");
myImage.addEventListener("click", () => {
	const mySrc = myImage.getAttribute("src");
	if (mySrc === "image/Goku.jpg") {
		myImage.setAttribute("src","image/June - After Party [Original] (5120x2880).jpg");
	} else {
		myImage.setAttribute("src", "image/Goku.jpg");
	}
});
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
	setUserName();
  } else {
	localStorage.setItem("name", myName);
	myHeading.textContent = ` Trust yourself, ${myName}`;
  }
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Trust yourself, ${storedName}`;
}
myButton.addEventListener("click", () => {
  setUserName();
});