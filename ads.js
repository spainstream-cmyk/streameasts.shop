// Paste your ad network's complete HTML or script tag between the backticks.
// Leave a value empty to keep its placeholder. Use HTTPS ad tags.
// If a snippet contains a literal backtick or ${...}, escape it with a backslash.
const adCodes = {
  top: `<script>
  atOptions = {
    'key' : '514a72ba0d938323cd1ddee51d858730',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bicea.org/22/514a72ba0d938323cd1ddee51d858730"></script>`,     // 728 x 90
  bottom: `<script>
  atOptions = {
    'key' : 'ac7dd06a9baa4a3673e9e69a5405a925',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://czernik.org/22/ac7dd06a9baa4a3673e9e69a5405a925"></script>`,  // 728 x 90
  top468: `<script>
  atOptions = {
    'key' : '29089fda9de00cc4d728c1dc1375a1c7',
    'format' : 'iframe',
    'height' : 60,
    'width' : 468,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://czernik.org/22/29089fda9de00cc4d728c1dc1375a1c7"></script>`,    // 468 x 60 above content
  bottom468: `<script>
  atOptions = {
    'key' : '29089fda9de00cc4d728c1dc1375a1c7',
    'format' : 'iframe',
    'height' : 60,
    'width' : 468,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://czernik.org/22/29089fda9de00cc4d728c1dc1375a1c7"></script>`, // 468 x 60 below content
  left: `<script>
  atOptions = {
    'key' : '3717ca1ef291f3506c0b18dfd746ac92',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://czernik.org/22/3717ca1ef291f3506c0b18dfd746ac92"></script>`,    // 160 x 600
  right: `<script>
  atOptions = {
    'key' : '3717ca1ef291f3506c0b18dfd746ac92',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://czernik.org/22/3717ca1ef291f3506c0b18dfd746ac92"></script>`    // 160 x 600
};

for (const [position, code] of Object.entries(adCodes)) {
  const slot = document.getElementById('ad-' + position);
  if (!slot || !code.trim()) continue;
  const banner = position === 'top' || position === 'bottom';
  const compact = position.endsWith('468');
  const width = compact ? 468 : banner ? 728 : 160;
  const height = compact ? 60 : banner ? 90 : 600;
  let frame;
  function fitAd() {
    const available = slot.clientWidth;
    if (!available) return;
    if (!frame) {
      frame = document.createElement('iframe');
      frame.title = position + ' advertisement';
      frame.width = width;
      frame.height = height;
      frame.style.cssText = 'display:block;border:0;transform-origin:top left;';
      frame.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><base href="https://' +
        (location.host || 'localhost') + '/" target="_blank"><style>*{box-sizing:border-box}html,body{margin:0;padding:0;overflow:hidden}iframe,img{display:block;border:0}</style></head><body>' +
        code + '</body></html>';
      slot.replaceChildren(frame);
    }
    const scale = Math.min(1, available / width);
    frame.style.transform = 'scale(' + scale + ')';
    slot.style.height = Math.ceil(height * scale) + 'px';
  }
  slot.style.border = '0';
  slot.style.placeContent = 'start';
  slot.style.overflow = 'hidden';
  new ResizeObserver(fitAd).observe(slot);
  fitAd();
}
