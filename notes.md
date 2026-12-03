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