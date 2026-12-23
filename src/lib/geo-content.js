const regionalContent = {
  IN: {
    region: 'India',
    places: ['Taj Mahal, Agra', 'Kerala Backwaters', 'Jaipur, Rajasthan'],
    offers: ['15% off stays in India', 'Save on domestic rail journeys'],
  },
  US: {
    region: 'United States',
    places: ['Grand Canyon, Arizona', 'New York City', 'Yosemite, California'],
    offers: ['Save on US national park stays', '10% off domestic hotel bookings'],
  },
  EUROPE: {
    region: 'Europe',
    places: ['Paris, France', 'Rome, Italy', 'Amsterdam, Netherlands'],
    offers: ['Save on European city breaks', 'Discounts on rail journeys across Europe'],
  },
};

const europeanCountryCodes = new Set([
  'AD', 'AL', 'AT', 'BA', 'BE', 'BG', 'BY', 'CH', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES',
  'FI', 'FR', 'GB', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MC',
  'MD', 'ME', 'MK', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'RS', 'SE', 'SI', 'SK', 'SM',
  'UA', 'VA',
]);

export function getGeoPersonalizedContent(countryCode) {
  const code = typeof countryCode === 'string' ? countryCode.toUpperCase() : '';
  const content = regionalContent[code]
    || (europeanCountryCodes.has(code) ? regionalContent.EUROPE : null);

  return {
    countryCode: code || null,
    region: content?.region || 'Unsupported',
    places: content?.places || [],
    offers: content?.offers || [],
  };
}