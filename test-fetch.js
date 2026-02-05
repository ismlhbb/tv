import https from 'https';
import zlib from 'zlib';

https.get('https://raw.githubusercontent.com/ismlhbb/famelack-channels/main/channels/compressed/countries/id.json', res => {
  let data = '';
  res.pipe(zlib.createGunzip())
    .on('data', chunk => {
      data += chunk.toString();
    })
    .on('end', () => {
      try {
        const parsed = JSON.parse(data);
        console.log('=== DATA STRUCTURE ===');
        console.log(JSON.stringify(parsed, null, 2).substring(0, 2000));
        console.log('\n=== FIRST CHANNEL ===');
        const firstChannel = Array.isArray(parsed) ? parsed[0] : parsed.channels?.[0];
        console.log(JSON.stringify(firstChannel, null, 2));
        console.log('\n=== TOTAL COUNT ===');
        const count = Array.isArray(parsed) ? parsed.length : parsed.channels?.length || 0;
        console.log(`Total channels: ${count}`);
      } catch (e) {
        console.error('Parse error:', e.message);
        console.log('Raw data (first 500 chars):', data.substring(0, 500));
      }
      process.exit(0);
    })
    .on('error', e => {
      console.error('Stream error:', e);
      process.exit(1);
    });
}).on('error', e => {
  console.error('Request error:', e);
  process.exit(1);
});
