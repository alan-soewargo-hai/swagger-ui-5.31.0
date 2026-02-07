window.onload = function() {
  //<editor-fold desc="Changeable Configuration Block">

  // the following lines will be replaced by docker/configurator, when it runs in a docker-container
  window.ui = SwaggerUIBundle({
    url: "specs/backend.yaml",
    dom_id: '#swagger-ui',
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout"
  });

  //</editor-fold>

  // Inject "Load from file" button (works without rebuilding dist)
  function injectLoadFromFileButton() {
    var wrapper = document.querySelector(".download-url-wrapper");
    if (!wrapper || document.getElementById("load-from-file-btn")) return;

    var fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".yaml,.yml,.json,application/json,application/yaml,application/x-yaml,text/yaml,text/x-yaml";
    fileInput.style.display = "none";
    fileInput.addEventListener("change", function(e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function(ev) {
        var contents = ev.target && ev.target.result;
        if (typeof contents === "string" && window.ui && window.ui.specActions) {
          window.ui.specActions.updateUrl("");
          window.ui.specActions.updateLoadingStatus("success");
          window.ui.specActions.updateSpec(contents);
        }
      };
      reader.onerror = function() { console.error("Failed to read file"); };
      reader.readAsText(file, "UTF-8");
      e.target.value = "";
    });

    var btn = document.createElement("button");
    btn.id = "load-from-file-btn";
    btn.type = "button";
    btn.className = "download-url-button load-from-file-button";
    btn.textContent = "Load from file";
    btn.style.marginLeft = "10px";
    btn.style.borderRadius = "4px";
    btn.addEventListener("click", function() { fileInput.click(); });

    wrapper.appendChild(fileInput);
    wrapper.appendChild(btn);
  }

  setTimeout(injectLoadFromFileButton, 100);
  setTimeout(injectLoadFromFileButton, 500);
};
