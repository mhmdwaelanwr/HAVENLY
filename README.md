# HAVENLY

DEPI graduation project - a real estate website for browsing, saving and comparing properties and contacting owners or agents.

- [Website](https://havenly-kappa.vercel.app)
- [Frontend repository](https://github.com/mhmdwaelanwr/HAVENLY)
- [Backend API](https://github.com/mhmdwaelanwr/HAVENLY-API)
- [Figma project](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=0-1)

## Team and task distribution

Each member is responsible for the tasks below. Use your own branch in both repos and agree on shared changes before editing someone else's part.

### Mohamed Anwar - Home & Shared Layout

GitHub: [@mhmdwaelanwr](https://github.com/mhmdwaelanwr)  
Branch: [`dev/mohamed-anwar`](https://github.com/mhmdwaelanwr/HAVENLY/tree/dev/mohamed-anwar) | [API branch](https://github.com/mhmdwaelanwr/HAVENLY-API/tree/dev/mohamed-anwar)

- Home page
- Header and navbar
- Footer
- Light/dark mode

Figma: [Home](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-13) | [Header & Navbar](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1752) | [Design system](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=12-6)

The footer is part of the shared layout. Follow the colors and fonts in the design system.

Backend: repository setup, database connection, team access and integration.

### Ahmed Sayed - Property Discovery

GitHub: [@AhmedElsayedoscar](https://github.com/AhmedElsayedoscar)  
Branch: [`dev/ahmed-said`](https://github.com/mhmdwaelanwr/HAVENLY/tree/dev/ahmed-said) | [API branch](https://github.com/mhmdwaelanwr/HAVENLY-API/tree/dev/ahmed-said)

- Properties page
- Property details page
- Search, filters and sorting
- Property card

Figma: [Properties](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-264) | [Property Details](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-518)

Backend: Property model, get all properties, get a single property and filters. Agree on the Property model with Omar and Mohamed Ahmed.

### Ali Mohamed - Saved Properties

GitHub: [@3lymokh](https://github.com/3lymokh)  
Branch: [`dev/ali-mokhtar`](https://github.com/mhmdwaelanwr/HAVENLY/tree/dev/ali-mokhtar) | [API branch](https://github.com/mhmdwaelanwr/HAVENLY-API/tree/dev/ali-mokhtar)

- Favorites page
- Compare properties
- Recently viewed
- Contact agent / enquiry

Figma: [Favorites](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-685) | [Compare Properties](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-873) | [Contact Owner / Agent](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1126) | [Enquiry Sent](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=46-122)

Use the same property cards and shared styles for Recently Viewed; there is no separate screen link in our current list.

Backend: favorites, compare, recently viewed and enquiries.

### Abd-hafez Khalid - Authentication

GitHub: [@ABDOelmasry6677](https://github.com/ABDOelmasry6677)  
Branch: [`dev/abd-hafez-khaled`](https://github.com/mhmdwaelanwr/HAVENLY/tree/dev/abd-hafez-khaled) | [API branch](https://github.com/mhmdwaelanwr/HAVENLY-API/tree/dev/abd-hafez-khaled)

- Login page
- Register page
- User profile
- Authentication and protected routes

Figma: [Login](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1158) | [Register](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1183) | [User Profile](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1214)

Backend: User model, register, login and authentication middleware.

### Omar Sayed - Property Forms

GitHub: [@omarrsaidd18](https://github.com/omarrsaidd18)  
Branch: [`dev/omar-said`](https://github.com/mhmdwaelanwr/HAVENLY/tree/dev/omar-said) | [API branch](https://github.com/mhmdwaelanwr/HAVENLY-API/tree/dev/omar-said)

- Add property
- Edit property
- Form validation
- Image upload and create/update operations

Figma: [Add Property](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1489) | [Edit Property](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1620) | [Property Published](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=46-141)

Backend: property form validation and image upload. Work with Mohamed Ahmed on create/update and Ahmed on the shared Property model.

### Mohamed Ahmed - Owner Management & General Pages

GitHub: [@MOHAMED-BON](https://github.com/MOHAMED-BON)  
Branch: [`dev/mohamed-ahmed`](https://github.com/mhmdwaelanwr/HAVENLY/tree/dev/mohamed-ahmed) | [API branch](https://github.com/mhmdwaelanwr/HAVENLY-API/tree/dev/mohamed-ahmed)

- Dashboard
- My listings
- Contact page
- About page
- Not found page
- Delete property

Figma: [Owner Dashboard](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1361) | [My Listings](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1422) | [Contact](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1262) | [About](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-1308) | [Empty / Loading / Error States](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=12-5)

Backend: dashboard CRUD and authorization middleware. Coordinate create/update with Omar and authentication with Abd-hafez.

## Figma links for everyone

- [Full project / desktop screens](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=0-1)
- [Project structure](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=42-27)
- [Page sequence](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=44-2)
- [Clickable prototype](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=23-21)
- [Discovery & Accounts](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=12-2)
- [Owner Management](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=12-3)
- [Mobile designs](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=12-4)
- [Empty / Loading / Error States](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=12-5)
- [Design system & components](https://www.figma.com/design/oIrACrpIy1IYTRkIpWrvxi/Untitled?node-id=12-6)

Favorites and Compare are our version of the cart. Contact Owner / Agent is our version of checkout. We don't have online property payments.

## Team rules

- Update your branch from main before starting. Work on your own branch, commit your own changes and open a pull request. Do not push directly to main; the leader reviews and merges PRs.
- Follow the assigned Figma screens and shared design system. Keep the same fonts, colors and components in light and dark mode. Do not redesign pages on your own.
- Keep the current folder structure and use the React, Tailwind and CSS approach we learned in DEPI. Do not add new libraries or change the stack without agreement.
- Do not add GitHub Actions, workflow files under `.github/workflows`, or other CI/CD automation. Keep the existing Vercel deployment setup unchanged unless the team agrees.
- Check desktop, mobile and both light/dark modes.
- Test your features and fix bugs before opening a pull request.
- Connect your frontend features to the agreed API endpoints when they are ready.
- Don't change another member's part without discussing it first. Keep passwords and .env files out of GitHub.

The backend task split above is pending instructor confirmation. See the [API repository](https://github.com/mhmdwaelanwr/HAVENLY-API) for the backend setup.


## Run locally

React + Vite

```bash
npm install
npm run dev
```

## Shared design

- DM Sans for body text and Playfair Display for headings.
- Use the existing colors and radius variables in `src/index.css` for both themes.
- Use `PropertyImage` for property photos. Keep the listing's own image; the local illustrations are fallbacks only.
- Use `property-panel`, `property-button` and `property-input` for listing-related pages.
