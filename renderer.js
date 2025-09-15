document.getElementById("summariseBtn").onclick = async () => {
  const text = document.getElementById("inputText").value;
  const resultDiv = document.getElementById("result");
  resultDiv.textContent = "Please wait...";
  try {
    const summary = await window.api.summarise(text);
    resultDiv.textContent = summary;
  } catch (e) {
    resultDiv.textContent = "Error: " + e.message;
  }
};
