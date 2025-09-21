// Expresión regular para eliminar <script>...</script>
function removeScripts(html) {
    return html.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
  }
  
  document.getElementById("cleanBtn").addEventListener("click", () => {
    const input = document.getElementById("inputHtml").value;
    const output = removeScripts(input);
    document.getElementById("outputHtml").textContent = output;
  });
  