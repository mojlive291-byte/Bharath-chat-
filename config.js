// Replace the value below with the direct APK URL after uploading BharathChat.apk.
const APK_DOWNLOAD_URL = "";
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
    alert("APK link is not connected yet. Website owner: add the APK download URL in config.js.");
  });
  mainButton.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("download").scrollIntoView({behavior:"smooth"});
  });
}
