// ~/ts-lab/src/stats.ts
const tags = ['한강', '노을', '산책'];
const likeCounts = [1240, 7, 52];

function likeText(count: number) {
  if (count === 0) return null;
  return `좋아요 ${count}개`;  
}

const total = likeCounts.reduce((sum, count) => sum + count, 0);
const labels = tags.map((tag) => `#${tag}`);

console.log(labels.join(' '));
console.log(likeText(total));
console.log(likeText(0));

// console.log(likeText(total).length);