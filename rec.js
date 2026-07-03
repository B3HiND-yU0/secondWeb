function toggleFAQ() {
    const faq = document.getElementById("faqContent");

    if (faq.style.display === "none") {
        faq.style.display = "block";
    } else {
        faq.style.display = "none";
    }
}