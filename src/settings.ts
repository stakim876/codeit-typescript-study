// ~/ts-lab/src/settings.ts
type Visibility = 'public' | 'private';

type Settings = { visibility: Visibility; showActivity: boolean };

function visibilityLabel(visibility: Visibility) {
  return visibility === 'private' ? '팔로워만 보기' : '전체 공개';
}

const settings: Settings = { visibility: 'private', showActivity: true };
console.log(visibilityLabel(settings.visibility));

// settings.visibility = 'everyone';
console.log(visibilityLabel(settings.visibility));


// 처음 가입한 사람의 설정 - 바뀌지 않는 값
const defaults = { visibility: 'public', showActivity: true } as const;

console.log(visibilityLabel(defaults.visibility));