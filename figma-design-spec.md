# Wolf Sport Management — Design Spec for Figma

## Color Palette
| Token         | HEX       | Usage                        |
|---------------|-----------|------------------------------|
| Gold          | `#D4A017` | Accent, CTAs, service cards  |
| Gold Light    | `#F0C040` | Hover states, highlights     |
| Black         | `#0A0A0A` | Primary background           |
| Dark          | `#111111` | Stats section background     |
| White         | `#FFFFFF` | Text, borders                |
| Gray          | `#888888` | Muted text                   |

## Typography
| Role         | Font          | Weight | Size           | Tracking |
|--------------|---------------|--------|----------------|----------|
| Display      | Bebas Neue    | 400    | 56–112px       | 2%       |
| Section Label| Bebas Neue    | 400    | 35px           | 10%      |
| Body         | Montserrat    | 300–400| 11–13px        | 0%       |
| Caption      | Montserrat    | 600    | 10px           | 20%      |
| Nav Links    | Montserrat    | 600    | 10px           | 15%      |

## Spacing System (8pt grid)
- Section padding: 80px top/bottom, 80px left/right (desktop)
- Card gap: 0px (flush grid)
- Component gap: 16px, 24px, 40px

## Layout Grid
- Desktop: 1440px max-width, 12-column grid
- Nav: 3-column (links | logo center | address)
- Hero: 2-column 50/50 split
- La Maison: 2-column 50/50 split  
- Services: 3-column equal
- FAQ: 3-column × 2-row grid
- Photos: 4-column masonry

## Sections (top to bottom)
1. **Nav** — fixed, backdrop blur, 92px height
2. **Hero** — full viewport, left text + right image card
3. **La Maison** — 65vh, text left + full-bleed photo right
4. **Services** — 3-card grid, each card = photo (4:3) + gold caption box
5. **Photos Gallery** — 4-col masonry, 400px total height
6. **Stats Bar** — dark bg, 5 metrics in a row
7. **FAQ** — gold background, 3×2 numbered grid
8. **Wolf Banner** — centered oversized wolf logo, dark bg
9. **Footer** — gold background, giant "WOLF SPORT MANAGEMENT" headline

## Component Notes
- Service cards: image hover = scale(1.05) with 500ms ease
- Nav links: uppercase, hover color = Gold
- All section titles: Bebas Neue, line-height 0.95
- Gold sections (FAQ, Footer): black text on gold background
- Wolf logo: always in Gold (#D4A017), never white
