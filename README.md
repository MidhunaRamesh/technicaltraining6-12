# PayEase – Payment Gateway Webpage (Frontend Demo)

A responsive payment checkout webpage built with HTML, CSS and vanilla JavaScript. It demonstrates the user interface and client-side flow of a payment gateway.

## Features
- Responsive checkout layout for desktop, tablet and mobile
- Order summary with subtotal, delivery, taxes and total
- Four payment methods: UPI, debit/credit card, net banking and wallet
- Payment-method tabs with dynamic forms
- Client-side input validation
- Card number spacing and expiry formatting
- Simulated success receipt with a demo reference number
- No framework or installation required

## Important safety note
This is a **frontend-only educational demo**. It does not connect to a payment processor, send data to a server, store payment details, or charge money. Use fictional test values only. Never enter real card numbers, CVVs, bank credentials or real UPI credentials.

A real payment gateway must be integrated through a trusted provider's official SDK/API and a secure backend. Sensitive payment processing must not be implemented by collecting card data in a static webpage.

## Run the project
1. Download and extract the ZIP.
2. Open the `Payment-Gateway-Webpage` folder.
3. Double-click `index.html`, or open it with VS Code and use Live Server.
4. Select a payment method and enter fictional demo values.

### Sample demo values
- UPI: `demo@upi`
- Cardholder: `Demo User`
- Card number: `1234 5678 9012 3456`
- Expiry: `12/30`
- CVV: `123`
- Net Banking: Select any listed bank
- Wallet: Select any wallet

These are UI demonstration values only, not real payment credentials.

## Project structure
```text
Payment-Gateway-Webpage/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Technologies
- HTML5 – page structure
- CSS3 – responsive design and styling
- JavaScript – tab switching, validation and simulated checkout

## GitHub upload
Create a new empty GitHub repository named `Payment-Gateway-Webpage`. Open a terminal in the extracted project folder and run:

```bash
git init
git add .
git commit -m "Build responsive payment gateway demo webpage"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/Payment-Gateway-Webpage.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.
