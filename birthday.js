// EDIT HERE. Save this file and run npm run dev or npm run build.
// Keep the quotes. Write a backslash before any double quote inside a message.
const name = "Bhargavi"    // Recipient, including the writing animation and card
const sender = ""          // Your name, or leave blank for the original sign-off

export const birthday = {
  name,
  sender,
  birthYear: null, // Preview accepts any four-digit year between 1900 and today. Set e.g. "2001" for a specific year.
  printCaption: "My favourite smile", // Short handwritten line. Individual photo overrides go in slot four.
  printDate: "Birthday edition", // Replace with any date, or leave empty. Individual dates go in slot three.
  printPhoto: 2, // Photo number for the first print, starting at 1.
  voiceNote: "", // Optional. Put from-me.mp3 in site/audio and set this to "audio/from-me.mp3".
  photoReason: "I love your smile. Even in a photo, it makes me smile back.",
  cakeReason: "I love the way your happiness rubs off on me. When something good happens to you, it makes my day too.",
  wishReason: "I love that you have dreams of your own. I want to be there cheering when they come true.",
  fiveMessage: name + ", I still hope that one day we’ll sit together, share a piece of cake and laugh about the two little bears who got there before us.",
  balloonReason: "I love how a little conversation with you can turn an ordinary day into one I want to remember.",
  gardenReason: "I love that just seeing your name on my screen makes me smile, even before I read what you wrote.",
  portraitMessage: "If I could give you one thing today, it would be a moment to see yourself through my eyes.",
  favourites: [1,2,3,4,5], // Photo numbers in the orbit, starting at 1.
  notes: [
    "I’ve only seen you from a distance. I’d love for our first hello in person to be a little shy and a little funny.",
    "I love that seeing your name on my screen is enough to make me smile.",
    "I admire the dreams you’re making your own. I hope I get to cheer you on.",
    "Someday, I’d love to sit across from you and hear you tell me about your day.",
    "My little wish? To share a slice of cake with you and save you the strawberry."
  ],
  // Drop your pictures in site/photos/. Use their exact filenames below.
  // Keep 1–10 rows. The first is the main portrait. Remove unused rows.
  photos: [
    ["01.webp", "This smile deserves its own constellation."],
    ["02.webp", "I could listen to that laugh all day."],
    ["03.webp", "My favourite view, even by the ocean."],
    ["04.webp", "Somehow, you always outshine the lights."],
    ["05.webp", "I hope today gives you a hundred reasons to smile."],
    ["06.webp", "Here’s to all the places I hope we’ll see together."],
    ["07.webp", "I love the little worlds you get lost in."],
    ["08.webp", "You make an ordinary afternoon feel like spring."],
    ["09.webp", "I hope you know how beautiful you are."],
    ["10.webp", "And here’s to every birthday still to come."]
  ],
  wishes: [
    "Laughter that makes your stomach hurt and ruins every serious photo.",
    "Ordinary days that turn into your favourite memories.",
    "Victories for every dream you’ve been quietly working towards.",
    "Endless little reasons to fall in love with life."
  ],
  bearNote: "You found the little note I tucked between their paws. Someday, I’d love to walk beside you and take the long way home, just so we could talk a little longer.",
  letter: [
    "I sat down to write a birthday message and kept getting distracted thinking about your smile. Somewhere along the way, a little message became a whole universe.",
    "So here it is. A place where the stars carry your wishes, and even two little bears get excited about your birthday.",
    "I hope this year brings you the things you’ve been quietly wishing for. And I hope you know how much I love getting to be part of your ordinary days, too.",
    "When you blew out those candles, I made a wish of my own.",
    "I hope that when we’re eighty, you’re still laughing at me for trying to steal the first bite of your birthday cake.",
    "Happy birthday, my " + name + "."
  ],
  signature: sender.trim() ? "I love you ♡ — " + sender.trim() : "I love you ♡"
}

