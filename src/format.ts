// ~/ts-lab/src/format.ts
// 숫자 하나를 받아 화면에 보여 줄 글을 돌려주는 함수
type CountFormatter = (count: number) => string;

const plain: CountFormatter = (count) => `${count}개`;
const comma: CountFormatter = (count) => `${count.toLocaleString('ko-KR')}개`;
const hidden: CountFormatter =  () => '숨김';

// 좋아요 수를 화면에 보여 줄 글로 - 숫자를 어떻게 적을지는 format 이 정한다
function likeLabels(counts: number[], format: CountFormatter) {
  return counts.map((count) => `좋아요 ${format(count)}`);  
}

console.log(likeLabels([1240, 7, 52], plain).join(' . '));
console.log(likeLabels([1240, 7, 52], comma).join(' . '));
console.log(likeLabels([1240, 7, 52], hidden).join(' . '));
// console.log(likeLabels([1240], (count: string) => count).join(' . '));

// console.log(
//   likeLabels([1240], (count: number, unit: string) => count + unit).join(' . '),
// );