// ~/ts-lab/src/time.ts
// 게시물을 올린 지 얼마나 지났는지 보여 준다 - minutes 는 올린 뒤 흐른 시간(분)
function timeAgo(minutes: number): string {
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}시간 전`;
  if (minutes < 60 * 24 * 7) return `${Math.floor(minutes / (60 * 24))}일 전`;
  return `${Math.floor(minutes / (60 * 24 * 7))}주 전`;  
}

console.log(timeAgo(12));
console.log(timeAgo(180));
console.log(timeAgo(20160));


// 카드 아래에 붙는 한 줄 - 시각과 좋아요 수
function cardFooter(time: string, likeCount: number) {
  return `${time} . 좋아요 ${likeCount}개`;  
}

console.log(cardFooter(timeAgo(20160), 52));

// 카드 한 장을 터미널에 찍는다 - 돌려주는 값은 없다
function printCard(minutes: number, likeCount: number): void {
  console.log(cardFooter(timeAgo(minutes), likeCount));  
}

printCard(45, 7);