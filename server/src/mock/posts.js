export const mockPosts = [
  {
    tenant: "sua",
    category: "free",
    title: "수아사 자유게시판 첫 글",
    content: "수아사 신도님들을 위한 자유게시판 안내입니다.",
    createdAt: "2026-03-20T09:00:00.000Z"
  },
  {
    tenant: "sua",
    category: "free",
    title: "봉사 일정 안내",
    content: "이번 주말 봉사 참여자를 모집합니다.",
    createdAt: "2026-03-24T13:30:00.000Z"
  },
  {
    tenant: "sua",
    category: "meditation",
    title: "명상 모임 공지",
    content: "저녁 명상 모임이 법당에서 진행됩니다.",
    createdAt: "2026-03-26T18:00:00.000Z"
  },
  {
    tenant: "happy",
    category: "free",
    title: "해피사 게시판 오픈",
    content: "해피사 신도마당이 열렸습니다.",
    createdAt: "2026-03-21T08:15:00.000Z"
  },
  {
    tenant: "happy",
    category: "free",
    title: "주말 행사 안내",
    content: "가족과 함께하는 주말 행사 일정을 확인해 주세요.",
    createdAt: "2026-03-25T11:00:00.000Z"
  }
];

export function getPostsByTenantAndCategory(tenant, category) {
  return mockPosts.filter((post) => {
    return post.tenant === tenant && post.category === category;
  });
}