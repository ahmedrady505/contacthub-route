// ----------------------------
// get the element from html
// ----------------------------

// save btn
var save_btn = document.getElementById("save_btn");
// form

// get inputs
var photo_container = document.querySelector(".profile-preview");
var contact_photo = document.getElementById("contactPhoto");
var full_name = document.getElementById("fullName");
var phone_number = document.getElementById("phoneNumber");
var email_address = document.getElementById("emailAddress");
var address = document.getElementById("address");
var contact_group = document.getElementById("contactGroup");
var is_favorite_contact = document.getElementById("favoriteContact");
var is_emergency_contact = document.getElementById("emergencyContact");
var contact_notes = document.getElementById("contactNotes");

// containers
var contacts_row = document.getElementById("contacts_row");
var contacts_fv_type = document.getElementById("fav_type");
var contacts_em_type = document.getElementById("em_type");

// regex pattern
var full_name_regex = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;
var phone_number_regex = /^01[0125]\d{8}$/;
var email_address_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// gradiant colors
var gradients = [
  "linear-gradient(135deg, #2563eb, #7c3aed)",
  "linear-gradient(135deg, #06b6d4, #2563eb)",
  "linear-gradient(135deg, #f97316, #ef4444)",
  "linear-gradient(135deg, #10b981, #06b6d4)",
  "linear-gradient(135deg, #ec4899, #8b5cf6)",
  "linear-gradient(135deg, #f59e0b, #f43f5e)",
];
//placeholder catch
var contacts_place_holder = document.getElementById("contacts_place_holder");
var favorites_place_holder = document.getElementById("favorites_place_holder");
var emergency_place_holder = document.getElementById("emergency_place_holder");

// edite_state
var edite_index = null;

//search input
var search_input = document.getElementById("search-input");

var fav_placeholder = `


                      <div
                        id="favorites_place_holder"
                        class="contacts-place-holder d-flex flex-column align-items-center text-center"
                      >
                        <div class="icon">
                          <i class="fa-regular fa-star fs-2"></i>
                        </div>

                        <div class="content">
                          <h5>No favorites yet</h5>
                          <p>
                            Add contacts to your favorites to see them here.
                          </p>
                        </div>
                      </div>



`;
var em_placeholder = `


                          <div
                        id="emergency_place_holder"
                        class="contacts-place-holder d-flex flex-column align-items-center text-center"
                      >
                        <div class="icon">
                          <i class="fa-solid fa-heart-pulse fs-2"></i>
                        </div>

                        <div class="content">
                          <h5>No emergency contacts yet</h5>
                          <p>Add emergency contacts to see them here.</p>
                        </div>
                      </div>



`;

save_btn.addEventListener("click", save_data);
contact_photo.addEventListener("input", function (e) {
  var file = e.target.files[0];
  if (file) {
    photo_container.innerHTML = `
    
      <img class="h-100 w-100 object-fit-cover" src="./asset/images/${file.name}" alt="">
    
    `;
  } else {
    photo_container.innerHTML = `
    
    <i class="fa-solid fa-user"></i>
    `;
  }
});
search_input.addEventListener("input", function (e) {
  var search_value = e.target.value.trim().toLowerCase();

  var cards = document.querySelectorAll(".contact-card");

  for (var i = 0; i < cards.length; i++) {
    var card_text = cards[i].innerText.toLowerCase();

    if (card_text.includes(search_value)) {
      cards[i].classList.remove("d-none");
    } else {
      cards[i].classList.add("d-none");
    }
  }
});
var contact_list = JSON.parse(localStorage.getItem("contact")) || [];
display();

function save_data() {
  if (check_validation()) {
    var selected_photo;

    if (contact_photo.files[0]) {
      selected_photo = "./asset/images/" + contact_photo.files[0].name;
    } else if (edite_index !== null) {
      // الاحتفاظ بالصورة القديمة أثناء التعديل
      selected_photo = contact_list[edite_index].contact_photo;
    } else {
      selected_photo = null;
    }

    var contact_item = {
      contact_photo: selected_photo,
      full_name: full_name.value,
      phone_number: phone_number.value,
      email_address: email_address.value,
      address: address.value,
      contact_group: contact_group.value,
      is_favorite_contact: is_favorite_contact.checked,
      is_emergency_contact: is_emergency_contact.checked,
      contact_notes: contact_notes.value,
    };

    var alert_title;
    var alert_text;

    if (edite_index === null) {
      // إضافة عنصر جديد
      contact_list.push(contact_item);

      alert_title = "Contact added!";
      alert_text = "The contact was saved successfully.";
    } else {
      // تعديل العنصر الحالي
      contact_list[edite_index] = contact_item;

      alert_title = "Contact updated!";
      alert_text = "The contact was updated successfully.";
    }

    // حفظ البيانات مرة واحدة بعد الإضافة أو التعديل
    localStorage.setItem("contact", JSON.stringify(contact_list));

    // الرجوع لوضع الإضافة
    edite_index = null;
    save_btn.innerText = "Save Contact";

    clear_input();
    close_form();
    display();

    Swal.fire({
      title: alert_title,
      text: alert_text,
      icon: "success",
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
  } else {
    show_error_msg();
  }
}
function show_error_msg() {
  var name_error = document.getElementById("nameError");
  var phone_error = document.getElementById("phoneError");
  var email_error = document.getElementById("emailError");
  var group_error = document.getElementById("groupError");

  if (full_name_regex.test(full_name.value)) {
    console.log("valid name");
    name_error.classList.add("d-none");
    name_error.classList.remove("d-block");
  } else {
    name_error.classList.add("d-block");
    name_error.classList.remove("d-none");
  }
  if (phone_number_regex.test(phone_number.value)) {
    console.log("valid phone");
    phone_error.classList.add("d-none");
    phone_error.classList.remove("d-block");
  } else {
    phone_error.classList.add("d-block");
    phone_error.classList.remove("d-none");
  }
  if (email_address_regex.test(email_address.value)) {
    console.log("valid email");
    email_error.classList.add("d-none");
    email_error.classList.remove("d-block");
  } else {
    email_error.classList.add("d-block");
    email_error.classList.remove("d-none");
  }
  if (contact_group.value) {
    group_error.classList.add("d-none");
    group_error.classList.remove("d-block");
  } else {
    group_error.classList.add("d-block");
    group_error.classList.remove("d-none");
  }
}
function check_validation() {
  if (
    full_name_regex.test(full_name.value) &&
    phone_number_regex.test(phone_number.value) &&
    email_address_regex.test(email_address.value) &&
    contact_group.value
  ) {
    return true;
  } else {
    return false;
  }
}
function clear_input() {
  contact_photo.value = null;
  full_name.value = null;
  phone_number.value = null;
  email_address.value = null;
  address.value = null;
  contact_group.value = null;
  is_favorite_contact.checked = null;
  is_emergency_contact.checked = null;
  contact_notes.value = null;
  photo_container.innerHTML = `
    
    <i class="fa-solid fa-user"></i>
    `;
}
function close_form() {
  document.activeElement.blur();
  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("staticBackdrop"),
  ).hide();
}
function display() {
  var box = "";

  for (var i = 0; i < contact_list.length; i++) {
    var contact = contact_list[i];

    var em_logo = "";
    var em_badge = "";
    var fv_logo = "";
    var address = "";
    var email = "";
    var image = "";
    var image_style = "";

    var em_btn = `
      <div class="icon emergency" onclick="toggle_emergency(${i})">
        <i class="fa-regular fa-heart"></i>
      </div>
    `;

    var fv_btn = `
      <div class="icon favorites" onclick="toggle_favorite(${i})">
        <i class="fa-regular fa-star"></i>
      </div>
    `;

    if (contact.is_emergency_contact) {
      em_logo = `
        <div class="favorites-icon icon">
          <i class="fa-solid fa-heart-pulse"></i>
        </div>
      `;

      em_btn = `
        <div id="emergency_btn" class="icon emergency active"onclick="toggle_emergency(${i})">
          <i class="fa-solid fa-heart"></i>
        </div>
      `;
      em_badge = `
        <div class="emergency d-flex align-items-center gap-1">
          <div class="icon">
            <i class="fa-solid fa-heart-pulse"></i>
          </div>

          <div class="text">Emergency</div>
        </div>
      `;
    }

    if (contact.is_favorite_contact) {
      fv_logo = `
        <div class="emergency-icon icon">
          <i class="fa-solid fa-star"></i>
        </div>
      `;

      fv_btn = `
        <div id="favorites_btn" class="icon favorites active" onclick="toggle_favorite(${i})">
          <i class="fa-solid fa-star"></i>
        </div>
      `;
    }

    if (contact.address) {
      address = `
        <div class="more-data">
          <div class="icon location">
            <i class="fa-solid fa-location-dot"></i>
          </div>

          <div class="value">${contact.address}</div>
        </div>
      `;
    }

    if (contact.email_address) {
      email = `
        <div class="more-data">
          <div class="icon email">
            <i class="fa-solid fa-envelope"></i>
          </div>

          <div class="value">${contact.email_address}</div>
        </div>
      `;
    }

    // تجهيز الصورة أو الحروف فقط
    if (contact.contact_photo) {
      image = `
        <img
          src="${contact.contact_photo}"
          alt="${contact.full_name}"
          width="50"
          height="50"
        />
      `;

      image_style = "";
    } else {
      image = `
        <div class="letters">
          ${get_first_chr(contact.full_name)}
        </div>
      `;

      image_style = `
        background: ${get_gradient(contact.full_name)};
      `;
    }

    // إنشاء الكارت في الحالتين
    var item = `
      <div class="col contact-card">
        <div class="inner card">
          <div class="card-body">
            <div class="head d-flex gap-3">
              <div class="image" style="${image_style}">
                ${image}
                ${fv_logo}
                ${em_logo}
              </div>

              <div class="main-info">
                <div class="name">
                  <h3>${contact.full_name}</h3>
                </div>

                <div class="phone">
                  <div class="icon">
                    <i class="fa-solid fa-phone"></i>
                  </div>

                  <p>${contact.phone_number}</p>
                </div>
              </div>
            </div>

            ${email}
            ${address}

            <div class="contact-badges mt-2 d-flex align-items-center gap-2">
              <div class="type ${contact.contact_group}">
                ${contact.contact_group}
              </div>

              ${em_badge}
            </div>
          </div>

          <div
            class="card-footer d-flex justify-content-between align-items-center"
          >
            <div class="personal-data d-flex gap-2">
              <div class="icon phone">
                <a href="tel:${contact.phone_number}">
                  <i class="fa-solid fa-phone"></i>
                </a>
              </div>

              ${
                contact.email_address
                  ? `
                    <div class="icon email">
                      <a href="mailto:${contact.email_address}">
                        <i class="fa-solid fa-envelope"></i>
                      </a>
                    </div>
                  `
                  : ""
              }
            </div>

            <div class="card-actions d-flex gap-2">
              ${fv_btn}
              ${em_btn}

              <div class="icon edite" onclick="edite_contact(${i})">
                <i class="fa-solid fa-pen"></i>
              </div>

              <div class="icon delete" onclick="delete_contact(${i})">
                <i class="fa-solid fa-trash"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    box += item;
  }

  contacts_row.innerHTML = box;
  display_types();
  view_placeholder();
  display_static();
}
function display_types() {
  var fv_box = "";
  var em_box = "";

  for (var i = 0; i < contact_list.length; i++) {
    var item = contact_list[i];
    var image = "";
    var image_style = "";

    if (item.contact_photo) {
      image = `
        <img
          src="${item.contact_photo}"
          alt="${item.full_name}"
          width="50"
          height="50"
        />
      `;
    } else {
      image = `
        <div class="letters">
          ${get_first_chr(item.full_name)}
        </div>
      `;

      image_style = `background: ${get_gradient(item.full_name)};`;
    }

    var card = `
      <div class="item d-flex justify-content-between align-items-center">
        <div class="data d-flex align-items-center gap-3">
          
          <div class="image" style="${image_style}">
            ${image}
          </div>

          <div class="info">
            <h4>${item.full_name}</h4>
            <p>${item.phone_number}</p>
          </div>
        </div>

        <div class="phone-btn">
          <a
            class="phone-icon"
            href="tel:${item.phone_number}"
            aria-label="Call ${item.full_name}"
          >
            <i class="fa-solid fa-phone"></i>
          </a>
        </div>
      </div>
    `;

    if (item.is_favorite_contact) {
      fv_box += card;
    }

    if (item.is_emergency_contact) {
      em_box += card;
    }
  }

  // Favorites
  if (fv_box === "") {
    contacts_fv_type.innerHTML = fav_placeholder;
  } else {
    contacts_fv_type.innerHTML = fv_box;
  }

  // Emergency
  if (em_box === "") {
    contacts_em_type.innerHTML = em_placeholder;
  } else {
    contacts_em_type.innerHTML = em_box;
  }
}
function get_first_chr(name) {
  var chars = name.trim().split(" ");

  if (chars.length === 1) {
    return chars[0][0].toUpperCase();
  }

  return (chars[0][0] + chars[1][0]).toUpperCase();
}

function get_gradient(name) {
  var letters = get_first_chr(name);

  var first_letter_order = letters[0].charCodeAt(0) - 64;
  var second_letter_order = letters[1]
    ? letters[1].charCodeAt(0) - 64
    : first_letter_order;

  var gradient_index =
    (first_letter_order + second_letter_order) % gradients.length;

  return gradients[gradient_index];
}
function view_placeholder() {
  if (contact_list.length === 0) {
    contacts_place_holder.classList.remove("d-none");
    contacts_place_holder.classList.add("d-flex");
  } else {
    contacts_place_holder.classList.add("d-none");
    contacts_place_holder.classList.remove("d-flex");
  }
}
function display_static() {
  var total_count = document.getElementById("total-count");
  var fav_count = document.getElementById("favorites-count");
  var em_count = document.getElementById("emergency-count");

  var favorites = 0;
  var emergency = 0;

  for (var i = 0; i < contact_list.length; i++) {
    if (contact_list[i].is_favorite_contact) {
      favorites++;
    }

    if (contact_list[i].is_emergency_contact) {
      emergency++;
    }
  }

  total_count.innerText = contact_list.length;
  fav_count.innerText = favorites;
  em_count.innerText = emergency;
  document.getElementById("t-count").innerText = contact_list.length;
}

function toggle_emergency(i) {
  contact_list[i].is_emergency_contact = !contact_list[i].is_emergency_contact;
  display();
}
function toggle_favorite(i) {
  contact_list[i].is_favorite_contact = !contact_list[i].is_favorite_contact;
  display();
}
function edite_contact(index) {
  edite_index = index;

  var item = contact_list[index];

  full_name.value = item.full_name;
  phone_number.value = item.phone_number;
  email_address.value = item.email_address || "";
  address.value = item.address || "";
  contact_group.value = item.contact_group;
  is_favorite_contact.checked = item.is_favorite_contact;
  is_emergency_contact.checked = item.is_emergency_contact;
  contact_notes.value = item.contact_notes || "";

  contact_photo.value = "";

  save_btn.innerText = "Update Contact";

  var modal_element = document.getElementById("staticBackdrop");

  bootstrap.Modal.getOrCreateInstance(modal_element).show();
}

function delete_contact(index) {
  Swal.fire({
    title: "Delete contact?",
    text: "You will not be able to restore this contact.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete",
    cancelButtonText: "Cancel",
  }).then(function (result) {
    if (result.isConfirmed) {
      // حذف العنصر من الـarray
      contact_list.splice(index, 1);

      // تحديث Local Storage
      localStorage.setItem("contact", JSON.stringify(contact_list));

      // إعادة عرض البيانات والإحصائيات
      display();

      Swal.fire({
        title: "Contact deleted!",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
      });
    }
  });
}
