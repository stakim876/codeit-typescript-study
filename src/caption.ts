// ~/ts-lab/src/caption.ts
// 피드에서 긴 글을 줄여 보여 준다 - maxLength 글자가 넘으면 자르고 ... 을 붙인다
function preview(caption: string, maxLength = 20): string {
  if (caption.length <= maxLength) return caption;
  return `${caption.slice(0, maxLength)}...`;  
}

console.log(preview('퇴근길에 본 노을', 20));
console.log(
  preview(
    '한강에서 자전거를 타다가 본 노을이 너무 예뻐서 한참을 서 있었어요',
    10,
  ),  
);
console.log(preview('새로 산 컵'));

// 해시태그 줄 - 앞에 붙일 말을 받으면 붙인다
function hashtagLine(tags: string[], label?: string) {
  const line = tags.map((tag) => `#${tag}`).join(' ');
  if (label === undefined) return line;
  return `${label} ${line}`;   
}

console.log(hashtagLine(['한강', '노을'], '오늘의 태그'));
console.log(hashtagLine(['한강', '노을']));