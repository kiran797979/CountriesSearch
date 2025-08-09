import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

const API_URL = 'https://countries-search-data-prod-812920491762.asia-south1.run.app/countries';

function getCountryName(country) {
  if (!country) return '';
  return (
    country?.common ||
    country?.name?.common ||
    country?.name ||
    country?.country ||
    country?.countryName ||
    country?.CountryName ||
    ''
  );
}

function getFlagUrl(country) {
  if (!country) return '';
  // Prefer PNG if available; fall back to SVG or any common field name
  return (
    country?.png ||
    country?.flags?.png ||
    country?.flagPng ||
    country?.flag_url ||
    country?.flagUrl ||
    country?.flag ||
    country?.flags?.svg ||
    country?.image ||
    ''
  );
}

export default function App() {
  const [originalCountries, setOriginalCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let isActive = true;
    async function fetchCountries() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (!isActive) return;
        setOriginalCountries(Array.isArray(data) ? data : []);
        setFilteredCountries(Array.isArray(data) ? data : []);
      } catch (error) {
        // Required: log error on failure
        console.error('Error fetching countries:', error);
      }
    }
    fetchCountries();
    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    const term = searchTerm.trim().toLowerCase();
    if (term === '') {
      setFilteredCountries(originalCountries);
      return;
    }
    const next = originalCountries.filter((c) =>
      getCountryName(c).toLowerCase().includes(term)
    );
    setFilteredCountries(next);
  }, [searchTerm, originalCountries]);

  const hasResults = filteredCountries && filteredCountries.length > 0;

  const renderedCards = useMemo(() => {
    if (!hasResults) return null;
    return filteredCountries.map((country, idx) => {
      const name = getCountryName(country);
      const flagUrl = getFlagUrl(country);
      const key = `${name || 'country'}-${idx}`;
      return (
        <div className="countryCard" key={key}>
          {flagUrl ? (
            <img className="countryFlag" src={flagUrl} alt={name || 'country flag'} />
          ) : (
            <div className="flagPlaceholder" aria-label="No flag available" />
          )}
          <h2 className="countryName">{name}</h2>
        </div>
      );
    });
  }, [filteredCountries, hasResults]);

  return (
    <div className="appRoot">
      <header className="appHeader">
        <h1 className="appTitle">XCountriesSearch</h1>
        <input
          type="text"
          className="searchInput"
          placeholder="Search countries..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search countries"
        />
      </header>
      <main className="countriesContainer" role="list">
        {hasResults ? renderedCards : null}
      </main>
    </div>
  );
}


