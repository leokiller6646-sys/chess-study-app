import { Lesson } from '@/types';

export const LESSONS: Lesson[] = [
  {
    id: 'basics',
    title: '체스 기본 규칙',
    summary: '보드, 기물 이동, 체크와 체크메이트의 기초를 배웁니다.',
    difficulty: 'beginner',
    durationMinutes: 8,
    sections: [
      {
        heading: '보드와 목표',
        body: '체스는 8×8 보드에서 두 플레이어가 번갈아 기물을 움직이는 게임입니다. 상대 킹을 체크메이트하면 승리합니다. 체크메이트란 킹이 공격받고 있고, 다음 수에 그 공격을 막을 방법이 없는 상태입니다.',
      },
      {
        heading: '기물 이동',
        body: '폰은 앞으로 1칸(첫 수는 2칸), 나이트는 L자, 비숍은 대각선, 룩은 직선, 퀸은 직선+대각선, 킹은 모든 방향으로 1칸 이동합니다. 폰은 대각선 앞칸의 적 기물만 잡을 수 있습니다.',
      },
      {
        heading: '특수 규칙',
        body: '캐슬링(킹과 룩을 동시에 이동), 앙파상(폰이 대각선으로 지나간 적 폰을 잡기), 프로모션(폰이 끝 랭크에 도달하면 다른 기물로 승격)을 기억하세요.',
      },
    ],
  },
  {
    id: 'opening-principles',
    title: '오프닝 3원칙',
    summary: '게임 초반에 지켜야 할 핵심 원칙을 익힙니다.',
    difficulty: 'beginner',
    durationMinutes: 10,
    sections: [
      {
        heading: '1. 중앙 장악',
        body: 'd4, e4, d5, e5 같은 중앙 칸을 통제하면 기물의 활동 범위가 넓어집니다. 중앙 폰을 두는 것이 대부분의 오프닝의 출발점입니다.',
      },
      {
        heading: '2. 기물 발전',
        body: '같은 기물을 여러 번 움직이기보다, 나이트와 비숍을 빨리 꺼내어 공격·수비에 참여시키세요. 퀸을 너무 일찍 내보내면 상대에게 공격당하기 쉽습니다.',
      },
      {
        heading: '3. 킹 안전',
        body: '초반에 킹을 캐슬링하여 안전한 위치로 옮기세요. 킹이 중앙에 오래 머물면 상대의 공격 표적이 됩니다.',
      },
    ],
  },
  {
    id: 'tactics-fork-pin',
    title: '포크와 핀',
    summary: '가장 자주 나오는 전술 두 가지를 배웁니다.',
    difficulty: 'intermediate',
    durationMinutes: 12,
    sections: [
      {
        heading: '포크 (Fork)',
        body: '한 기물이 동시에 두 개 이상의 적 기물을 공격할 때 포크입니다. 나이트 포크가 가장 흔합니다. "한 수로 두 마리 새를 잡는다"고 생각하면 됩니다.',
      },
      {
        heading: '핀 (Pin)',
        body: '긴-range 기물(비숍, 룩, 퀸)이 적 기물을 공격하면서, 그 뒤에 더 가치 있는 기물(보통 킹)이 있을 때 핀입니다. 핀된 기물은 움직이면 뒤 기물이 잡히므로 활동이 제한됩니다.',
      },
      {
        heading: '실전 팁',
        body: '퍼즐을 풀 때 "내 기물이 동시에 두 곳을 위협할 수 있나?"와 "상대 기물 뒤에 무엇이 있나?"를 항상 확인하세요.',
      },
    ],
  },
  {
    id: 'endgame-basics',
    title: '엔드게임 기초',
    summary: '기물이 줄어든 후반전에서 지켜야 할 원칙입니다.',
    difficulty: 'intermediate',
    durationMinutes: 10,
    sections: [
      {
        heading: '킹의 활약',
        body: '엔드게임에서는 킹이 적극적으로 나와야 합니다. 중앙으로 킹을 올려 칸을 통제하고, 아군 폰을 지원하세요.',
      },
      {
        heading: '룩 엔드게임',
        body: '룩은 7번째 랭크(적 2번째 줄)에 침투하면 매우 강력합니다. 적 폰을 공격하고 킹을 백랭크에 가두는 전략이 효과적입니다.',
      },
      {
        heading: '승리 조건',
        body: '재료 우위(기물 가치)가 있을 때는 단순 교환으로 이득을 굳히세요. 불리할 때는 반격 기회를 노리며 시간을 벌어야 합니다.',
      },
    ],
  },
];

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
