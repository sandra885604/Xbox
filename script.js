const DEMO_EMAIL = "sd4591645@gmail.com";
const DEMO_PASSWORD = "david12";

const emailRegex =
  /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

const loginForm = document.getElementById("loginForm");

function showPage(pageId) {
  document.querySelectorAll(".panel").forEach(page => {
    page.classList.add("hidden");
  });

  document.getElementById(pageId).classList.remove("hidden");

}
// LOGIN
loginForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const message = document.getElementById("loginMessage");

  if (!emailRegex.test(email)) {
    message.textContent = "Enter a valid Gmail address.";
    return;
  }

  if (
    email.toLowerCase() !== DEMO_EMAIL.toLowerCase() ||
    password !== DEMO_PASSWORD
  ) {
    message.textContent = "Invalid login details.";
    return;
  }

  message.textContent = "Login Successful!";

  setTimeout(() => {
    showPage("contact-form");
  }, 1000);
});

// // IMAGE PREVIEW
// const imageInput = document.getElementById("imageInput");
// const preview = document.getElementById("preview");

// imageInput.addEventListener("change", function() {
//   const file = this.files[0];

//   if (!file) return;

//   if (!file.type.startsWith("image/")) {
//     alert("Please select an image.");
//     this.value = "";
//     return;
//   }

//   const imageURL = URL.createObjectURL(file);

//   preview.src = imageURL;
//   preview.classList.remove("hidden");
// });

// // DEMO SUBMISSION
// document.getElementById("submitDemo")
// .addEventListener("click", function() {

//   const pin = document.getElementById("demoPin").value.trim();

//   if (!imageInput.files[0]) {
//     alert("Please select a sample image.");
//     return;
//   }
// // REPLACE YOUR OLD PIN CHECK WITH THIS
// if (!/^DEMO-(?=.[A-Z])(?=.[0-9])[A-Z0-9]{25}$/.test(pin)) {
//   alert("Your demo code must contain both capital letters and numbers, with exactly 25 characters.");
//   return;
// }


//   showPage("loadingPage");

//   let seconds = 10;

//   const timer = document.getElementById("timer");

//   const countdown = setInterval(() => {

//     seconds--;

//     const minutes = Math.floor(seconds / 60);
//     const remainingSeconds = seconds % 60;

//     timer.textContent =
//       String(minutes).padStart(2, "0") + ":" +
//       String(remainingSeconds).padStart(2, "0");

//     if (seconds <= 0) {
//       clearInterval(countdown);
//       showPage("successPage");
//     }

//   }, 1000);
// });


// const imageInput = document.getElementById("imageInput");
// const preview = document.getElementById("preview");
// const pinInput = document.getElementById("demoPin");
  const submitButton = document.getElementById("submitDemo");

// // IMAGE PREVIEW
// imageInput.addEventListener("change", function () {
//   const file = this.files[0];

//   if (!file) return;

//   if (!file.type.startsWith("image/")) {
//     alert("Please select a valid image.");
//     this.value = "";
//     return;
//   }

//   preview.src = URL.createObjectURL(file);
//   preview.classList.remove("hidden");
// });

// // DEMO REFERENCE VALIDATION
//   function validateDemoCode() {
//     const code = pinInput.value.trim();

//     if (!/^[A-Z0-9]{25}$/.test(code)) {
//       alert(
//         "Enter exactly 25 characters using capital letters and numbers."
//       );
//       return false;
//     }

//     if (!/[A-Z]/.test(code) || !/[0-9]/.test(code)) {
//       alert("Both capital letters and numbers are compulsory.");
//       return false;
//     }

//     return true;
//   }

// SUBMISSION
submitButton.addEventListener("click", function () {

  let seconds = 600;

 const timer = document.getElementById("timer");

 timer.textContent = "10:00";

 const countdown = setInterval(function () {

    seconds--;

    let minutes = Math.floor(seconds / 60);
    let remaining = seconds % 60;

    timer.textContent = 
        minutes + ":" + String(remaining).padStart(2, "0");

    if (seconds <= 0) {
        clearInterval(countdown);
        timer.textContent = "00:00";
        showPage("successPage");
    }

}, 1000);

});
