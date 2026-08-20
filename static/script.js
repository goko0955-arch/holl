const search = document.getElementById("search");
const categories = document.querySelectorAll(".category");
const noResults = document.getElementById("no-results");

search.addEventListener("input", function() {

    const query = this.value
        .toLowerCase()
        .trim();

    let found = false;

    categories.forEach(category => {

        const works = category.querySelectorAll(".work");

        let categoryHasResults = false;

        works.forEach(work => {

            const name = work.dataset.name;

            if (name.includes(query)) {

                work.style.display = "flex";

                categoryHasResults = true;
                found = true;

            } else {

                work.style.display = "none";

            }

        });

        if (categoryHasResults || query === "") {

            category.style.display = "block";

        } else {

            category.style.display = "none";

        }

    });


    if (!found && query !== "") {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

});