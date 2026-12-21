// ~/ts-lab/src/repository.ts
interface Post {
  id: number;
  caption: string;  
}

interface PostComment {
  id: number;
  username: string;
  text: string;  
}

// 무엇을 모아 두든 이 셋은 할 수 있어야 한다는 약속
interface Repository<T> {
  add(item: T): void;
  findById(id: number): T | undefined;
  count(): number;   
}

// 메모리에 모아 두는 저장소 - 서버를 다시 켜면 비어 있다
// 메모리에 모아 두는 저장소 - 서버를 다시 켜면 비어 있다
class MemoryRepository<T extends { id: number }> implements Repository<T> {
  #items: T[] = [];
  
  add(item: T) {
    this.#items.push(item);
  }

  findById(id: number) {
    return this.#items.find((item) => item.id === id);
  }

  count() {
   return this.#items.length; 
  }
}

// 저장소가 무엇이든 Repository 의 약속만 보고 쓴다
function captionOf(repository: Repository<Post>, id: number) {
  return repository.findById(id)?.caption ?? '없는 게시물이에요';  
}

const posts = new MemoryRepository<Post>();
posts.add({ id: 3, caption: '새로 산 컵' });
posts.add({ id: 1, caption: '퇴근길에 본 노을' });
console.log(posts.count());
console.log(captionOf(posts, 1));
console.log(captionOf(posts, 9));

const comments = new MemoryRepository<PostComment>();
comments.add({ id: 7, username: 'minji', text: '노을 색이 정말 예뻐요' });
console.log(comments.findById(7)?.text);