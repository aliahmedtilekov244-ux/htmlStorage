function saveText() {
  const text = "Салам, бул localStorage тегдеги маалымат!";
  localStorage.setItem("myData", text);
  alert("Маалымат сакталды!");
}

function showText() {
  const text = localStorage.getItem("myData");
  if (text) {
    const newTag = document.createElement("p");
    newTag.textContent = text;
    const box = document.getElementById("box");

    box.innerHTML = ""; 
    box.appendChild(newTag);
  } else {
    alert("LocalStorageто маалымат жок!");
  }
}

document.getElementById("Btn").addEventListener("click", saveText);
document.getElementById("showBtn").addEventListener("click", showText);