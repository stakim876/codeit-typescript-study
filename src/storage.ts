// ~/ts-lab/src/storage.ts
// 임시 저장한 글 - 글과 저장한 시각
interface Draft {
  caption: string;
  savedAt: string;  
}

// 읽어 온 값이 임시 저장한 글인지 확인한다
function isDraft(value: unknown): value is Draft {
  return (
    typeof value === 'object' &&
    value !== null &&
    'caption' in value &&
    typeof value.caption === 'string' &&
    'savedAt' in value &&
    typeof value.savedAt === 'string'
  );  
}

// 저장해 둔 글자를 다시 읽는다 - guard 를 통과하지 못하면 undefined
function load<T>(
  text: string,
  guard: (value: unknown) => value is T,  
): T | undefined {
   const value: unknown = JSON.parse(text);
   return guard(value) ? value : undefined; 
}

const saved = load(
  '{"caption":" 주말 산책 ","savedAt":"2026-11-28T09:10:00Z"}',
  isDraft,  
);
const broken = load('{"savedAt":"2026-11-28T09:10:00Z"}', isDraft);

console.log(saved?.caption.trim() ?? '임시 저장한 글이 없어요');
console.log(broken?.caption.trim() ?? '임시 저장한 글이 없어요');