# 🎯 Episode 16 - EVENT HANDLING IN JAVASCRIPT ⭐⭐⭐

---

## 📌 Event Kya Hota Hai?

**Simple Bhasha Mein:**  
Event matlab "kuch hua" browser mein. Jaise:
- Button click kiya → CLICK event
- Key dabai → KEYDOWN event
- Mouse hilaya → MOUSEMOVE event
- Page scroll kiya → SCROLL event

**Real Life Analogy:**  
Socho doorbell ke baare mein:
1. Koi bell DABAATA hai (Event trigger)
2. Bell BAJTI hai (Event fire)
3. Tum door KHOLTE ho (Event handler/callback)

---

## 📌 addEventListener() ⭐⭐⭐ INTERVIEW IMPORTANT

```javascript
// Syntax:
element.addEventListener("event-name", function() {
    // Kya karna hai jab event ho
});

// Example:
const btn = document.getElementById("myBtn");
btn.addEventListener("click", function() {
    alert("Button click hua!");
});
```

### Purana Tarika (onclick) vs Naya Tarika (addEventListener):
| Purana (onclick) | Naya (addEventListener) |
|---|---|
| `btn.onclick = function(){}` | `btn.addEventListener("click", fn)` |
| Sirf EK function laga sakte ho | MULTIPLE functions laga sakte ho ⭐ |
| Naya assign karoge toh purana replace | Sab functions chalenge |

---

## 📌 event Object

Jab bhi event hota hai, browser tumhe ek **event object** deta hai as parameter:

```javascript
btn.addEventListener("click", function(event) {
    console.log(event.type);    // "click"
    console.log(event.target);  // <button> element
    console.log(event.clientX); // Mouse X position
    console.log(event.clientY); // Mouse Y position
});
```

---

## 📌 event.target ⭐ INTERVIEW IMPORTANT

**Kya hai?** → Batata hai ki EXACTLY kis element pe event hua

```javascript
// Event Delegation ⭐
// Parent pe listener lagao, child ko target karo
document.getElementById("parent").addEventListener("click", function(e) {
    console.log("Clicked on:", e.target); // Exact child element
});
```

**Interview Question:** Event Delegation kya hai?  
**Answer:** Parent pe ek listener lagake children ke events handle karna = Event Delegation

---

## 📌 Event Bubbling & Capturing ⭐⭐⭐ INTERVIEW IMPORTANT

### 🫧 Bubbling (Default):
Event NEECHE se UPAR jaata hai:  
`Child → Parent → Grandparent → Body → HTML → Document`

### 🔽 Capturing:
Event UPAR se NEECHE aata hai:  
`Document → HTML → Body → Grandparent → Parent → Child`

```javascript
// Bubbling (default)
element.addEventListener("click", handler, false);

// Capturing
element.addEventListener("click", handler, true);
```

### event.stopPropagation()
Bubbling rokna ho toh: `event.stopPropagation()`

---

## 📌 Mouse Events

| Event | Kab Hota Hai |
|---|---|
| `click` | Single click |
| `dblclick` | Double click |
| `mouseover` | Mouse element pe aaya |
| `mouseout` | Mouse element se gaya |
| `mousemove` | Mouse move ho raha hai |
| `mousedown` | Mouse button dabaya |
| `mouseup` | Mouse button chhoda |

---

## 📌 Keyboard Events ⭐

| Event | Kab Hota Hai |
|---|---|
| `keydown` | Key dabai (ye use karo ✅) |
| `keyup` | Key chhodi |
| `keypress` | ⚠️ DEPRECATED - mat use karo |

```javascript
input.addEventListener("keydown", function(e) {
    console.log(e.key);  // "a", "Enter", "Escape"
    console.log(e.code); // "KeyA", "Enter", "Escape"
});
```

---

## 📌 "use strict" ⭐ INTERVIEW

```javascript
"use strict";
// File ke TOP pe likho

// Ab ye ERROR dega (normally silently pass hota):
x = 10; // ❌ ReferenceError: x is not defined
// Correct: let x = 10;
```

**Benefits:**
- Undeclared variables use nahi kar sakte
- Duplicate parameter names nahi de sakte
- Silent errors loud ho jaate hain

---

## 📌 Form Events + preventDefault() ⭐⭐⭐

### preventDefault() kya hai?
Browser ka DEFAULT behavior ROKTA hai.

```javascript
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Page reload NAHI hoga ⭐
    
    // Ab manually data handle karo
    const name = document.getElementById("name").value;
    console.log(name);
});
```

### Form Validation (Without Libraries):
```javascript
if (name === "") {
    alert("Name khali hai!");
}
if (!email.includes("@")) {
    alert("Email galat hai!");
}
```

---

## 📌 classList ⭐⭐ INTERVIEW IMPORTANT

```javascript
element.classList.add("active");       // Class jodhna
element.classList.remove("active");    // Class hatana
element.classList.toggle("active");    // On/Off ⭐
element.classList.contains("active");  // Check karna (true/false)
```

**Interview Question:** `classList.toggle()` kya karta hai?  
**Answer:** Agar class hai toh hataata hai, nahi hai toh lagaata hai!

---

## 📌 Browser Lifecycle Events ⭐

| Event | Kab Fire Hota Hai |
|---|---|
| `DOMContentLoaded` | HTML parse hone pe (jaldi) ⭐ |
| `load` | Sab kuch load hone pe (late) |
| `resize` | Window size change hone pe |
| `scroll` | Page scroll hone pe |

**⭐ Interview Question:**  
**Q:** DOMContentLoaded vs load?  
**A:** DOMContentLoaded sirf HTML parse hone pe, load sab kuch (images/CSS) load hone pe

---

## 📝 MCQs

### Q1. addEventListener ka 3rd parameter `true` hone pe kya hota hai?
- A) Bubbling hota hai
- B) Event cancel ho jaata hai
- **C) Capturing phase mein listener lagta hai ✅**
- D) Event object nahi milta

### Q2. (TRICKY) Ye code ka output kya hoga?
```javascript
document.body.addEventListener("click", () => console.log("body"));
document.getElementById("btn").addEventListener("click", (e) => {
    console.log("btn");
    e.stopPropagation();
});
// Agar btn pe click karein toh?
```
- A) "body" phir "btn"
- **B) Sirf "btn" ✅** (stopPropagation ne bubbling rok di)
- C) Sirf "body"
- D) Error aayega

---

## ✏️ Practice Questions

1. **Ek button banao** jo click karne pe apna color random change kare. Har click pe counter bhi badhao.

2. **Ek input field banao** jismein real-time mein typed text neeche ek `<p>` mein dikhta rahe (keyup event use karke). Aur agar "hello" type kare toh special message aaye.

---

## 🧠 Mini Logical Task

**Task:** Ek div banao jismein 5 buttons hain (1-5). Jab koi button click ho:
1. Us button ka number alert mein dikhao
2. Sirf father div pe ek addEventListener lagao (Event Delegation use karo)
3. Click hone pe button ka background green ho jaaye

Hint: `event.target` aur `event.target.dataset` use karo!

---

## 🔑 Key Takeaways

1. `addEventListener()` > `onclick` — kyunki multiple listeners laga sakte ho
2. `event.target` exact element batata hai — Event Delegation ka base hai
3. Bubbling = neeche se upar, Capturing = upar se neeche
4. `preventDefault()` browser ka default behavior rokta hai
5. `classList.toggle()` sabse useful method hai
6. `DOMContentLoaded` DOM ready hone pe, `load` sab kuch load hone pe
7. `"use strict"` strict mode ON karta hai — better code likhne ke liye

---
