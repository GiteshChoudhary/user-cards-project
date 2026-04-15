let form = document.querySelector("#userForm");
let username = document.querySelector("#name");
let roll = document.querySelector("#roll");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");

const userManager = {
  users: [],

  init: function () {
    form.addEventListener("submit", this.submitForm.bind(this));
  },

  submitForm: function (e) {
    e.preventDefault();
    this.addUser();
  },

  addUser: function () {
    this.users.push({
      username: username.value,
      roll: roll.value,
      bio: bio.value,
      photo: photo.value,
    });

    console.log(this.users);
    form.reset();
    this.renderUi();
  },

  renderUi: function () {
    const container = document.querySelector(".users");
    container.innerHTML = "";

    this.users.forEach(function (user) {
      const card = document.createElement("div");
      card.classList.add("card");

      // Image
      const img = document.createElement("img");
      img.src = user.photo || "https://via.placeholder.com/80";

      // Name
      const name = document.createElement("h3");
      name.textContent = user.username;

      // Role
      const role = document.createElement("h4");
      role.textContent = user.roll;

      // Bio
      const bioText = document.createElement("p");
      bioText.textContent = user.bio;

      // Append
      card.appendChild(img);
      card.appendChild(name);
      card.appendChild(role);
      card.appendChild(bioText);

      container.appendChild(card);
    });
  },
};

userManager.init();















