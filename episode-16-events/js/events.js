// ============================================================
// 🎯 EPISODE 16 - EVENT HANDLING IN JAVASCRIPT
// ============================================================
// Mentor: Senior Web Developer (10+ years experience)
// Level: Complete Beginner
// Language: Simple English + Hinglish
// ============================================================

"use strict"; // ⭐ Strict Mode ON - ye errors jaldi pakadta hai

// ============================================================
// 📌 WHAT IS AN EVENT? (Kya hota hai Event?)
// ============================================================
// 
// Real Life Example:
// Socho tum ek doorbell press karte ho → bell bajti hai → koi door kholta hai
//
// Isi tarah browser mein:
// Tum button CLICK karte ho → ek EVENT fire hota hai → kuch action hota hai
//
// EVENT = Kuch bhi jo browser mein HOTA hai
//   - Button click karna
//   - Mouse move karna
//   - Keyboard pe type karna
//   - Page scroll karna
//   - Form submit karna
//
// Hum JavaScript mein baat karte hain: "Jab YE ho, toh YE karo"
// ============================================================


// ============================================================
// 📌 1. addEventListener() ⭐⭐⭐ INTERVIEW IMPORTANT
// ============================================================
// 
// Kya hai? → Ye ek method hai jo kisi bhi HTML element pe
//            "suno" (listen) karta hai ki kab koi event aaya
//
// Syntax: element.addEventListener("event-name", function)
//
// Real Life Analogy:
// Jaise tum security guard ko bolte ho:
// "Bhai, agar koi bell bajaaye toh gate khol dena"
// guard.addEventListener("bell-bajao", gateKholo)
//
// ============================================================

// Step 1: Element pakdo (grab the element)
const myBtn = document.getElementById("myBtn");
const clickOutput = document.getElementById("click-output");

// Step 2: Event listener lagao
let clickCount = 0; // Counter rakhenge ki kitni baar click hua

myBtn.addEventListener("click", function() {
    // Jab bhi button click hoga, ye function chalega
    clickCount++;
    clickOutput.textContent = `🎉 Button ${clickCount} baar click hua!`;
    
    // Har 5th click pe special message
    if (clickCount % 5 === 0) {
        clickOutput.textContent += " 🏆 5 clicks complete!";
    }
});

// 🧠 YAAD RAKHO:
// addEventListener ka FAYDA ye hai ki ek element pe
// MULTIPLE events laga sakte ho (purane onclick mein nahi hota tha)


// ============================================================
// 📌 2. EVENT OBJECT ⭐
// ============================================================
//
// Jab bhi koi event hota hai, browser ek "event object" deta hai
// Isme bahut saari information hoti hai:
//   - event.type → kis type ka event hua (click, keydown, etc.)
//   - event.target → kis element pe event hua ⭐
//   - event.clientX / clientY → mouse kahan tha (x, y coordinates)
//   - event.key → kaunsi key dabai (keyboard events mein)
//
// Real Life Analogy:
// Jaise police ko FIR dete ho, usme details hoti hai:
// Kya hua? Kahan hua? Kab hua? Kisne kiya?
// Event object bhi aise hi hai - poori report deta hai!
//
// ============================================================


// ============================================================
// 📌 3. event.target ⭐⭐ INTERVIEW IMPORTANT
// ============================================================
//
// event.target → Ye batata hai ki EXACT kis element pe click hua
//
// Real Life Analogy:
// Classroom mein teacher poochti hai "Kisne awaaz ki?"
// event.target = Woh student jo actually bola tha
//
// ============================================================

const colorBox = document.getElementById("color-box");
const targetOutput = document.getElementById("target-output");

// EVENT DELEGATION technique ⭐ (Interview mein bahut poochha jaata hai)
// Har button pe alag listener lagane ki jagah,
// parent pe ek listener lagao aur event.target se pata karo
colorBox.addEventListener("click", function(event) {
    // event object automatically milta hai as first parameter
    
    // Check karo ki click COLOR BUTTON pe hua hai ya nahi
    if (event.target.classList.contains("color-btn")) {
        const color = event.target.dataset.color; // data-color attribute
        targetOutput.textContent = `🎨 Tumne ${color} color choose kiya!`;
        targetOutput.style.borderLeftColor = color;
        
        // Console mein event object dekho
        console.log("Event Object:", event);
        console.log("Event Target:", event.target);
        console.log("Event Type:", event.type);
    }
});


// ============================================================
// 📌 4. EVENT BUBBLING & CAPTURING ⭐⭐⭐ INTERVIEW IMPORTANT
// ============================================================
//
// 🫧 EVENT BUBBLING (Default Behavior):
// Jab tum child pe click karte ho, event "bubble" karke
// upar jaata hai → parent → grandparent → body → html → document
//
// Real Life Analogy:
// Socho ek building hai. Tum 1st floor pe cheekhe.
// 2nd floor wale sunte hain, 3rd floor wale sunte hain...
// Awaaz UPAR jaati hai = BUBBLING! 🫧
//
// 🔽 EVENT CAPTURING (Opposite of Bubbling):
// Event UPAR se NEECHE aata hai → document → html → body → grandparent → parent → child
//
// Real Life Analogy:
// Principal ka order → Teacher → Monitor → Student
// Order NEECHE aata hai = CAPTURING! 🔽
//
// ⭐ Interview Mein Poochha Jaata Hai:
// Q: Bubbling vs Capturing kya hai?
// A: Bubbling = child se parent (bottom to top) - DEFAULT
//    Capturing = parent se child (top to bottom) 
//    addEventListener ka 3rd parameter TRUE doge toh CAPTURING hoga
//
// ============================================================

const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");
const bubblingOutput = document.getElementById("bubbling-output");

// --- BUBBLING Demo (Default - 3rd param false ya nothing) ---
grandparent.addEventListener("click", function(event) {
    bubblingOutput.textContent = "👴 Grandparent ko pata chala! (Bubbling)";
    console.log("BUBBLING: Grandparent clicked");
}, false); // false = bubbling (default hai, likhna zaroori nahi)

parent.addEventListener("click", function(event) {
    bubblingOutput.textContent = "👨 Parent ko pata chala! (Bubbling)";
    console.log("BUBBLING: Parent clicked");
}, false);

child.addEventListener("click", function(event) {
    bubblingOutput.textContent = "👶 Child clicked! Event ab upar jaayega (Bubbling)";
    console.log("BUBBLING: Child clicked");
    
    // ⭐ event.stopPropagation() - Bubbling rokna ho toh
    // event.stopPropagation(); // Ye uncomment karoge toh bubbling rukegi
}, false);

// 🧠 TIP: event.stopPropagation() se bubbling/capturing rok sakte ho
// Lekin use carefully karo - kabhi kabhi bugs create hota hai


// ============================================================
// 📌 5. MOUSE EVENTS
// ============================================================
//
// click → Ek baar click karne pe
// dblclick → Double click karne pe
// mouseover → Mouse element ke upar aaye
// mouseout → Mouse element se bahar jaaye
// mousemove → Mouse element ke andar move ho raha hai
// mousedown → Mouse button dabaya
// mouseup → Mouse button chhoda
//
// ============================================================

const mouseBox = document.getElementById("mouse-box");
const mouseOutput = document.getElementById("mouse-output");

// Click Event
mouseBox.addEventListener("click", function() {
    mouseOutput.textContent = "🖱️ Click hua!";
});

// Double Click Event
mouseBox.addEventListener("dblclick", function() {
    mouseOutput.textContent = "🖱️🖱️ Double Click hua!";
});

// Mouse Over (jab mouse box ke upar aaye)
mouseBox.addEventListener("mouseover", function() {
    mouseBox.textContent = "Mouse andar aa gaya! 😊";
    mouseBox.style.backgroundColor = "#f9e2af";
});

// Mouse Out (jab mouse box se bahar jaaye)
mouseBox.addEventListener("mouseout", function() {
    mouseBox.textContent = "Mouse yahan lao!";
    mouseBox.style.backgroundColor = "#cba6f7";
});

// Mouse Move (mouse ki position track karo)
mouseBox.addEventListener("mousemove", function(event) {
    mouseOutput.textContent = `📍 Mouse Position: X=${event.clientX}, Y=${event.clientY}`;
});


// ============================================================
// 📌 6. KEYBOARD EVENTS ⭐
// ============================================================
//
// keydown → Key dabane pe (pehle fire hota hai)
// keyup → Key chhod dene pe
// keypress → (DEPRECATED - ab use mat karo!)
//
// event.key → Kaunsi key dabai ("a", "Enter", "Shift", etc.)
// event.code → Physical key code ("KeyA", "Enter", "ShiftLeft")
//
// Real Life Analogy:
// Jaise piano mein key dabaate ho toh sound aata hai
// keydown = key dabai, keyup = key chhodi
//
// ============================================================

const keyboardInput = document.getElementById("keyboard-input");
const keyboardOutput = document.getElementById("keyboard-output");

keyboardInput.addEventListener("keydown", function(event) {
    keyboardOutput.textContent = `⌨️ Key Dabai: "${event.key}" | Code: ${event.code}`;
    
    // Special keys detect karo
    if (event.key === "Enter") {
        keyboardOutput.textContent = "⏎ Enter dabaya! Form submit ho jaata normally!";
    }
    
    if (event.key === "Escape") {
        keyboardOutput.textContent = "🚪 Escape dabaya! Kuch close karna hai?";
        keyboardInput.value = ""; // Input clear karo
    }
    
    // Ctrl + S detect karo (common shortcut)
    if (event.ctrlKey && event.key === "s") {
        event.preventDefault(); // Browser ka default save dialog rokdo
        keyboardOutput.textContent = "💾 Ctrl+S dabaya! Custom save kar rahe hain!";
    }
});

keyboardInput.addEventListener("keyup", function(event) {
    console.log(`Key Released: ${event.key}`);
});


// ============================================================
// 📌 7. FORM EVENTS + preventDefault() ⭐⭐⭐ INTERVIEW IMPORTANT
// ============================================================
//
// onsubmit → Jab form submit ho
// onchange → Jab input value change ho
// oninput → Jab input mein type ho raha ho (real-time)
// onfocus → Jab input pe click karo
// onblur → Jab input se bahar click karo
//
// preventDefault() ⭐ INTERVIEW:
// Ye browser ka DEFAULT behavior ROKTA hai
// Jaise:
//   - Form submit hone pe page reload rokna
//   - Link pe click karne pe navigate hona rokna
//   - Right click menu rokna
//
// Real Life Analogy:
// Jaise tum alarm bajne pe snooze dabate ho - alarm ka default kaam (jagao) rok diya!
//
// ============================================================

const myForm = document.getElementById("myForm");
const formOutput = document.getElementById("form-output");

myForm.addEventListener("submit", function(event) {
    // ⭐ STEP 1: Page reload ROKDO!
    event.preventDefault();
    // Bina preventDefault() ke form submit hone pe page refresh ho jaata hai
    // Aur saara JavaScript data kho jaata hai
    
    // STEP 2: Form data access karo
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value;
    const city = document.getElementById("city").value;
    
    // STEP 3: Basic Validation (No libraries!)
    let errors = [];
    
    // Name check
    if (username === "") {
        errors.push("❌ Name khali hai!");
        document.getElementById("username").classList.add("error-input");
    } else if (username.length < 3) {
        errors.push("❌ Name kam se kam 3 characters ka hona chahiye!");
        document.getElementById("username").classList.add("error-input");
    } else {
        document.getElementById("username").classList.remove("error-input");
        document.getElementById("username").classList.add("success-input");
    }
    
    // Email check (simple check)
    if (email === "") {
        errors.push("❌ Email khali hai!");
        document.getElementById("email").classList.add("error-input");
    } else if (!email.includes("@") || !email.includes(".")) {
        errors.push("❌ Email sahi nahi hai! '@' aur '.' hona chahiye!");
        document.getElementById("email").classList.add("error-input");
    } else {
        document.getElementById("email").classList.remove("error-input");
        document.getElementById("email").classList.add("success-input");
    }
    
    // Age check
    if (age === "") {
        errors.push("❌ Age bharo!");
    } else if (age < 1 || age > 120) {
        errors.push("❌ Sahi umar likho (1-120)!");
    }
    
    // City check
    if (city === "") {
        errors.push("❌ City select karo!");
    }
    
    // STEP 4: Result dikhao
    if (errors.length > 0) {
        formOutput.textContent = errors.join(" | ");
        formOutput.style.borderLeftColor = "#f38ba8"; // Red
    } else {
        formOutput.textContent = `✅ Welcome ${username}! Email: ${email}, Age: ${age}, City: ${city}`;
        formOutput.style.borderLeftColor = "#a6e3a1"; // Green
        
        // Form data as object (API bhejne ke liye useful)
        const formData = { username, email, age, city };
        console.log("Form Data Object:", formData);
    }
});

// onChange event - jab city change ho
document.getElementById("city").addEventListener("change", function(event) {
    console.log("City changed to:", event.target.value);
});


// ============================================================
// 📌 8. classList: add, remove, toggle ⭐⭐ INTERVIEW IMPORTANT
// ============================================================
//
// classList → Ye ek element ki CSS classes ka list hai
//
// classList.add("class-name") → Class JODHNA
// classList.remove("class-name") → Class HATANA
// classList.toggle("class-name") → Hai toh hatao, nahi hai toh lagao ⭐
// classList.contains("class-name") → Check karo class hai ya nahi
//
// Real Life Analogy:
// Socho tumhare paas ek topi hai:
// add → Topi pehen lo
// remove → Topi utaar do
// toggle → Pehni hai toh utaaro, nahi pehni toh pehen lo!
// contains → Check karo topi pehni hai ya nahi
//
// ⭐ Interview Mein Poochha Jaata Hai:
// Q: classList.toggle kya karta hai?
// A: Agar class hai toh remove karega, nahi hai toh add karega
//
// ============================================================

const classlistBox = document.getElementById("classlist-box");
const addBtn = document.getElementById("add-btn");
const removeBtn = document.getElementById("remove-btn");
const toggleBtn = document.getElementById("toggle-btn");

// Add class
addBtn.addEventListener("click", function() {
    classlistBox.classList.add("highlighted"); // Class jod di
    console.log("Classes:", classlistBox.classList);
});

// Remove class
removeBtn.addEventListener("click", function() {
    classlistBox.classList.remove("highlighted"); // Class hata di
    console.log("Classes:", classlistBox.classList);
});

// Toggle class ⭐ (Sabse useful!)
toggleBtn.addEventListener("click", function() {
    classlistBox.classList.toggle("highlighted"); // On/Off
    
    // Check karo class hai ya nahi
    if (classlistBox.classList.contains("highlighted")) {
        console.log("Highlighted class LAGAYI gayi!");
    } else {
        console.log("Highlighted class HATAAYI gayi!");
    }
});


// ============================================================
// 📌 9. SCROLL EVENT
// ============================================================
//
// Jab page scroll hota hai tab fire hota hai
// Bahut zyada fire hota hai - performance ke liye 
// DEBOUNCING use karo (Episode 21 mein seekhenge)
//
// ============================================================

const scrollOutput = document.getElementById("scroll-output");

window.addEventListener("scroll", function() {
    const scrollY = window.scrollY; // Kitna neeche scroll hua (pixels mein)
    scrollOutput.textContent = `📜 Scroll Position: ${Math.round(scrollY)}px`;
    
    // Agar bahut neeche scroll ho gaya toh message dikhao
    if (scrollY > 500) {
        scrollOutput.textContent += " | 🎉 Bahut neeche aa gaye!";
    }
});


// ============================================================
// 📌 10. "use strict" MODE ⭐ INTERVIEW
// ============================================================
//
// File ke top pe likha hai: "use strict";
//
// Kya karta hai?
// → JavaScript ko STRICT bana deta hai
// → Choti choti galtiyan bhi error throw karega
// → Jo normally silently fail hota hai, ab ERROR dega
//
// Real Life Analogy:
// Jaise strict teacher - chhoti galti pe bhi maar dega! 😂
// Normal mode = chill teacher
// Strict mode = strict teacher
//
// Example:
// Without strict mode:
//   x = 10; // Ye chal jaata (variable declare kiye bina)
//
// With strict mode:
//   x = 10; // ERROR! "x is not defined"
//   // Tumhe likhna padega: let x = 10;
//
// ⭐ Interview Mein Poochha Jaata Hai:
// Q: "use strict" kya hai?
// A: Ye JavaScript ko strict mode mein dalta hai
//    jahan undeclared variables, duplicate params, etc. error denge
//
// ============================================================


// ============================================================
// 📌 11. BROWSER LIFECYCLE EVENTS ⭐
// ============================================================
//
// DOMContentLoaded → Jab HTML PARSE ho jaaye (images/CSS load hona zaroori nahi)
// load → Jab SAB KUCH load ho jaaye (images, CSS, fonts, sab)
// resize → Jab browser window ka size badle
// beforeunload → Jab user page chhod raha ho
//
// ⭐ Interview Question:
// Q: DOMContentLoaded vs load mein kya fark hai?
// A: DOMContentLoaded = Sirf HTML parse hone pe fire hota hai (jaldi)
//    load = Sab kuch (images, CSS) load hone ke baad fire hota hai (late)
//
// ============================================================

// DOMContentLoaded ⭐ - Ye sabse pehle fire hota hai
document.addEventListener("DOMContentLoaded", function() {
    console.log("✅ DOM ready hai! HTML parse ho gaya!");
    // Yahan DOM manipulation kar sakte ho safely
});

// load - Ye baad mein fire hota hai (sab kuch load hone ke baad)
window.addEventListener("load", function() {
    console.log("✅ Sab kuch load ho gaya! Images, CSS, sab!");
});

// resize - Jab window size badle
window.addEventListener("resize", function() {
    console.log(`📐 Window Size: ${window.innerWidth} x ${window.innerHeight}`);
});

// ============================================================
// 🎉 EPISODE 16 COMPLETE!
// Console kholo (F12 → Console tab) aur sab events test karo!
// ============================================================
