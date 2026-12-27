// Adds a "Copy" button to every code block.
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#main-content pre").forEach(pre => {
    // Blocks with line numbers in a table have two <pre>s; wrap the whole table once.
    const target = pre.closest(".highlight") || pre;
    if (target.parentElement.classList.contains("code-block")) return;

    const wrapper = document.createElement("div");
    wrapper.className = "code-block";
    target.replaceWith(wrapper);
    wrapper.append(target);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code";
    button.textContent = "Copy";
    button.addEventListener("click", async () => {
      const blocks = target.querySelectorAll("code");
      const code = blocks[blocks.length - 1].cloneNode(true);
      code.querySelectorAll(".ln").forEach(n => n.remove());
      try {
        await navigator.clipboard.writeText(code.textContent.replace(/\n$/, ""));
        button.textContent = "Copied";
      } catch {
        button.textContent = "Failed";
      }
      setTimeout(() => (button.textContent = "Copy"), 1500);
    });
    wrapper.append(button);
  });
});
