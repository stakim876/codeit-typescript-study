// ~/ts-lab/src/format.ts
// 숫자 하나를 받아 화면에 보여 줄 글을 돌려주는 함수
type Formatter<T> = (value: T) => string;

const plain: Formatter<number> = (count) => `${count}개`;
const comma: Formatter<number> = (count) => `${count.toLocaleString('ko-KR')}개`;
const hidden: Formatter<number> =  () => '숨김';

// 좋아요 수를 화면에 보여 줄 글로 - 숫자를 어떻게 적을지는 format 이 정한다
function likeLabels(counts: number[], format: Formatter<number>) {
  return counts.map((count) => `좋아요 ${format(count)}`);  
}

console.log(likeLabels([1240, 7, 52], plain).join(' . '));
console.log(likeLabels([1240, 7, 52], comma).join(' . '));
console.log(likeLabels([1240, 7, 52], hidden).join(' . '));
// console.log(likeLabels([1240], (count: string) => count).join(' . '));

// console.log(
//   likeLabels([1240], (count: number, unit: string) => count + unit).join(' . '),
// );

// 사용자 이름 앞에 @ 를 붙인다
const mention: Formatter<string> = (username) => `@${username}`;
console.log(['minji', 'hana'].map(mention).join(' '));

// console.log(likeLabels([1240], mention));