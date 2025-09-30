document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault(); //lệnh chặn action, chặn sự kiện submit gây ra reset trang
  let name = document.querySelector("#name").value.trim();
  let item = {
    id: new Date().toISOString(),
    name,
  };
  // lưu item vào local storage
  addItemToLS(item);
  //
  addItemToUI(item);
});
const getList = () => {
  return JSON.parse(localStorage.getItem("list")) || [];
  // lên ls để lấy chuỗi nếu t nhận về là chuỗi thì t trả ra chuỗi kh thì ra mảng rỗng
  // nếu là null thì tức là false mà || là đi kiếm true sẽ trả ra mảng rỗng
};
const addItemToLS = (item) => {
  let list = getList();
  list.push(item);
  localStorage.setItem("list", JSON.stringify(list));
};

//add item to ui(item): nhận vào item và render lên giao diện
const addItemToUI = ({ id, name }) => {
  const newCard = document.createElement("div");
  newCard.className =
    "card d-flex flex-row justify-content-between align-items-center mt-3 p-3";
  newCard.innerHTML = `<span>${name}</span>
                <button type="button" class="btn btn-danger btn-remove" data-id="${id}">Remove</button>`;
  document.querySelector("#list").appendChild(newCard);
};
// init render lại các item trong list lên ui
const init = () => {
  let list = getList();
  list.forEach((value) => {
    addItemToUI(value);
  });
};

document.addEventListener("DOMContentLoaded", (event) => {
  init();
});
// removeItemFromLs(itemID)
const removeItemFromLs = (itemId) => {
  let list = getList();
  let index = list.findIndex((item) => item.id == itemId);
  list.splice(index, 1);
  localStorage.setItem("list", JSON.stringify(list));
};
// sự kiện xoá
document.querySelector("#list").addEventListener("click", (event) => {
  if (event.target.classList.contains("btn-remove")) {
    let name = event.target.previousElementSibling.innerHTML;
    let isConfirmed = confirm(`Mày có chắc là sẽ kh ${name} nữa kh`);
    if (isConfirmed) {
      let card = event.target.parentElement;
      card.remove();
      removeItemFromLs(event.target.dataset.id);
    }
  }
});

// sự kiện xoá tất cả
document.querySelector("#btn-remove-all").addEventListener("click", (event) => {
  let name = event.target.previousElementSibling.innerHTML;
  let isConfirmed = confirm(`Mày có chắc là sẽ kh làm j nữa kh`);
  if (isConfirmed) {
    document.querySelector("#list").innerHTML = ""; //xoá ui
    localStorage.removeItem("list"); //xoá  ls
  }
});
document.querySelector("#filter").addEventListener("keyup", (event) => {
  const valueInput = event.target.value;
  let list = getList();
  list = list.filter((item) => item.name.includes(valueInput));
  // xoá danh sách hiện có và render danh sách đã filter
  document.querySelector("#list").innerHTML = "";
  list.forEach((item) => {
    addItemToUI(item);
  });
});
// filter
