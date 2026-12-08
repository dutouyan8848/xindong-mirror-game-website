const playButton = document.querySelector('.play-button');
const fallbackLink = 'https://magicclovercasino-ios.onelink.me/3ZWE/9o8jx88w';
const inviteCode = new URLSearchParams(window.location.search).get('c');

function decodeInviteUid(code) {
  if (!/^6[0-35-9]{4,18}$/.test(code)) return null;

  const digitMap = { '7': '0', '8': '1', '0': '2', '1': '3', '6': '4', '2': '5', '9': '6', '5': '7', '3': '8' };
  const baseNine = [...code.slice(1)].map((digit) => digitMap[digit]).reverse().join('');
  let encodedValue = 0n;
  for (const digit of baseNine) encodedValue = encodedValue * 9n + BigInt(digit);

  const uid = encodedValue - 729n;
  if (uid <= 0n || uid > 150094635296998391n) return null;

  const transformed = (uid + 729n).toString(9).split('').reverse().join('').padEnd(4, '0')
    .replace(/[0-8]/g, (digit) => '780162953'[Number(digit)]);
  return `6${transformed}` === code ? uid.toString() : null;
}

if (playButton) {
  playButton.href = fallbackLink;
  const decodedUid = inviteCode && decodeInviteUid(inviteCode);
  if (decodedUid) {
    const oneLink = new URL(fallbackLink);
    oneLink.searchParams.set('deep_link_value', 'invite');
    oneLink.searchParams.set('deep_link_sub1', inviteCode);
    playButton.href = oneLink.toString();
  }
  console.log('playButton.href', playButton.href);
}
