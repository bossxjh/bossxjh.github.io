const citations = JSON.parse(document.getElementById("records").textContent);
const bib = document.getElementById("bib");
const source = document.getElementById("citation");
const statusLine = document.getElementById("msg");
for (const btn of document.querySelectorAll("button[data-cite]")) {
  btn.addEventListener("click", () => {
    source.textContent = citations[btn.dataset.cite];
    statusLine.textContent = "";
    bib.showModal();
  });
}
document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(source.textContent);
    statusLine.textContent = "Copied to clipboard.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(source);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusLine.textContent = "Citation selected. Press Ctrl+C or ⌘C to copy.";
  }
});
