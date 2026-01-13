Educare Coaching Institute Portal

This is a small React (Vite) + Firebase project I put together for Educare Coaching Institute. The goal was simple: make admissions and tutor requests easier without over-engineering anything.

What’s inside

Email/password login (Firebase Auth)

Forms for Class 5–12 admissions

A separate form for medical coaching

Tutor request form

UI built mainly for mobile since it runs inside a WebView

Setup

Clone it, install packages, and drop your Firebase config into
src/firebase/config.js
(Just make sure Auth + Firestore are enabled.)

Then run it with:

npm run dev

Data handling

Everything the user submits goes straight into Firestore.
You’ll see three collections:

admissions

medical_admissions

tutor_requests

I store the user’s ID with each entry so it’s easier to track who submitted what.

Android use

The layout is mobile-first, so it fits nicely inside a WebView or a Capacitor build—nothing fancy.

Built by Rakib Rizuwan Riyad.
