const BASE_URL = 'https://restcountries.com/v3.1/name';

export default function fetchCountries(searchQuery) {
  return fetch(`${BASE_URL}/${searchQuery}`)
    .then(res => {
      if (!res.ok) {
        throw new Error('Not found');
      }
      return res.json();
    });
}