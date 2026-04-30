# Snap Recipe

Take a photo of the ingredients you have at home and get instant recipe ideas — no cooking knowledge required.

## What does it do?

You open the app, point your camera at whatever food you have in your fridge or on your counter, take a shot, and Snap Recipe tells you exactly what you can cook with it. No typing, no searching — just snap and cook.

## How to use it

1. **Choose your meal type** — breakfast, lunch, dinner, dessert, snack, or let the app surprise you.
2. **Pick a dietary preference** *(optional)* — vegetarian, vegan, gluten-free, or none.
3. **Take a photo or upload one** — point your camera at your ingredients or pick an image from your gallery.
4. **See your recipes** — the app detects the ingredients and generates 3 ready-to-cook recipes with photos, cooking time, and servings.
5. **Open any recipe** — get the full ingredient list and step-by-step instructions.
6. **Want more options?** — tap "Show more recipes" to get 3 different suggestions from the same photo.

## Why Snap Recipe?

- No need to know what to cook — the app figures it out for you.
- Reduce food waste by using what you already have.
- Works on mobile, fully optimized for your phone.
- Free to use.

---

## Tech stack

- **Next.js 16** — web framework
- **Groq API** (Llama 4 Scout) — reads the image, detects ingredients, and generates recipes
- **Unsplash API** — fetches a matching photo for each recipe card
- **Tailwind CSS** — styling

## How recipes and images are generated

```
1. You take or upload a photo of your ingredients

2. The image is compressed on your device (max 800px, JPEG)

3. The image is sent to the server

4. Groq AI (Llama 4 Scout) reads the image and returns:
   - A list of detected ingredients
   - 3 recipes using only those ingredients (name, time, servings, steps)

5. For each recipe, Unsplash is searched by dish name to fetch a matching photo
   - 10 photo candidates are fetched per recipe
   - Duplicates are removed so each recipe card shows a different image

6. Everything is sent back to your screen
```
