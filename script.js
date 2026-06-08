// Buat angka acak
let numbers = [1, 2, 3, 4, 5];
numbers.sort(() => Math.random() - 0.5); // acak urutan

let gameArea = document.getElementById("game-area");

// Fungsi untuk menampilkan angka
function renderNumbers() {
  gameArea.innerHTML = "";
  numbers.forEach((num, index) => {
    let div = document.createElement("div");
    div.className = "number";
    div.textContent = num;
    div.draggable = true;

    // Event drag
    div.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("index", index);
    });

    div.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    div.addEventListener("drop", (e) => {
      let fromIndex = e.dataTransfer.getData("index");
      let toIndex = index;
      [numbers[fromIndex], numbers[toIndex]] = [numbers[toIndex], numbers[fromIndex]];
      renderNumbers();
    });

    gameArea.appendChild(div);
  });
}

renderNumbers();

// Tombol cek urutan
document.getElementById("checkBtn").addEventListener("click", () => {
  let sorted = [...numbers].sort((a, b) => a - b);
  let result = document.getElementById("result");
  if (JSON.stringify(numbers) === JSON.stringify(sorted)) {
    result.textContent = "🎉 Benar! Angka sudah terurut.";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Masih salah, coba lagi!";
    result.style.color = "red";
  }
});
