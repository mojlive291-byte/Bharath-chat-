// Bharath Chat Official APK Download Link
const APK_DOWNLOAD_URL = "https://github.com/mojlive291-byte/Bharath-chat-/releases/download/v1.0.0/BharathChat.apk";

document.getElementById("year").textContent = new Date().getFullYear();

const apkLink = document.getElementById("apk-link");
const mainButton = document.getElementById("download-button");
const note = document.getElementById("download-note");

if (APK_DOWNLOAD_URL && APK_DOWNLOAD_URL.startsWith("https://")) {
  apkLink.href = APK_DOWNLOAD_URL;
  apkLink.download = "";

  mainButton.href = APK_DOWNLOAD_URL;

  note.textContent = "Official Bharath Chat APK download.";
} else {
  apkLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("APK download link is not available yet.");
  });

  mainButton.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("download").scrollIntoView({
      behavior: "smooth"
    });
  });
}
