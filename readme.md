🩺 Multilingual QR-Based Medicine Information System (MEDIQ)
📖 Background & Motivation

This is my first academic project, inspired by a real-life problem I observed.

In many local medical shops, people often buy medicines for short-term use (2–3 days). These medicines are usually sold as loose tablets instead of full strips. When tablets are separated from their original packaging, important information such as medicine name, expiry date, dosage, and usage instructions is lost.

Elderly and illiterate users mostly depend on verbal instructions or small paper notes given by shopkeepers. These instructions are often forgotten or misplaced, which can lead to unsafe medicine usage.

This problem motivated me to design a simple, secure, and user-friendly system that ensures medicine information is always available to the customer.

📌 Project Overview

MEDIQ is a QR-based medicine information system designed to improve medicine safety, especially when loose tablets are sold.

The system generates one QR code per bill at billing time.
When the customer scans the QR code using the MEDIQ app, all medicine details are automatically added to the customer’s app for future reference.

The project focuses on clarity, accuracy, and safety, rather than full pharmacy management.

❓ Problem Statement

When loose tablets are sold:

Expiry date information is lost

Dosage and timing instructions are forgotten

Medicine purpose becomes unclear

Elderly and rural users struggle to understand usage instructions

Most existing pharmacy systems focus only on billing and inventory and do not ensure that customers retain medicine information after purchase.

💡 Proposed Solution

A secure application with three clearly separated roles, where medicine data is strictly controlled by the admin.

🔹 Admin

Protected using two-step verification

Adds and manages medicine details

Sets cost per tablet for each medicine

Registers and authorizes shopkeepers

Ensures accuracy and safety of medicine data

🔹 Shopkeeper

Can log in only if registered by admin

Selects medicines from the database

Enters number of tablets

Cost is automatically calculated based on admin-defined price

Generates a bill with one QR code

Cannot edit medicine details or prices

🔹 Customer

Scans the QR code from the physical bill

Medicine details are added to the MEDIQ app

No login required

Can view medicine information anytime

🔐 Security Design

Admin access is protected using two-step verification

Only admin can register shopkeepers

Only registered shopkeepers can access the billing system

Customers do not need login, reducing complexity for elderly users

✨ Key Features
🔹 One QR Code per Bill

A single QR code represents the entire bill

Reduces confusion for customers

Easier for elderly users to scan

🔹 Automatic Cost Calculation

Cost per tablet is stored in the database

Shopkeeper enters tablet count only

Total bill amount is calculated automatically

Prevents manual price manipulation

🔹 Visual Medicine Cards

Each medicine added to the customer app displays:

Medicine image

Medicine name

Usage / purpose

Dosage and timing

Expiry date status

🔹 Emoji-Based Medicine Timing

Emoji-based indicators help users understand dosage timing easily:

Morning / Afternoon / Night

Before food / After food

This is especially useful for illiterate and elderly users.

🔹 Voice Instructions

Each medicine includes a sound button

App reads out medicine name and usage instructions

Helpful for users who cannot read

🔹 Multilingual Support

Customer app supports:

English

Telugu

Hindi

Emojis remain the same across languages for clarity

🧑‍💼 Admin Module

Secure login with two-step verification

Add, edit, or delete medicine details

Set cost per tablet

Register and manage shopkeepers

🛒 Shopkeeper Module

Login using admin-provided credentials

Search medicines from database

Enter tablet quantity

Generate bill and QR code

Cannot modify medicine data

📱 Customer Module

Scan QR code from physical bill

Medicines are added to the app automatically

View details anytime

Works offline after scanning

🛠️ Technology Stack

Editor: VS Code

Frontend: HTML, CSS, JavaScript

QR Code: Dynamic generation

Storage: Local storage (customer app)

Voice: Text-to-Speech (TTS)

Time Tracking: Hackatime

🚧 Current Status

System design finalized

Security and role flow defined

Development in progress

🚀 Future Enhancements

Digital bill delivery via phone number

Customer login using OTP

Medicine intake reminders

Prescription QR integration

Paperless billing system

👤 Author

Tiru Amballa
B.Tech – Information Technology
SRKR Engineering College, India