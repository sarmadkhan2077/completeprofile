const questions = document.querySelectorAll(".faq-question");

questions.forEach(q => {
  q.addEventListener("click", () => {
    // Close all answers first
    document.querySelectorAll(".faq-answer").forEach(ans => ans.style.display = "none");

    // Toggle this one
    const answer = q.nextElementSibling;
    answer.style.display = "block";
  });
});
