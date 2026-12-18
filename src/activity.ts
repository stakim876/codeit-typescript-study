// ~/ts-lab/src/activity.ts
// 활동 알림 - 종류마다 담긴 속성이 다르다.
type LikeActivity = { kind: 'like'; username: string; postId: number };
type CommentActivity = {
  kind: 'comment';
  username: string;
  postId: number;
  text: string;  
};
type FollowActivity = { kind: 'follow'; username: string };

type MentionActivity = {
  kind: 'mention';
  username: string;
  postId: number;
  text: string;  
};

type Activity = LikeActivity | CommentActivity | FollowActivity | MentionActivity;

function activityText(activity: Activity) {
  switch (activity.kind) {
    case 'like':
      return `${activity.username} 님이 ${activity.postId}번 게시물을 좋아합니다.`;
    case 'comment':    
      return `${activity.username} 님이 ${activity.postId}번 게시물에 댓글을 남겼습니다: ${activity.text}`;  
    case 'follow':
      return `${activity.username} 님이 회원님을 팔로우하기 시작했습니다.`;
    case 'mention':
      return `${activity.username} 님이 ${activity.postId}번 게시물에서 회원님을 언급했습니다: ${activity.text}`;      
    default: {
      const unhandled: never = activity;
      return unhandled;  
    }
  }  
}

const activities: Activity[] = [
  { kind: 'like', username: 'minji', postId: 3 },
  {
    kind: 'comment',
    username: 'jaehoon',
    postId: 3,
    text: '노을 색이 정말 예뻐요',
  },
  { kind: 'follow', username: 'seungwoo' },
  {
    kind: 'mention',
    username: 'hana',
    postId: 5,
    text: '@jaehoon 여기 같이 가요', 
  },  
];

for (const activity of activities) {
   console.log(activityText(activity)); 
}