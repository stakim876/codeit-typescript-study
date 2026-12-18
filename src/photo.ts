// ~/ts-lab/src/photo.ts
// 사진 한 장의 크기 - 첫째 값은 가로, 둘째 값은 세로
type Size = [number, number];

const photo: Size = [1080, 1350];

function sizeLabel(size: Size) {
  const [width, height] = size;
  return `가로 ${width} . 세로 ${height} . 세로가 가로의 ${(height / width).toFixed(2)}배`;  
}

console.log(sizeLabel(photo));
console.log(photo[1] / photo[0]);

// console.log(photo[2]);

// const sizes: number[] = [1080, 1350];
// console.log(sizes[1] / sizes[0]);