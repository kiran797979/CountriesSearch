const url = 'https://countries-search-data-prod-812920491762.asia-south1.run.app/countries';

async function main() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log('isArray:', Array.isArray(data));
    console.log('count:', Array.isArray(data) ? data.length : 'N/A');
    if (Array.isArray(data) && data.length > 0) {
      const first = data[0];
      console.log('keys:', Object.keys(first));
      console.log('sample:', JSON.stringify(first, null, 2).slice(0, 1200));
    }
  } catch (err) {
    console.error('fetch error', err);
  }
}

main();


