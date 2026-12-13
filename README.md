# Frontend Mentor - Interactive pricing component solution

This is my solution to the [Interactive pricing component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-pricing-component-t0m8PIyY8). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users are be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Use the slider and toggle to see prices for different page view numbers

### Screenshot

![](./interactive-pricing-component-screenshot.png)

### Links

- Solution URL: [Github](https://github.com/WesSno/Interactive-Pricing-Component)
- Live Site URL: [Netlify](https://kbk-interactive-pricing-component.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned

- Through this project, I have learnt how to build a slider (slider for selecting prices) and how to use React state to manage it so that it functions effectively.

```jsx
<div className="slider-container w-full px-6 sm:row-start-2 sm:col-span-full ">
  <input
    type="range"
    id="traffic-slider"
    min="0"
    max="4"
    step="1"
    value={sliderValue}
    onChange={(e) => setSliderValue(Number(e.target.value))}
    aria-label="select monthly pageviews"
    className="w-full appearance-none outline-none rounded-2xl h-2  cursor-pointer"
    style={{
      background: `linear-gradient(
              to right,
              #10d5c2 0%,
              #10d5c2 ${progress}%,
              #eef0fa ${progress}%,
              #eef0fa 100%
              )`,
    }}
  />
</div>
```

### Useful resources

- [Frontend Mentor](https://www.frontendmentor.io/home) - This resource provided me with the starter files and guidelines for the project.

### AI Collaboration

With the help of ChatGPT, I got to know and understand how to build the price slider. It explained to me the various parts of the slider to me and how to manage it using React state so that it is in a controlled state.

## Author

- Website - [Kofi Baafi Kwatia](https://github.com/WesSno)
- Frontend Mentor - [@WesSno](https://www.frontendmentor.io/profile/WesSno)
