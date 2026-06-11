import fetchCountries from './fetchCountries.js';
import debounce from 'lodash.debounce';
import { alert } from '@pnotify/core';
import '@pnotify/core/dist/PNotify.css';
import '@pnotify/core/dist/BrightTheme.css';

const inputRef = document.querySelector('#search-box');
const countriesContainer = document.querySelector('#countries-container');

inputRef.addEventListener('input', debounce(onSearch, 500));

function onSearch(event) {
  const searchQuery = event.target.value.trim();

  countriesContainer.innerHTML = '';

  if (!searchQuery || searchQuery.length < 2) return;

  fetchCountries(searchQuery)
    .then(countries => {
      if (countries.length > 10) {
        alert({ text: 'Too many matches found. Please be more specific.' });
        return;
      }

      if (countries.length >= 2) {
        renderCountriesList(countries);
        return;
      }

      renderCountryCard(countries[0]);
    })
    .catch(() => {
      alert({ text: 'No country found' });
      countriesContainer.innerHTML = '';
    });
}