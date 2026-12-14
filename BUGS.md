# Cart Bug Fix Report

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | addToCart() | Existing products are not identified correctly. | Used assignment (`=`) instead of comparison (`===`) inside `find()`. | Changed `=` to `===`. | Tested adding the same product twice. |
| 2 | addToCart() | Product quantity does not increase. | Used `existing.qty + 1` without storing the result. | Changed it to `existing.qty += 1`. | Added Foxtail Millet twice and checked the quantity. |
| 3 | removeFromCart() | Removing one product may remove multiple products. | Used `cart.splice(index)` without specifying the number of items to remove. | Changed it to `cart.splice(index, 1)`. | Removed Groundnut Oil and checked the remaining cart. |
| 4 | getCartTotal() | Cart total calculation causes an error. | Used `i <= cart.length`, which accesses an invalid array position. | Changed the condition to `i < cart.length`. | Tested the cart total and checked the browser console. |
| 5 | renderCart() | Cart count shows the number of product types instead of total items. | Used `cart.length` instead of adding product quantities. | Used `reduce()` to calculate the total quantity. | Added the same product multiple times and checked the cart count. |
| 6 | removeFromCart() | Entering an invalid product ID may remove the last cart item. | Did not check whether `findIndex()` returned `-1`. | Added a check for `index === -1` and returned without modifying the cart. | Tested `removeFromCart("P99")` and confirmed the cart remained unchanged. |