### SavePoint

> a little world that shows my progress as a developer.

Savepoint is my interactive pixel art portfolio. Instead of making another portfolio, i thought it'd be more fun to make it something like a game where you can actually walk around, explore my skills, interact with things and play the games I've made.

**[Explore Savepoint here!](https://a-gamified-portfolio-website.vercel.app)**

![Savepoint](screenshots/overview.png)

## Features

- A custom pixel art tileMap designed in Tiled.
- Four-directional player movement with running and idle animations.
- Player takes out his phone when you leave him idle for a while(yeah he is addicted js like me).
- Custom wall and furniture collisions with foreground rendering cause i wanted to make it detailed.
- Smooth camera following and adjustable zoom.
- 7 interactive arcade cabinets showcasing my projects.
- 7 ambient musc tracks with randomized playback, fading and ocasional silence.
- playable itch.io games and embedded websites.
- Expandable project descriptions, tech stacks and Github links.
- Maximizable proejct windows.
- A dedicated area showcasing my technical skills.
- Interactive social links and email copying.
- Volume and mure settings saved across vitis, and keynoard, mouse and mobile touch support.

### A lil look around

### The Arcade

Walk up to an arcade machine and interact with it to explore one of my projects.

![Arcade](screenshots/arcade.png)

![playing](screenshots/game-preview.png)

### Skills

A small dedicated space for the tech stacks and tools I've been working with.

![Skills room](screenshots/skills.png)

### Socials

a little corner where you can find me on other platforms, check out my work or follow me on instagram. just walk up to an icon and interact with it!

![Socials room](screenshots/socials.png)

### **Very important feature**

You can even go admire yourself in the mirror or leave Adam idle long enough for him to start scrolling on his phone. peak gameplay.

<p>
    <img src="screenshots/mirror.png" width="286" />
    <img src="screenshots/phone.png" width="286"  />
</p>

## Controls

| Input | Action |
|---|---|
| WSAD / Arrow keys | Move around |
| Hold left mouse button | Move towards the cursor |
| Touch and hold | Move on mobile |
| E / Click or tap a nearby arcaed | Open a project |
| Escape / close button | Close a project |
| + / - buttons | Zoom in or out |
| Audio controls | adjust volume or mute music |

## Tech Stack

- **JavaScript**  - game logic
- **KAPLAY** - Game engine, rendering and collisions
- **React** - user interface
- **Jotai** - statem mangagment
- **Tiled** - map design and object placement
- **HTML & CSS** - layout and styling
- **VIte** - development and build tooling
- **itch.io** - playable game intergration
- **Vercel** - hosting

## Running locally
Make sure u have node.js and npm installed.

```
git clone https://github.com/shiz1ee/Savepoint.git
cd Savepoint
npm install
npm run dev
```

To create and preview a production build
```
npm run build
npm run preview
```

## Credits

- [Modern Interiors — LimeZu](https://limezu.itch.io/moderninteriors)
- [House Interior Tileset 32x32 — Graduation Cat](https://graduation-cat.itch.io/house-interior-tileset-32x32)
- [Atmospheric Adventures — Rosentwig](https://rosentwig.itch.io/atmospheric-adventures-freebie)

## License 
The source code is licensed under the MIT License. Check out the LICENSE file for more info.