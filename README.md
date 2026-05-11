# BIM222 Internet Programming - Homework 2

## Project Title
Movie Theater Reservation System

## Description
This project is prepared for BIM222 Internet Programming Homework 2. The aim of the assignment is to create a movie theater reservation system using HTML, CSS, and JavaScript.

The system allows users to enter their personal information, allows the admin to create a seating arrangement, and allows users to reserve available seats. Reservation details are displayed dynamically on the page.

## Assignment Overview
According to the homework document, the system consists of three main parts:

- Left Part: User input form
- Center Part: Admin seating setup and user seat selection area
- Right Part: Reservation information panel :contentReference[oaicite:2]{index=2}

## Features

### 1. User Information Form
Users must enter the following information:

- Name
- Surname
- Email address
- Phone number
- Age

All fields are required and appropriate input types are used. After submitting the form, a user object is created with user information, role, and ticket price.

If the entered email address is `admin@admin.com`, the user role is set as admin. Otherwise, the role is set as a normal user. :contentReference[oaicite:3]{index=3}

### 2. Admin Interface
If the current user is an admin, the admin can:
- Enter the number of rows
- Enter the number of columns
- Generate a seating matrix by clicking the Set button

Each cell in the generated matrix represents a seat in the movie theater saloon.

### 3. User Interface
Users can select available seats after the seating arrangement is created.

Seat selection rules:
- Available seats can be selected by clicking.
- Selected seats turn green.
- Clicking a selected seat again cancels the reservation.
- Hovering over a selected seat shows the seat price as a tooltip.

The homework specifies that if the admin has not created the seating arrangement, the user interface must remain empty. :contentReference[oaicite:4]{index=4}

### 4. Ticket Price Calculation
Ticket price is calculated according to the user's age:

| Age Range | Ticket Price |
|---|---:|
| 0 <= Age < 18 | $10 |
| 18 <= Age < 26 | $15 |
| 26 <= Age < 65 | $25 |
| Age >= 65 | $10 |

### 5. Reservation Information Panel
The right part of the page displays:
- Current user's name
- Current user's surname
- Selected seats
- Total price

A Confirm button completes the reservation and displays a pop-up containing reservation information. :contentReference[oaicite:5]{index=5}

## Technologies Used
- HTML5
- CSS3
- JavaScript

## How to Run
1. Download or clone the project folder.
2. Open `index.html` in a web browser.
