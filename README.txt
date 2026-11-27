FoodExpress – original project with only the requested additions

Existing HTML pages, CSS design, menu/cart/order/admin functionality and JavaScript logic are retained. Added: a React-powered customer OTP verification step on login, and UPI QR display in checkout.

RUN
1. Install Node.js.
2. Open this folder in VS Code / terminal.
3. Run: npm install
4. Optional: copy .env.example to .env and enter your SMTP email settings for real email OTP.
5. Run: npm start
6. Open http://localhost:3000

ADMIN LOGIN
Email: 2500030216@kluniversity.in
Password: 30216@

OTP
Without SMTP settings, the project runs in local demo mode and displays the OTP in the browser (also printed in the server terminal). For real email OTP, configure SMTP in .env. OTP expires in 5 minutes and is limited to 5 verification attempts.

UPI QR
Set MERCHANT_UPI_ID in js/config.js to the restaurant's real merchant UPI ID. The QR contains the order amount. Customer enters the UTR after paying. The app marks UPI orders as “Awaiting manual UPI verification”; a real payment gateway is required for automatic bank-side confirmation. Never enter a UPI PIN or OTP in this website.

NOTE
Customer/order/menu data remains in browser localStorage, same as the original project. This is a student demo, not a production-ready commerce system.


DEMO LOGIN OTP
For customer login, use the fixed demo OTP: 0515. This is only for local/classroom demonstration.
UPI DEMO FLOW
Set your restaurant's real merchant UPI ID in js/config.js (MERCHANT_UPI_ID). Scan the generated QR in a UPI app, then return and tap 'I have scanned and paid'. The site will show a demo success state; it does NOT confirm that money reached a bank account. Use a payment gateway for real payment verification.


LOGIN FIX / DEMO OTP
Customer login OTP is fixed to 0515 and is verified directly in the React OTP screen. No email/SMS service or OTP API request is needed for this classroom demo.
A customer must first create an account using Create an account, then log in with that same email and password. After the OTP screen appears, enter 0515 and press Verify OTP & log in.
