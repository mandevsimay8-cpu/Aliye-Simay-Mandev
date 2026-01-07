const v1 = document.getElementById("video1"); // kötü video
const v2 = document.getElementById("video2"); // güzel video
const kapa = document.getElementById("kapa"); // göz kapama
const ac = document.getElementById("ac");     // göz açma

let aktifVideo = v2; // başlangıçta güzel video
v2.classList.add("active");
v2.play();

// Geçiş videoları başlangıçta gizli
kapa.style.display = "none";
ac.style.display = "none";

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    let currentTime = aktifVideo.currentTime;
    aktifVideo.pause();
    aktifVideo.classList.remove("active");

    if (aktifVideo === v2) {
      // Güzel → Kötü geçiş (önce kapama videosu)
      kapa.style.display = "block";
      kapa.classList.add("active");
      kapa.play();

      kapa.onended = () => {
        kapa.classList.remove("active");
        kapa.style.display = "none";

        aktifVideo = v1;
        aktifVideo.currentTime = currentTime;
        aktifVideo.classList.add("active");
        aktifVideo.play();
        document.body.style.backgroundColor = "#8B0000"; // koyu kırmızı
      };
    } else {
      // Kötü → Güzel geçiş (önce açma videosu)
      ac.style.display = "block";
      ac.classList.add("active");
      ac.play();

      ac.onended = () => {
        ac.classList.remove("active");
        ac.style.display = "none";

        aktifVideo = v2;
        aktifVideo.currentTime = currentTime;
        aktifVideo.classList.add("active");
        aktifVideo.play();
        document.body.style.backgroundColor = "#FFD6E7"; // pastel renk
      };
    }
  }
});