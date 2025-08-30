
        const selectAll = document.getElementById("selectAll");
        const categoryCheckboxes = document.querySelectorAll(".category-checkbox");
        const itemCheckboxes = document.querySelectorAll(".item-checkbox");
        const fruits = document.querySelectorAll(".fruit");
        const vegetables = document.querySelectorAll(".vegetable");


        selectAll.addEventListener("change", (e) => {
            const checked = e.target.checked;
            categoryCheckboxes.forEach(cb => cb.checked = checked);
            itemCheckboxes.forEach(cb => cb.checked = checked);
        });


        categoryCheckboxes.forEach(cb => {
            cb.addEventListener("change", (e) => {
                const checked = e.target.checked;
                const category = e.target.dataset.category;
                
                
                const itemsToUpdate = document.querySelectorAll(`.${category}`);
                itemsToUpdate.forEach(item => item.checked = checked);

                updateSelectAll();
            });
        });

        
        itemCheckboxes.forEach(cb => {
            cb.addEventListener("change", (e) => {
                const parentCategory = e.target.classList.contains('fruit') ? 'fruits' : 'vegetables';
                const items = parentCategory === 'fruits' ? fruits : vegetables;

                updateCategory(parentCategory, items);
                updateSelectAll();
            });
        });

        function updateCategory(category, items) {
            const categoryBox = document.querySelector(`.category-checkbox[data-category="${category}"]`);
            const allItemsChecked = [...items].every(i => i.checked);
            categoryBox.checked = allItemsChecked;
        }

        function updateSelectAll() {
            const allItems = [...fruits, ...vegetables];
            selectAll.checked = allItems.every(i => i.checked);
        }

        