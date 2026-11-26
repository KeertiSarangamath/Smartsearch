// SmartSearch AI - Paper Editor Interactions

document.addEventListener("DOMContentLoaded", function () {
    // Auto-adjust all paper-editor textareas
    const textareas = document.querySelectorAll("textarea.paper-editor, textarea.auto-resize");
    function adjustHeight(el) {
        el.style.height = "auto";
        el.style.height = (el.scrollHeight + 4) + "px";
    }

    textareas.forEach(function (textarea) {
        adjustHeight(textarea);
        textarea.addEventListener("input", function () {
            adjustHeight(this);
        });
    });
});
