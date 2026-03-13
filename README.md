# 📸 Photo Gallery Web App

A responsive Photo Gallery application built using **React, Vite, and Tailwind CSS**.  
The app fetches photos from a public API, displays them in a responsive grid layout, allows users to search photos by author name in real time, and lets users mark photos as favourites.

---

## 🚀 Features

- Fetch photos from Picsum Photos API
- Responsive image grid layout
- Real-time search filter by author name
- Favourite photos using heart icon
- Favourites persist using localStorage
- Loading spinner while fetching data
- Error handling for failed API requests
- Clean UI built using Tailwind CSS

---

## 🛠 Tech Stack

- React
- Vite
- Tailwind CSS
- React Hooks
- Picsum Photos API

---

## 📦 API Used

Picsum Photos API

https://picsum.photos/v2/list?limit=30

The application fetches **30 photos on page load** and displays them in a gallery.

---

## 📱 Responsive Grid

The gallery layout adjusts automatically depending on screen size.

| Device | Columns |
|------|------|
| Mobile | 1 Column |
| Tablet | 2 Columns |
| Desktop | 4 Columns |

This ensures the gallery works smoothly across all devices.

---

## 🔎 Search Feature

The search bar allows users to filter photos **in real time** by the author's name.

- No page reload
- No additional API calls
- Filters already fetched data

React hooks used:

- `useCallback`
- `useMemo`

---

## ❤️ Favourites Feature

Users can mark photos as favourites using the heart icon.

Features:

- Toggle favourites
- Managed using **useReducer**
- Persisted using **localStorage**
- Favourites remain saved after page refresh

---

## ⚙️ Custom Hook

A custom hook called **useFetchPhotos** is used to separate data fetching logic from UI components.

The hook returns:
-photos
-loading
-error

Responsibilities:

- Fetch photos from API
- Manage loading state
- Handle API errors

---

## 🧠 React Hooks Used

| Hook | Purpose |
|-----|------|
| useState | Manage search input |
| useEffect | API fetching & localStorage persistence |
| useReducer | Manage favourites state |
| useCallback | Memoize search handler |
| useMemo | Optimize filtering logic |

---

---

## ▶️ Installation

Clone the repository:
`git clone https://github.com/Dubey123f/Photo-Gallery`

---

## 🎥 Video Explanation

A short screen recording explaining the project implementation is included with the submission.

The video demonstrates:

- Application working
- Search filtering
- Favourite toggling
- localStorage persistence
- Custom hook implementation
- useReducer logic
- useCallback and useMemo usage

---

## 📌 Learning Outcomes

This project demonstrates:

- React component architecture
- Custom hooks
- Reducer-based state management
- Performance optimization using memoization
- Responsive UI design using Tailwind CSS

---

