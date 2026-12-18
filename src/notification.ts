// ~/ts-lab/src/notification.ts
type NotificationType = 'like' | 'comment' | 'follow';

function notificationText(
  kind: NotificationType,
  username: string,  
) {
  if (kind === 'like') return `${username} 님이 회원님의 사진을 좋아합니다.`;
  if (kind === 'comment') return `${username} 님이 댓글을 남겼습니다.`;
  return `${username} 님이 회원님을 팔로우하기 시작했습니다.`;  
}

console.log(notificationText('like', 'minji'));
console.log(notificationText('comment', 'jaehoon'));
console.log(notificationText('follow', 'seungwoo'));
// console.log(notificationText('likes', 'hana'));