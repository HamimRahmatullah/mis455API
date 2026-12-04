RECIPE EXPLORER - THEMEALDB API PROJECT
=======================================

FILES
-----
index.html  - Website structure
style.css   - Purple and coral website design
script.js   - Search and API functionality

HOW TO RUN
----------
1. Extract the ZIP file.
2. Open the folder in Visual Studio Code.
3. Open index.html with Live Server.
4. The page automatically searches for beef.
5. Search for another meal using the search box.

API
---
TheMealDB search endpoint:
https://www.themealdb.com/api/json/v1/1/search.php?s=beef

The search text is added dynamically to the API URL.
Only the first five results are displayed.
Meal images are loaded from the strMealThumb value returned by TheMealDB.

An internet connection is required to load meal data and images.
