1.How did you approach creating more flexible functions with parameters?
I created functions separately to make them readable and reusable. I didn’t fix the price, quantity, or tax rate inside the function; instead, I passed them as parameters so the function can calculate the total cost for any combination of inputs. I didn’t hardcode values. For example, in Task 4, the calculateTotalCostWithDiscount function works for any price, quantity, tax rate by simply adding the discount parameter.

I initialized the discount to 0 so that the function works even if no discount value is provided when calling it.

Conditional logic can sometimes be complex. For example, in the checkEligibility function, I initially used multiple separate if statements for the three conditions, which caused multiple messages to print for the same input. I had to change it to use if → else if → else to ensure only one condition executed. I also sometimes missed curly braces.

In the calculateTotalCostWithDiscount function, I faced an issue where the result was NaN because I didn’t pass an argument for the discount. I fixed this by setting a default value: discount = 0.

3.How does refactoring improve the readability and maintainability of your code?
Refactoring simplifies the code, reduces repetition, and makes it easier to understand. It also ensures that updates or changes only need to be made in one place, improving maintainability. Example is calculateTotalCostwithDiscount(price, quantity, taxRate, discount) where just discount is added to the previuos function calculateTotalCost(price, quantity, taxRate)
