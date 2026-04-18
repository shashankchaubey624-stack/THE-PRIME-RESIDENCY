const https = require('https');

https.get('https://en.wikipedia.org/w/api.php?action=query&titles=Varanasi&prop=images&format=json', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const json = JSON.parse(data);
    const pages = json.query.pages;
    const page = pages[Object.keys(pages)[0]];
    const images = page.images;
    images.forEach(img => {
      console.log(img.title);
    });
  });
});
