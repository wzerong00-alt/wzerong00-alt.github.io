(function () {
  let currentPage = 1;
  const itemsPerPage = 5;

  function getElements() {
    return {
      yearButtons: document.querySelectorAll(".pub-filter .year"),
      publications: Array.from(document.querySelectorAll(".publication")),
      input: document.getElementById("pubSearchInput"),
      prevBtn: document.getElementById("prevPage"),
      nextBtn: document.getElementById("nextPage"),
      pageInfo: document.getElementById("pageInfo")
    };
  }

  function renderPublications() {
    const {
      publications,
      input,
      prevBtn,
      nextBtn,
      pageInfo
    } = getElements();

    if (!publications.length || !input) return;

    const activeBtn = document.querySelector(".pub-filter .year.active");
    const activeYear = activeBtn ? activeBtn.dataset.year : "All";
    const term = input.value.toLowerCase();

    const filtered = publications.filter(pub => {
      const matchYear = activeYear === "All" || pub.dataset.year === activeYear;
      const matchSearch = pub.textContent.toLowerCase().includes(term);
      return matchYear && matchSearch;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;

    publications.forEach(pub => {
      pub.style.display = "none";
    });

    filtered
      .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
      .forEach(pub => {
        pub.style.display = "block";
      });

    if (pageInfo) pageInfo.textContent = `${currentPage} / ${totalPages}`;
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages;
  }

  document.addEventListener("click", function (e) {
    if (e.target.matches(".pub-filter .year")) {
      document.querySelectorAll(".pub-filter .year").forEach(btn => {
        btn.classList.remove("active");
      });

      e.target.classList.add("active");
      currentPage = 1;
      renderPublications();
    }

    if (e.target.matches("#prevPage")) {
      if (currentPage > 1) {
        currentPage--;
        renderPublications();
      }
    }

    if (e.target.matches("#nextPage")) {
      currentPage++;
      renderPublications();
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target.matches("#pubSearchInput")) {
      currentPage = 1;
      renderPublications();
    }
  });

  document.addEventListener("DOMContentLoaded", renderPublications);
  document.addEventListener("pjax:complete", renderPublications);
  document.addEventListener("pjax:end", renderPublications);
})();