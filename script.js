// Highlight the current page link in the top navbar
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// Copy button on index.html code block
const copyBtn = document.getElementById("copy-btn");
const codeSnippet = document.getElementById("code-snippet");

if (copyBtn && codeSnippet) {
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(codeSnippet.innerText).then(() => {
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1500);
    });
  });
}