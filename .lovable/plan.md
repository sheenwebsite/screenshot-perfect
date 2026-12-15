# Rohan & Vaishnavi — Premium Digital Wedding Invitation

## Experience
Build a new, mobile-first wedding invitation website that feels like a cinematic, professionally illustrated Indian invitation rather than a conventional landing page. The guest journey will be:

```text
Illustrated haveli opening → invitation and family details → live countdown
→ reception and directions → RSVP → family compliments
```

## Visual direction
- Use warm ivory, muted sage, dusty rose, antique gold, deep burgundy, and marigold orange, with elegant calligraphy paired with a readable serif typeface.
- Generate original, sophisticated artwork for a pastel sage-and-ivory Rajasthani haveli, including arched wooden doors, balconies, windows, marigold torans, street lamps, trees, and a traditional street setting. No stock photography or generic placeholder imagery.
- Add restrained rangoli, mandala, floral borders, decorative dividers, rose petals, and golden particles throughout the experience.
- Keep animation elegant and performant: a gentle house reveal, swaying garlands, falling petals, and a slow door-opening sequence that reveals the invitation message and “ENTER THE WEDDING” button.
- Respect reduced-motion preferences by shortening or removing nonessential movement while keeping every section and control usable.

## Invitation content
Preserve the supplied wording and names exactly:
- Opening message: “With the blessings of our families”, “ROHAN & VAISHNAVI”, and “Together with our families, we invite you to celebrate our special day.”
- Invocation lines: “॥ Shree Ganeshaya Namaha ॥”, “॥ Shree Mangesh Mahalaxmi Prasanna ॥”, and “॥ Shree Ram Prasanna ॥”.
- Groom’s parents: “Sou. Beena & Shri. Mangesh R. Saraph of Belagavi.”
- Groom: “ROHAN”, with “(Grand S/o. Late Smt. Veena & Late Shri. Ramkrishna P. Saraph)”.
- Bride: “CS VAISHNAVI”, with “(D/o. Sou. Urmila & Shri. Bhaskar Phatarphod of Belagavi)”.
- Reception: Friday, 18 December 2026, 12:30 PM–3:30 PM.
- Venue: Majestic Avenue, Khanapur Road, Udyambag, Belagavi, Karnataka.
- Closing compliments from “Sou. Dr. Diptee & Shri. Ashish M. Saraph” and “Saraph Family, Relatives & Friends”.
- Special request: “No Presents & Bouquets Please”.

## Working features
- **Enter the wedding:** move smoothly from the opening scene into the full invitation without a page reload.
- **Live countdown:** calculate days, hours, minutes, and seconds to the reception start on 18 December 2026 at 12:30 PM in Belagavi’s local time; update every second with subtle numeral transitions and a graceful state after the celebration begins.
- **Directions:** open the supplied Google Maps destination, https://maps.app.goo.gl/MZF47KWXZyhvHtGu8, from a prominent accessible button.
- **Optional music:** provide an elegant generated Indian instrumental with flute, sitar, and soft percussion, plus a clearly visible play/pause control. Audio starts only after the visitor chooses to play it and never autoplays.
- **RSVP:** collect guest name, number of guests, attending/not attending, and an optional personal message. Validate the fields, prevent duplicate accidental submissions while submitting, and show clear pending, success, and failure feedback. Confirm success only after storage succeeds.

## Technical implementation
- Scaffold a TanStack Start web app using React, TypeScript, and Tailwind CSS; use Framer Motion for scene and section animation and Lucide icons for controls.
- Organize the experience into focused opening-scene, invitation, countdown, event-details, RSVP, music, and closing-section components.
- Enable Lovable Cloud and create an RSVP table with guest name, guest count, attendance, optional message, and submission timestamp. Allow guests to insert their own response but not publicly read responses.
- Create original wedding-house artwork and music with Lovable’s media tools, store them as app assets, and optimize visual and audio loading for mobile connections.
- Add invitation-specific page title, description, social-sharing metadata, and favicon; use semantic headings, keyboard-accessible controls, visible focus states, suitable contrast, and descriptive labels.
- Keep decorative layers non-interactive, avoid scroll blocking, and ensure the experience works on Android, iPhone, tablets, and desktop.

## Verification
- Check the complete journey in the running app at phone and desktop sizes, including opening the doors, entering the invitation, music control, and the directions link.
- Test countdown values against the specified reception date and time, including behavior after the date passes.
- Test RSVP validation, successful storage in Lovable Cloud, and failure handling without displaying a false success message.
- Confirm reduced-motion behavior, keyboard navigation, absence of autoplay, and a clean production build with no runtime errors.
