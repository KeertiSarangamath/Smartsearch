// SmartSearch AI - Premium SaaS UI Interaction Script

document.addEventListener("DOMContentLoaded", function () {
    // 1. Auto-dismiss Toasts after 6 seconds
    const toastElements = document.querySelectorAll(".toast-custom");
    toastElements.forEach(function (toast) {
        setTimeout(function () {
            toast.style.opacity = "0";
            toast.style.transform = "translateX(20px)";
            toast.style.transition = "all 250ms ease";
            setTimeout(function () {
                toast.remove();
            }, 250);
        }, 6000);
    });

    // 2. Generator Form: Full-screen Loading Overlay & Rotating Status
    const generatorForm = document.querySelector("#generatorForm, form[action*='generator']");
    const loadingOverlay = document.getElementById("loadingOverlay");
    const loadingStatusText = document.getElementById("loadingStatusText");

    if (generatorForm && loadingOverlay) {
        generatorForm.addEventListener("submit", function () {
            const submitBtn = generatorForm.querySelector("button[type='submit']");
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Initializing Search...';
            }

            loadingOverlay.classList.add("active");

            const statusMessages = [
                "Searching OpenAlex academic database...",
                "Retrieving peer-reviewed papers and abstracts...",
                "Structuring literature context with citations...",
                "Synthesizing sections with Gemini AI...",
                "Drafting methodology, analysis, and conclusions...",
                "Formatting IEEE/APA citations and finalized draft..."
            ];

            let messageIndex = 0;
            if (loadingStatusText) {
                loadingStatusText.textContent = statusMessages[0];
                setInterval(function () {
                    messageIndex = (messageIndex + 1) % statusMessages.length;
                    loadingStatusText.style.opacity = "0";
                    setTimeout(function () {
                        loadingStatusText.textContent = statusMessages[messageIndex];
                        loadingStatusText.style.opacity = "1";
                    }, 150);
                }, 3000);
            }
        });
    }

    // 3. Auto-resize Textareas for Paper Editor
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

    // 4. Section Save & Regenerate Button Loading State
    const actionForms = document.querySelectorAll("form[action*='save'], form[action*='regenerate']");
    actionForms.forEach(function (form) {
        form.addEventListener("submit", function () {
            const btn = form.querySelector("button[type='submit']");
            if (btn && !btn.disabled) {
                const originalHtml = btn.innerHTML;
                btn.disabled = true;
                btn.innerHTML = '<span class="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span> Processing...';
                // Fallback in case of navigation cancel
                setTimeout(function () {
                    btn.disabled = false;
                    btn.innerHTML = originalHtml;
                }, 15000);
            }
        });
    });
});
