const https = require('https');

const url = 'https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles=City_Palace,_Jaipur|Umaid_Bhawan_Palace|Taj_Mahal_Palace_Hotel|Rambagh_Palace&pithumbsize=1920&format=json';

https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    console.log(data);
  });
});
