import { Category, Product } from '../models/products';
import { UserReview } from '../models/user-review';

/** Unsplash image, cropped and compressed for product cards and detail pages. */
const img = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?w=900&h=900&fit=crop&auto=format&q=75`;

type ReviewTuple = [userName: string, rating: number, title: string, comment: string, date: string];

function product(
  id: number,
  category: Category,
  name: string,
  description: string,
  price: number,
  photoId: string,
  inStock: boolean,
  reviews: ReviewTuple[],
): Product {
  return {
    id,
    category,
    name,
    description,
    price,
    imageUrl: img(photoId),
    inStock,
    reviews: reviews.map(
      ([userName, rating, title, comment, reviewDate], index): UserReview => ({
        id: id * 100 + index + 1,
        productId: id,
        userName,
        rating,
        title,
        comment,
        reviewDate,
      }),
    ),
  };
}

const BASE_PRODUCTS: Product[] = [
  // ---------------------------------------------------------------- hardware
  product(
    1,
    'hardware',
    'Horizon 27" QHD Gaming Monitor',
    '27-inch 1440p IPS panel at 170 Hz with 1 ms response, HDR400 and a height-adjustable stand.',
    329.0,
    'photo-1626218174358-7769486c4b79',
    true,
    [
      ['Maya Okafor', 5, 'Colors pop, motion stays sharp', 'Coming from a 60 Hz office screen, the jump to 170 Hz is huge. No backlight bleed on my unit.', '2026-10-02'],
      ['Jonas Lindqvist', 4, 'Great panel, basic speakers', 'Picture quality is excellent for the price. The built-in speakers are thin, so plan on headphones.', '2026-08-19'],
      ['Priya Raman', 5, 'Stand is genuinely adjustable', 'Height, tilt and swivel all work smoothly. Finally a monitor I did not have to prop up on books.', '2026-06-11'],
      ['Diego Fuentes', 4, 'HDR is just okay', 'SDR gaming looks fantastic. HDR400 is more of a bonus than a reason to buy, which is expected at this price.', '2026-04-27'],
    ],
  ),
  product(
    2,
    'hardware',
    'Lumen Tower Mid-ATX Case',
    'Tempered-glass mid-tower with three pre-installed ARGB fans, tool-less drive bays and front USB-C.',
    119.0,
    'photo-1587302912306-cf1ed9c33146',
    true,
    [
      ['Hana Sato', 5, 'Easy first build', 'Cable routing channels made my first build tidy without much effort. The fans are quiet at idle.', '2026-09-14'],
      ['Theo Marchetti', 4, 'Looks great, glass collects dust', 'Airflow is solid and the lighting syncs with my board. Expect to wipe the glass panel every week.', '2026-07-03'],
      ['Amara Nwosu', 5, 'Room for a big GPU', 'Fits a triple-fan graphics card with space to spare. Front USB-C works at full speed.', '2026-03-22'],
    ],
  ),
  product(
    3,
    'hardware',
    'Vortex RX Dual-Fan Graphics Card',
    '12 GB graphics card for high-refresh 1440p, with a dual-fan cooler that stops at idle.',
    449.0,
    'photo-1591488320449-011701bb6704',
    false,
    [
      ['Lukas Brenner', 5, 'Big upgrade at 1440p', 'Most of my library runs above 100 fps on high settings. Fans stay off while browsing.', '2026-08-30'],
      ['Sofia Kowalski', 4, 'Fast, slightly loud under load', 'Performance is exactly as advertised. Under heavy load the fans are audible but not annoying.', '2026-07-12'],
      ['Ravi Menon', 4, 'Check your power supply', 'Runs great on a 650 W unit. It is a long card, so measure your case before ordering.', '2026-05-05'],
      ['Elena Duarte', 5, 'Cool and stable', 'Never went above 70 °C in long sessions. No crashes or driver issues so far.', '2026-02-16'],
    ],
  ),
  product(
    4,
    'hardware',
    'Crimson Arena Gaming Chair',
    'High-back chair with 4D armrests, 155° recline, cold-cure foam and a removable lumbar pillow.',
    259.0,
    'photo-1770194993269-2521ad916c23',
    true,
    [
      ['Kai Nakamura', 5, 'Long sessions without back pain', 'The lumbar pillow sits exactly where I need it. Six-hour weekends are comfortable now.', '2026-11-08'],
      ['Nadia Haddad', 4, 'Firm seat, takes a week to settle', 'The foam is firm at first and softens after a few days. Assembly took about 30 minutes.', '2026-09-25'],
      ['Owen Gallagher', 5, 'Armrests move in every direction', 'I can set the armrests flush with my desk, which helped my shoulders a lot.', '2026-06-02'],
      ['Lucía Romero', 3, 'Runs warm', 'Well built and comfortable, but the faux leather gets warm in summer. Fine with the AC on.', '2026-07-21'],
      ['Felix Wagner', 4, 'Solid for the price', 'Feels sturdier than chairs that cost twice as much. The recline lock is reassuring.', '2026-03-14'],
    ],
  ),
  product(
    5,
    'hardware',
    'Dual Controller Charging Dock',
    'Drop-in charging stand for two wireless controllers, with status lights and a weighted base.',
    29.99,
    'photo-1786537266393-6fc0245e1fa4',
    true,
    [
      ['Grace Mensah', 5, 'Controllers always ready', 'I drop them in after playing and they are full by the next evening. Lights are not too bright.', '2026-10-17'],
      ['Mateo Silva', 4, 'Clean on the desk', 'Takes up less room than two cables. The base is heavy enough that it does not slide around.', '2026-08-04'],
      ['Ingrid Holm', 4, 'Easy to use', 'Contacts line up without fiddling. Would like a USB-C cable included instead of USB-A.', '2026-05-29'],
    ],
  ),
  product(
    6,
    'hardware',
    'Pixel Hall Bartop Arcade',
    'Two-player bartop cabinet with a 17" screen, arcade sticks, eight buttons per side and HDMI out.',
    599.0,
    'photo-1572289758057-3e0f4327833b',
    true,
    [
      ['Samir Haddou', 5, 'The centerpiece of our living room', 'Guests always end up crowding around it. Sticks and buttons feel like the real thing.', '2026-11-29'],
      ['Chloe Bennett', 5, 'Worth the space', 'Built like furniture, and the side art looks even better in person.', '2026-09-06'],
      ['Arjun Kapoor', 4, 'Heavy, plan the delivery', 'Fantastic once it is set up. It is heavy, so have a second person around on delivery day.', '2026-07-15'],
      ['Mila Novak', 4, 'Great sound for the size', 'Speakers are louder than expected. The menu could be simpler to navigate.', '2026-04-03'],
    ],
  ),

  // ------------------------------------------------------------- peripherals
  product(
    7,
    'peripherals',
    'Nova Pro Wireless Controller',
    'Low-latency wireless controller with hall-effect sticks, two rear paddles and 30-hour battery life.',
    64.99,
    'photo-1774103249154-32adc0bf71a7',
    true,
    [
      ['Daniel Osei', 5, 'No stick drift', 'Hall-effect sticks were the reason I bought it, and they feel precise after months of use.', '2026-10-21'],
      ['Isabel Moreau', 4, 'Paddles are a game changer', 'Mapping jump to the rear paddles changed how I play shooters. The triggers could be a bit shorter.', '2026-08-11'],
      ['Tomás Herrera', 5, 'Battery lasts all week', 'I charge it once a week with daily play. Pairing is instant.', '2026-06-18'],
    ],
  ),
  product(
    8,
    'peripherals',
    'Keystone 75% Mechanical Keyboard',
    'Compact hot-swap keyboard with pre-lubed linear switches, PBT keycaps and a gasket-mounted plate.',
    89.0,
    'photo-1618384887929-16ec33fab9ef',
    true,
    [
      ['Leah Goldberg', 5, 'Sounds amazing out of the box', 'Deep, muted typing sound without any mods. The orange accent keys are a nice touch.', '2026-09-30'],
      ['Victor Almeida', 5, 'Perfect size for gaming', 'Leaves plenty of room for wide mouse swipes but keeps the arrow keys.', '2026-07-26'],
      ['Yuki Tanaka', 4, 'Software is basic', 'Hardware is excellent. The remapping app works but looks dated.', '2026-05-13'],
      ['Ben Carter', 4, 'Hot-swap makes it future-proof', 'Swapped a few switches in minutes. Stabilizers are well tuned, no rattle on the space bar.', '2026-02-08'],
    ],
  ),
  product(
    9,
    'peripherals',
    'Featherline Ultralight Mouse',
    '58 g wireless mouse with a 26K DPI sensor, optical switches and PTFE feet.',
    69.0,
    'photo-1615663245857-ac93bb7c39e7',
    true,
    [
      ['Aisha Rahman', 5, 'Light and accurate', 'Flick shots feel effortless. The sensor never skips, even on fast swipes.', '2026-11-12'],
      ['Marco Bianchi', 4, 'Better for medium hands', 'Great mouse, but with large hands I find it a little short for a palm grip.', '2026-08-23'],
      ['Freya Nilsson', 5, 'Glides beautifully', 'The feet are smooth right away on a cloth pad. Battery lasts around two weeks.', '2026-06-07'],
    ],
  ),
  product(
    10,
    'peripherals',
    'Echo 7.1 Wired Gaming Headset',
    'Closed-back headset with 50 mm drivers, virtual 7.1 surround, memory-foam pads and a detachable mic.',
    59.0,
    'photo-1610041321327-b794c052db27',
    true,
    [
      ['Noah Fischer', 4, 'Footsteps are easy to place', 'Surround mode helps in competitive shooters. Music sounds better with it turned off.', '2026-10-05'],
      ['Camila Ortiz', 5, 'Comfortable with glasses', 'The memory foam does not press my glasses into my head. Wore it for a whole evening.', '2026-08-17'],
      ['Ethan Brooks', 4, 'Clear mic', 'Friends say I sound clearer than on my old headset. The cable is long, which is handy.', '2026-06-29'],
      ['Sara Lindgren', 3, 'Clamps a little tight', 'Good sound for the price, but the clamp force was strong for the first couple of weeks.', '2026-03-09'],
    ],
  ),
  product(
    11,
    'peripherals',
    'Broadcast USB Microphone',
    'Cardioid USB-C microphone with a boom arm, shock mount and zero-latency headphone monitoring.',
    119.0,
    'photo-1590602847861-f357a9332bbc',
    true,
    [
      ['Jade Wilson', 5, 'Stream audio leveled up', 'Viewers noticed the difference on the first stream. The boom arm is sturdy.', '2026-09-03'],
      ['Omar Aziz', 4, 'Picks up keyboard noise', 'Voice is warm and clear. Keep it pointed away from a clicky keyboard.', '2026-07-08'],
      ['Clara Becker', 5, 'Plug and play', 'Worked instantly with my streaming software and the gain knob is easy to reach.', '2026-04-14'],
    ],
  ),
  product(
    12,
    'peripherals',
    'Apex Direct-Drive Racing Wheel',
    'Direct-drive wheel base with 8 Nm of force feedback, a quick-release rim and load-cell pedals.',
    549.0,
    'photo-1771920800290-53f22e5ac3f8',
    false,
    [
      ['Lorenzo Ricci', 5, 'You feel every curb', 'Force feedback is detailed and smooth. Lap times dropped within a week.', '2026-10-27'],
      ['Emily Foster', 5, 'Pedals are the hidden star', 'The load-cell brake makes trail braking finally consistent.', '2026-08-01'],
      ['Hugo Lambert', 4, 'Needs a solid rig', 'Too strong for a regular desk clamp. On a proper cockpit it is excellent.', '2026-05-20'],
      ['Anya Petrova', 5, 'Quick release is handy', 'Swapping rims for rally and formula games takes seconds.', '2026-03-02'],
    ],
  ),

  // ----------------------------------------------------------------- apparel
  product(
    13,
    'apparel',
    'Respawn Heavyweight Hoodie',
    '420 gsm brushed-fleece hoodie in heather grey, with a lined hood and ribbed cuffs.',
    54.0,
    'photo-1556821840-3a63f95609a7',
    true,
    [
      ['Mia Johansson', 5, 'Thick and cozy', 'Heavier than most hoodies I own and it has not pilled after many washes.', '2026-11-03'],
      ['Lucas Moreira', 4, 'Order your usual size', 'Relaxed fit without being baggy. The hood holds its shape.', '2026-09-16'],
      ['Zara Ahmed', 5, 'My go-to for long sessions', 'Warm enough for a cold room, soft enough to wear all day.', '2026-02-24'],
    ],
  ),
  product(
    14,
    'apparel',
    'Final Boss Leather Jacket',
    'Classic biker jacket in soft black faux leather, with an asymmetric zip and quilted lining.',
    139.0,
    'photo-1551028719-00167b16eac5',
    true,
    [
      ['Adrian Kowal', 5, 'Looks far more expensive', 'The finish looks like real leather and the zips feel solid.', '2026-10-10'],
      ['Nora Eriksen', 4, 'Slim fit', 'Fits close to the body. Size up if you want to wear a hoodie underneath.', '2026-08-26'],
      ['Gabriel Costa', 4, 'Great for events', 'Wore it to a launch party and got plenty of compliments. Slightly stiff at first.', '2026-04-18'],
    ],
  ),
  product(
    15,
    'apparel',
    'Combo Meter Graphic Tee',
    'Oversized black cotton tee with a full-front screen print inspired by fighting-game combo bars.',
    32.0,
    'photo-1678872844677-d650b788709b',
    true,
    [
      ['Rina Shimizu', 5, 'Print is vibrant', 'Colors are bright and the print has not cracked after several washes.', '2026-10-30'],
      ['Jack Doyle', 4, 'Boxy fit as promised', 'Wide and slightly cropped. Exactly the streetwear fit I was after.', '2026-07-19'],
      ['Elif Yilmaz', 5, 'Soft cotton', 'Thick fabric that does not feel cheap. Bought a second one as a gift.', '2026-05-08'],
      ['Paulo Mendes', 4, 'Wash cold', 'Shrank a tiny bit in a warm wash. Still fits fine.', '2026-01-27'],
    ],
  ),
  product(
    16,
    'apparel',
    'Speedrun Cargo Joggers',
    'Tapered stretch-twill joggers in washed black, with six pockets and elastic cuffs.',
    49.0,
    'photo-1548883354-7622d03aca27',
    true,
    [
      ['Iris van Dijk', 5, 'Pockets that fit a phone', 'The side pockets close properly, so nothing falls out when I sit down.', '2026-09-09'],
      ['Matteo Russo', 4, 'Comfortable all day', 'Stretchy enough for sitting at a desk for hours. Runs slightly long.', '2026-06-22'],
      ['Hannah Kim', 4, 'Nice washed color', 'The faded black looks great and has kept its color so far.', '2026-03-17'],
    ],
  ),
  product(
    17,
    'apparel',
    'Low Light Cuffed Beanie',
    'Rib-knit charcoal beanie in a soft acrylic-wool blend, finished with a woven cartridge patch.',
    19.0,
    'photo-1618354691792-d1d42acfd860',
    false,
    [
      ['Oliver Grant', 5, 'Warm without itching', 'Soft blend that does not irritate my forehead. The patch is a nice detail.', '2026-11-20'],
      ['Saanvi Iyer', 4, 'Fits over headphones', 'Stretchy enough to wear with on-ear headphones on the commute.', '2026-02-11'],
      ['Leo Dubois', 5, 'Simple and well made', 'Holds its shape and the cuff does not unroll during the day.', '2026-01-15'],
    ],
  ),
  product(
    18,
    'apparel',
    'Night Shift Embroidered Cap',
    'Six-panel black cap with colorful raised embroidery and an adjustable strap.',
    24.0,
    'photo-1604532057336-2c4a09f71330',
    true,
    [
      ['Ana Ferreira', 4, 'Embroidery is detailed', 'The stitching is tight and the colors stand out on the black fabric.', '2026-08-08'],
      ['Ryan Walsh', 5, 'Fits a large head', 'Plenty of room in the adjustable strap. Brim is stiff enough to keep its curve.', '2026-06-14'],
      ['Mei Lin', 4, 'Comfortable', 'Light and breathable. Wish it came in a second color.', '2026-04-09'],
    ],
  ),

  // ------------------------------------------------------------ collectibles
  product(
    19,
    'collectibles',
    'Ember Wyrm Resin Statue',
    'Hand-painted 18 cm resin dragon coiled around a glass orb, on a display base.',
    79.0,
    'photo-1761501156501-d6e4fd7cde5f',
    true,
    [
      ['Tobias Krüger', 5, 'Incredible paint job', 'Every scale is detailed and the orb catches the light beautifully on my shelf.', '2026-10-13'],
      ['Valentina Cruz', 5, 'Arrived perfectly packed', 'Foam-cut packaging, not a single chip. Bigger than I expected.', '2026-07-30'],
      ['Sam Patel', 4, 'Gorgeous, slightly darker red', 'Beautiful statue. The red is a little darker than in the photos, which I actually prefer.', '2026-05-24'],
      ['Julia Nowak', 5, 'Gift that landed', 'Bought it for my partner who runs our tabletop group. It now guards the game master screen.', '2026-12-01'],
    ],
  ),
  product(
    20,
    'collectibles',
    'Sketchbook Art Print Set',
    'Set of six A4 illustration prints on 250 gsm matte paper, ready to frame or pin up.',
    34.0,
    'photo-1607604276583-eef5d076aa5f',
    true,
    [
      ['Lea Hoffmann', 5, 'Brightened up my setup', 'The paper is thick and the colors are rich. I pinned three above my desk.', '2026-09-21'],
      ['Carlos Navarro', 4, 'Nice variety', 'Good mix of characters and scenes. A frame bundle would be welcome.', '2026-06-05'],
      ['Ayumi Ono', 5, 'Matte finish, no glare', 'They look great even next to my monitor light.', '2026-03-28'],
    ],
  ),
  product(
    21,
    'collectibles',
    'Player Two Neon Sign',
    'LED neon-flex sign of a classic controller, 45 cm wide, with dimmer and USB power.',
    69.0,
    'photo-1708099332948-d6d3b06e918c',
    true,
    [
      ['Finn O\'Connor', 5, 'Perfect for the stream background', 'Looks fantastic on camera and the dimmer keeps it from overexposing.', '2026-11-16'],
      ['Laila Haidari', 4, 'Bright and cool to the touch', 'Easy to hang with the included screws. Bright even at half power.', '2026-08-14'],
      ['Pedro Alves', 5, 'Runs off a USB port', 'No extra plug needed, it runs off a USB port behind my monitor.', '2026-05-31'],
    ],
  ),
  product(
    22,
    'collectibles',
    'Prism Polyhedral Dice Hoard',
    '70 translucent and swirl dice: ten complete seven-piece sets for tabletop campaigns.',
    24.0,
    'photo-1723925871704-45a628fd750c',
    true,
    [
      ['Rosa Jiménez', 5, 'Enough dice for the whole table', 'Every player picked a set and we still have spares.', '2026-10-24'],
      ['Ewan MacLeod', 5, 'Numbers are easy to read', 'Even the swirl dice have clear, well-inked numbers.', '2026-07-11'],
      ['Kenji Mori', 4, 'Great value', 'Lovely colors. A couple of the d4s have slightly rough edges, nothing serious.', '2026-04-22'],
      ['Alice Martin', 5, 'Our group loves them', 'The translucent sets look amazing under the table lamp.', '2026-02-19'],
    ],
  ),
  product(
    23,
    'collectibles',
    'Adventurer\'s Dice Pouch',
    'Drawstring pouch in heavy black canvas with an embroidered crest and a soft inner lining.',
    16.0,
    'photo-1708863827400-00a5c21c10f7',
    true,
    [
      ['Martin Svoboda', 5, 'Holds three full sets', 'Roomy without being bulky. The drawstring stays closed in my bag.', '2026-09-12'],
      ['Chiara Conti', 4, 'Quiet when it moves', 'The lining keeps the dice from rattling around. Embroidery is neat.', '2026-06-26'],
      ['Ibrahim Diallo', 5, 'Matches the dice hoard', 'Bought it with the dice set and they are perfect together.', '2026-10-25'],
    ],
  ),
  product(
    24,
    'collectibles',
    'Forgemaster Dwarf Miniature',
    'Pre-painted 75 mm resin miniature of a dwarf smith with hammer and ember-lit pipe.',
    44.0,
    'photo-1783171766117-225c1f70fa86',
    false,
    [
      ['Gareth Hughes', 5, 'Tiny details everywhere', 'You can see the stitching on his apron. A great display piece.', '2026-11-04'],
      ['Sophie Laurent', 4, 'Bigger than standard minis', 'At 75 mm it is a display piece rather than a game piece, which suits me fine.', '2026-08-29'],
      ['Mateus Rocha', 5, 'Paint matches the photos', 'The ember glow on the pipe looks just like the listing.', '2026-05-16'],
    ],
  ),
];

/** Original prices for products that are currently marked down. */
const SALE_PRICES: Record<number, number> = {
  1: 379.0,
  4: 299.0,
  10: 79.0,
  13: 64.0,
  16: 59.0,
  22: 32.0,
};

const NEW_ARRIVALS = new Set([2, 6, 7, 15, 21, 24]);

export const PRODUCTS: readonly Product[] = BASE_PRODUCTS.map((p) => ({
  ...p,
  ...(SALE_PRICES[p.id] ? { compareAtPrice: SALE_PRICES[p.id] } : {}),
  ...(NEW_ARRIVALS.has(p.id) ? { isNew: true } : {}),
}));
