# Section 4 - Lecture 3: `module.exports` vs `exports`

## 1. Core Rule (Most Important)

In Node.js CommonJS, only `module.exports` is returned by `require()`.

`exports` is initially a reference (shortcut) to `module.exports`.

```js
console.log(module.exports === exports); // true
```

Initially, both point to the same object.

## 2. Understanding References with an Address Example

```js
const user = {
  name: "Aman Mishra",
  age: 88,
  address: {
    city: "Mumbai",
    state: "Maharashtra",
  },
  hobbies: ["Sleeping", "Coding", "Eating"],
};

let address = user.address;

console.log(user.address === address); // true
```

**Why is this true?**

- `address` does not create a copy of the object.
- It stores a reference to the same object.
- Both variables point to the same object in memory.

## 3. Modifying the Object (Reference Behavior)

```js
address.pincode = 40111;
address.country = "India";

console.log(user.address);
```

**Why does `user.address` also change?**

Because both `address` and `user.address` refer to the same object.

Modifying the object through one reference is visible through the other reference.

## 4. Reassigning the Variable (Reference Breaks)

```js
address = {
  pincode: 5680,
  country: "USA",
};

console.log(address);
console.log(user.address);
```

After reassignment:

- `address` points to a new object.
- `user.address` still points to the original object.
- The original object is not modified by this reassignment.

**Remember:** Reassigning a variable changes which object it refers to. It does not modify the original object.

## 5. Same Concept Applies to `exports`

Internally, Node.js initially establishes a relationship conceptually similar to:

```js
exports = module.exports;
```

Therefore:

```js
console.log(exports === module.exports); // true
```

Both initially point to the same empty object.

**Note:** This is a simplified illustration of the initial relationship in the CommonJS module wrapper.

## 6. This Works - Mutating the Object

```js
const product = {
  name: "Laptop",
  price: 50000,
};

const send = module.exports;

send.product = product;
```

**Why does this work?**

- `send` and `module.exports` initially point to the same object.
- We are adding a property to the shared object.
- `module.exports` still points to that object.

Therefore:

```js
console.log(module.exports);
```

Output:

```js
{
    product: {
        name: "Laptop",
        price: 50000
    }
}
```

## 7. Where the Problem Comes - Reassignment

❌ **Incorrect Way to Export**

```js
exports = { sum, products };
```

**Why does this not work?**

Because:

- We are reassigning the local `exports` variable.
- `module.exports` still points to the original object.
- Now `exports !== module.exports`.

```js
console.log(exports === module.exports); // false
```

**Important:**

`require()` only returns `module.exports`.

Therefore, it receives the original object instead of the new object containing `sum` and `products`.

Note: This is valid JavaScript syntax, but it does not export the new object through CommonJS.

## 8. Correct Ways to Export

### Method 1: Direct Assignment (Recommended)

```js
module.exports = { sum, products };
```

This replaces the exported object with a new object containing `sum` and `products`.

### Method 2: Property-wise Export Using `exports`

```js
exports.sum = sum;
exports.products = products;
```

This works because we are adding properties to the original shared object instead of reassigning `exports`.

### Method 3: Property-wise Export Using `module.exports`

```js
module.exports.sum = sum;
module.exports.products = products;
```

This also works because we are directly modifying the exported object.

### Never Do This When You Intend to Export an Object

```js
exports = { sum, products }; // Does not update module.exports
```

## 9. Quick Revision

| Code                                 | Works? | Reason                                    |
| ------------------------------------ | ------ | ----------------------------------------- |
| `module.exports = { sum, products }` | Yes    | Replaces the exported object              |
| `exports.sum = sum`                  | Yes    | Adds a property to the shared object      |
| `exports.products = products`        | Yes    | Adds a property to the shared object      |
| `module.exports.sum = sum`           | Yes    | Adds a property to the exported object    |
| `exports = { sum, products }`        | No     | Reassigns only the local exports variable |

## 10. Interview-Ready Summary

`module.exports` is the actual value returned by `require()`. `exports` is initially a reference to `module.exports`, so adding properties through `exports` works. However, reassigning `exports` does not change `module.exports`.

## 11. JavaScript Practice Files

1. `01_reference_example.js` - Understanding object references, modification and reassignment.
2. `02_mutating_exports.js` - Adding properties through a reference to `module.exports`.
3. `03_exports_reassignment/` - Understanding why reassigning `exports` does not work.
4. `04_correct_exports/` - Using `module.exports` correctly.
5. `05_property_exports/` - Exporting properties using `exports`.

**Key Takeaway:**

Mutating the shared object works, but reassigning `exports` does not change what `require()` returns.
