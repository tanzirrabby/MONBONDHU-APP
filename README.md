# MonBondhu: গ্রামীণ কমিউনিটি স্বাস্থ্য সহায়তা প্ল্যাটফর্ম

## Project Idea (বাংলায়)

MonBondhu হলো বাংলাভাষী গ্রামীণ মানুষের জন্য ডিজাইনকৃত একটি ওয়েব-ভিত্তিক হেলথ অ্যাপ। এখানে ইউজাররা প্রতিদিনের মুড ও মানসিক স্বাস্থ্য চেক-ইন করতে পারে, ভয়েস বা চ্যাটবট থেকে স্বাস্থ্য সংক্রান্ত তথ্য ও পরামর্শ পায়। যেকোনো ইউজার চাইলে সম্পূর্ণ গোপনীয়তায় হেল্প রিকোয়েস্ট পাঠাতে পারে, লোকাল স্বেচ্ছাসেবক কিংবা ক্লিনিক সার্চ করতে পারে, মা ও শিশুর টিকা কিংবা স্বাস্থ্য সচেতনতা মেসেজ পান। 

এই প্ল্যাটফর্ম বাংলা ভাষার জন্য তৈরি, যেখানে প্রাইভেসি, লোকাল কমিউনিটি হেল্পার, নারী-তরুণীদের জন্য বিশেষ ফিচার এবং সহজ প্রযুক্তি—সবকিছুর সমন্বয় আছে। ভবিষ্যতে এর এআই/ভয়েস সহায়তা ও অফলাইন ইউজিবিলিটি বৃদ্ধি করা হবে।

---

## Project Idea (English Short Summary)

**MonBondhu** is a Bengali-first community health web-app to support rural populations in Bangladesh. It enables daily mood and health check-ins, anonymous help requests, local community volunteer discovery, voice and AI-powered health tips, and privacy-preserving support for mental and maternal wellbeing—especially for women, youth, and children—in an easy, scalable, and secure digital platform.

---
## HLD
[Eraser Workspace Link](https://app.eraser.io/workspace/oNF3BtcKoEtNdX4i2tB6)

## API Specification Overview

This project is designed with RESTful API standards. All endpoints follow predictable URLs and resource conventions.

- Main API root: `/api/`
- Important endpoints:
    - `POST /api/mood` – Save mood check-in by users.
    - `POST /api/help` – Anonymous help request submit.
    - `GET /api/events` – View all upcoming health events.
    - `GET /api/volunteers` – Get list of community volunteers.
    - `POST /api/voice` – AI/voice response for health Q&A.
    - `GET /api/stats` – Aggregated anonymized health data (NGO/Export use).
