***Why I Built This***

I built the Meals App to master the core fundamentals of React Native and mobile architecture. I wanted to move beyond basic "Single Page" apps and create something functional that handled complex data flow, multi-screen navigation, and a polished user interface. My goal was to understand how to transform a static list of data into an interactive, visual experience that feels like a professional native app.

***What I Did***

I architected the app using a Stack Navigation pattern, allowing users to drill down from high-level food categories to specific recipes. I built a reusable component library—including custom MealItem, MealInfo, and Subtitle components—to keep the code DRY (Don't Repeat Yourself). I also implemented logic to dynamically filter meals based on category IDs and passed complex data objects across screens using React Navigation's route parameters.

***What I Learned (The Hard Way)***

This project was a masterclass in debugging. My biggest takeaways were:

**Mobile Image Nuances:**
I discovered that mobile devices handle images differently than browsers. I learned how to troubleshoot broken URLs and why certain CDN links work better for mobile rendering than others.

**The Power of Destructuring:**
I spent time chasing a "silent" crash that turned out to be a missing id prop in my destructuring. This taught me to be incredibly disciplined with how I pass and receive props in functional components.

**State & Navigation Sync:**
I learned how to use useLayoutEffect to synchronize the header title with the selected category, ensuring the UI always reflects the current state of the app.

**Persistence:** 
I learned that sometimes the "bug" isn't in your logic, but in the cache. Sometimes I'd write some code and get a "ghost" error, even have AI look at the code but still there'd be no solution. When this would happen, I'd have to move my app from my machine to online (from VS Code to Snack Expo).
