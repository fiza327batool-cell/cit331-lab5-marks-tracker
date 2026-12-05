## Predictions (Task 1)

| Line | My prediction | Actual |
|------|---------------|--------|
| C1 | 101 | 101 |
| C2 | 102 | 102 |
| C3 | 1 | 1 |
| C4 | true | true |
| C5 | false | false |
| Order of D1 to D5 | D1, D2, D3, D5, D4 | D1, D2, D3, D5, D4 |

Each call of makeCounter() creates its own private count variable.
## Hoisting

- percent(1, 2): 50
- isPass(60): ReferenceError - Cannot access 'isPass' before initialization.

Function declarations can be called before their written position, but const arrow functions cannot.
## this An arrow function does not have its own this, so read should be written as a regular object method to access the object's label.
## Objects and JSON (Task 2)

**1. G2 and G3 look similar. Why did only G3 change the original object?**

In G2, the spread operator creates a separate shallow copy of the object, so changing `copy` does not change `record`. In G3, `same` refers to the original object, so changing `same.obtained` also changes `record.obtained`.

**2. Why is F2 undefined, and how would you fix it?**

F2 returns undefined because an arrow function does not have its own `this`. I would fix it by using a regular object method instead of an arrow function.

**3. When is ?? better than || ?**

The `??` operator is better when zero or false are valid values because it only uses the default for null or undefined. The `||` operator also replaces values like zero and false.

**4. Which error name did JSON.parse produce for single-quoted text?**

It produced a `SyntaxError` because valid JSON requires double quotes.

**5. localStorage can only keep text. How do JSON.stringify and JSON.parse solve this?**

`JSON.stringify()` converts an object into text so it can be stored in localStorage. `JSON.parse()` converts that text back into an object when we retrieve it.

## Sorting (Task 4)

Using [...records] creates a copy of the array, so sort() does not change the original records array.
## Validation

The ^ and $ anchors ensure that the entire course code matches the required pattern, rejecting extra characters before or after the code.

## Storage and security

1. The hostile record did not appear because loadRecords filters out records that fail validation.

2. The two defences were validating data when loading and using textContent instead of innerHTML.

3. Client-side validation alone is not enough because users can bypass it or modify requests, so data must also be validated on the server.

## Bug log (Task 7)

| # | Symptom (what I saw) | Cause | Fix |
|---|----------------------|-------|-----|
| 1 | double returned undefined | Missing return | Added return |
| 2 | Numbers sorted incorrectly | Default string sorting | Used a-b comparison |
| 3 | 50% showed fail | Used > instead of >= | Changed to >= |
| 4 | Total returned NaN | Loop ran one extra time | Changed <= to < |
| 5 | Empty array caused error | Reduce had no initial value | Added empty check and initial value |
| 6 | Wrong items remained | Used assignment instead of comparison | Used !== |
| 7 | Function returned undefined | Used forEach instead of map | Used map |
| 8 | Original object changed | Copy referenced original object | Used spread operator |
| 9 | Invalid JSON caused error | No error handling | Added try/catch |
| 10 | CIT3315 was accepted | Regex had no boundaries | Added ^ and $ |