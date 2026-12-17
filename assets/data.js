/* Ras Dashn Tour & Travel: everything you are likely to edit lives in this file.
   - Put the real WhatsApp number in WHATSAPP (country code, no + or spaces).
   - Fill in each price (USD, per person unless "per" says otherwise). Leave price: null
     and the card shows "Ask for price" instead.
   - tags put each tour under the History, Adventure, Nature and Culture filters on the home page.
   - Add real reviews to REVIEWS; the reviews section stays hidden while the list is empty. */
window.RD = {
  WHATSAPP: '2519205551102',
  PHONE: '+251 920 555 1102',
  EMAIL: 'nahomhome@gmail.com',
  TELEGRAM: '',                         // e.g. 'rasdashntravel' (leave empty to hide)
  LICENCE: '',                          // licence number, if any (leave empty to hide)
  YEARS_GUIDING: '',                    // e.g. '12' (leave empty to hide)

  ADDIS_TOURS: [
    { id: 'classic', tags: ['History','Culture'], name: 'Classic Addis', length: 'Full day', price: null, per: 'per person', photo: 'holy-trinity-cathedral',
      text: 'The city’s story in one day: Entoto for the view over Addis, the National Museum to meet Lucy, Holy Trinity Cathedral, and Unity Park. Ends with a traditional coffee ceremony.',
      includes: 'Private vehicle, driver-guide, entrance fees, coffee ceremony' },
    { id: 'taste', tags: ['Culture'], name: 'Taste of Addis', length: 'Half day or evening', price: null, per: 'per person', photo: 'addis-evening',
      text: 'Food is the fastest way home. Try tibs, kitfo and fresh injera, visit a spice market, and finish at a cultural restaurant with live music and dancing.',
      includes: 'Vehicle, guide, tastings, dinner' },
    { id: 'merkato', tags: ['Culture'], name: 'Merkato and shopping', length: 'Half day', price: null, per: 'per person', photo: 'crafts-shop',
      text: 'A guided walk through one of Africa’s biggest open-air markets, then stops for habesha kemis, scarves, coffee and gifts to take back. Your guide helps you get fair prices.',
      includes: 'Vehicle, guide' },
    { id: 'kids', tags: ['Nature'], name: 'Addis with kids', length: 'Half day', price: null, per: 'per family', photo: 'unity-park-lion',
      text: 'A lighter pace for families: Unity Park’s animals and gardens, the Science Museum, and a stop for juice and pastries.',
      includes: 'Vehicle, guide, entrance fees' }
  ],

  DAY_TRIPS: [
    { id: 'wenchi', tags: ['Nature','Adventure'], name: 'Wenchi Crater Lake', length: 'Day trip or overnight', drive: 'About 3 hours', price: null, per: 'per person', photo: 'wenchi-crater-lake',
      text: 'Wenchi is a lake inside an old volcano, ringed by green hills. Ride a horse down to the shore, cross by boat to a small island monastery, and finish at the hot springs. It’s one of the most beautiful places within reach of Addis.',
      includes: 'Private vehicle, guide, horse and boat fees' },
    { id: 'langano', tags: ['Nature'], name: 'Lake Langano', length: 'Weekend (2 days, 1 night)', drive: 'About 3.5 hours', price: null, per: 'per person', photo: 'langano-beach',
      text: 'Trade the city for a lakeside weekend. Langano is for swimming, slow mornings and long dinners by the water. Add a stop at Abijatta-Shalla to see flamingos on the way.',
      includes: 'Transport, guide, one night’s stay, meals as listed' },
    { id: 'bishoftu', tags: ['Nature'], name: 'Bishoftu crater lakes', length: 'Half or full day', drive: 'About 1 hour', price: null, per: 'per person', photo: 'bishoftu-lake',
      text: 'Lake-hopping, a lakeside lunch and boat rides. An easy first trip out of the city.',
      includes: 'Private vehicle, guide' },
    { id: 'debre-libanos', tags: ['History','Nature'], name: 'Debre Libanos and the Portuguese Bridge', length: 'Day trip', drive: 'About 2 hours', price: null, per: 'per person', photo: 'gorge-cliff-walk',
      text: 'A historic monastery, cliffs over the Jemma gorge and gelada monkeys.',
      includes: 'Private vehicle, guide' },
    { id: 'menagesha', tags: ['Nature','Adventure'], name: 'Menagesha forest', length: 'Day trip', drive: 'About 1 hour', price: null, per: 'per person', photo: 'menagesha-forest',
      text: 'Ancient forest, easy hikes and fresh air. Good for families.',
      includes: 'Private vehicle, guide' }
  ],

  ROUTES: [
    { name: 'Historic north', tags: ['History'], places: 'Lalibela, Gondar, Bahir Dar, Aksum', length: '5 to 8 days (fly and drive)', best: 'History, rock churches, castles, Blue Nile Falls', photo: 'traditional-hall' },
    { name: 'Rift Valley lakes and the south', tags: ['Nature','Culture'], places: 'Hawassa, Arba Minch', length: '4 to 6 days', best: 'Lakes, wildlife, Chencha villages', photo: 'rift-valley-lake' },
    { name: 'East', tags: ['History','Culture'], places: 'Harar and Dire Dawa', length: '3 to 4 days', best: 'Old walled city, markets, food', photo: 'harar-crafts' },
    { name: 'Bale Mountains', tags: ['Adventure','Nature'], places: 'Bale Mountains National Park', length: '3 to 4 days', best: 'Hiking, Ethiopian wolves, nature lovers', photo: 'warthogs' }
  ],

  // Featured on the home page: one Addis tour, one day trip, one weekend
  FEATURED: ['classic', 'wenchi', 'langano'],

  // { quote: '...', name: 'First name', from: 'Washington DC' }
  REVIEWS: []
};
