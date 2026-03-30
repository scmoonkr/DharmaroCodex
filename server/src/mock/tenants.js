const initialTenantCatalog = {
  portal: {
    slug: "portal",
    name: "Dharmaro Portal",
    logo: "DH",
    template: "portal",
    blocks: [
      {
        type: "Hero",
        title: "전국 사찰 소식을 한곳에서",
        description: "Dharmaro 포털에서 다양한 사찰과 공지 정보를 살펴보세요.",
        ctaLabel: "사찰 둘러보기",
        ctaPath: "/temples"
      },
      {
        type: "Notice",
        title: "포털 공지",
        items: [
          "서비스 점검 일정이 예정되어 있습니다.",
          "신규 사찰 홈페이지 템플릿이 추가되었습니다."
        ]
      }
    ],
    pages: [
      {
        slug: "notice",
        title: "포털 공지",
        content: "Dharmaro 포털의 주요 공지와 업데이트를 안내합니다."
      },
      {
        slug: "temples",
        title: "사찰 찾기",
        content: "입점한 사찰 목록과 소개 페이지가 이 영역에 노출됩니다."
      },
      {
        slug: "support",
        title: "문의",
        content: "서비스 문의와 제휴 요청을 접수하는 안내 페이지입니다."
      }
    ],
    menus: [
      {
        title: "불경읽기",
        path: "/scriptures",
        description: "",
        children: [
          { title: "왜 불경을 읽어야하죠?", path: "/contents/열두길-불경읽기-소개", description: "" },
          {
            title: "불경읽기",
            path: "/scriptures/reading/반야심경",
            description: "",
            children: [
              { title: "반야신경 읽기", path: "/community", description: "반야신경 함께 읽어요" },
              { title: "금강경 읽기", path: "/community", description: "금강경 함께 읽어요" }
            ]
          },
          {
            title: "장경각(불경)",
            path: "/scriptures/view/금강경",
            description: "",
            children: [
              { title: "반야부", path: "/scriptures/반야부", description: "반야부" },
              { title: "화엄부", path: "/scriptures/화엄부", description: "화엄부" }
            ]
          }
        ]
      },
      {
        title: "불교이야기",
        path: "/community",
        description: "",
        children: [
          { title: "불교 이야기", path: "/community/불교이야기", description: "불교 이야기" },
          { title: "인물 이야기", path: "/community/인물이야기", description: "불교 인물들의 이야기" },
          { title: "사찰 이야기", path: "/community/사찰이야기", description: "한국의 아름다운 사찰들" },
          { title: "문화예술 이야기", path: "/community/문화예술이야기", description: "불교 문화와 예술" },
          { title: "사건 이야기", path: "/community/사건이야기", description: "불교사의 중요한 사건들" }
        ]
      },
      {
        title: "신앙생활",
        description: "",
        children: [
          {
            title: "기도생활",
            path: "/community/기도생활",
            children: [
              { title: "기도생활", path: "/community/기도생활" },
              { title: "기도에-대하여", path: "/contents/불교-기도의-의미와-실천-마음을-깨우는-수행의-길", description: "" },
              { title: "회향. 함께 기도해요", path: "/contents/불교의-함께하는-기도-회향-이야기", description: "" },
              { title: "기도일정", path: "/pray", description: "" }
            ]
          },
          { title: "불공·공양", path: "/community/공양", children: [] },
          { title: "천도재·49재", path: "/community/제사", children: [] },
          { title: "달마가 주는 위로", path: "/community/달마가주는위로", description: "마음의 위안을 주는 법문" },
          { title: "신앙상담", path: "/community/신앙상담", description: "신앙에 대한 궁금증 해결" },
          { title: "지혜로 온(ON)", path: "/community/지혜로ON", description: "지혜로운 불경 한마디" }
        ]
      },
      {
        title: "커뮤니티",
        path: "/community/전체",
        description: "",
        children: [
          { title: "뉴스", path: "/community/뉴스", description: "불교계 최신 소식" },
          { title: "이벤트", path: "/community/이벤트", description: "진행 중인 행사 안내" },
          { title: "갤러리", path: "/community/갤러리", description: "사진과 영상 자료실" },
          { title: "공지사항", path: "/community/공지사항", description: "사이트 공지사항" },
          { title: "자료실", path: "/community/자료실", description: "유용한 자료 다운로드" }
        ]
      }
    ],
    features: {
      schedule: false,
      community: false,
      notice: true
    },
    categories: []
  },
  sua: {
    slug: "sua",
    name: "수아사",
    logo: "수",
    template: "temple-classic",
    blocks: [
      {
        type: "Hero",
        title: "수아사에 오신 것을 환영합니다",
        description: "맑은 마음으로 머무는 수아사의 법회와 소식을 만나보세요.",
        ctaLabel: "법회 일정 보기",
        ctaPath: "/schedule"
      },
      {
        type: "Schedule",
        title: "다가오는 법회 일정",
        items: [
          "초하루 법회 - 4월 7일",
          "저녁 명상 모임 - 4월 12일"
        ]
      },
      {
        type: "Notice",
        title: "수아사 공지",
        items: [
          "봄맞이 대청소 봉사자를 모집합니다.",
          "법당 운영 시간이 변경되었습니다."
        ]
      },
      {
        type: "Community",
        title: "커뮤니티",
        description: "수아사 신도님들과 자유롭게 소통해 보세요.",
        ctaLabel: "자유게시판 가기",
        ctaPath: "/community/free"
      }
    ],
    pages: [
      {
        slug: "notice",
        title: "수아사 공지",
        content: "수아사의 행사, 공지, 봉사 일정 변경 소식을 안내합니다."
      },
      {
        slug: "about",
        title: "수아사 소개",
        content: "수아사의 역사와 수행 공간, 주요 프로그램을 소개합니다."
      }
    ],
    menus: [
      {
        title: "수아사",
        path: "",
        description: "",
        children: [
          { title: "수아사 소개", path: "/info/intro", description: "주제별 불경읽기 방법" },
          { title: "인사말", path: "/contents/수아사-주지-묘광-인사드립니다", description: "" },
          { title: "오시는길", path: "/contents/수아사 오시는길", description: "" },
          { title: "법회안내", path: "/contents/수아사 법회안내", description: "" },
          { title: "이달의설법", path: "/community/이달의설법?temple=수아사", description: "이달의설법" },
          { title: "불경이야기", path: "/scriptures/reading/반야심경", description: "불경이야기" }
        ]
      },
      {
        title: "불교이야기",
        path: "/community",
        description: "",
        children: [
          { title: "불교 이야기", path: "/community/불교이야기", description: "불교 이야기" },
          { title: "인물 이야기", path: "/community/인물이야기", description: "불교 인물들의 이야기" },
          { title: "사찰 이야기", path: "/community/사찰이야기", description: "한국의 아름다운 사찰들" },
          { title: "문화예술 이야기", path: "/community/문화예술이야기", description: "불교 문화와 예술" },
          { title: "사건 이야기", path: "/community/사건이야기", description: "불교사의 중요한 사건들" }
        ]
      },
      {
        title: "신앙생활",
        description: "",
        children: [
          {
            title: "기도생활",
            path: "/community/기도생활",
            children: [
              { title: "기도생활", path: "/community/기도생활" },
              { title: "기도에-대하여", path: "/contents/불교-기도의-의미와-실천-마음을-깨우는-수행의-길", description: "" },
              { title: "회향. 함께 기도해요", path: "/contents/불교의-함께하는-기도-회향-이야기", description: "" },
              { title: "기도일정", path: "/pray", description: "" }
            ]
          },
          { title: "불공·공양", path: "/community/공양", children: [] },
          { title: "천도재·49재", path: "/community/제사", children: [] },
          { title: "달마가 주는 위로", path: "/community/달마가주는위로", description: "마음의 위안을 주는 법문" },
          { title: "신앙상담", path: "/community/신앙상담", description: "신앙에 대한 궁금증 해결" },
          { title: "지혜로 온(ON)", path: "/community/지혜로ON", description: "지혜로운 불경 한마디" }
        ]
      },
      {
        title: "커뮤니티",
        path: "/community/전체",
        description: "",
        children: [
          { title: "뉴스", path: "/community/뉴스", description: "불교계 최신 소식" },
          { title: "이벤트", path: "/community/이벤트", description: "진행 중인 행사 안내" },
          { title: "갤러리", path: "/community/갤러리", description: "사진과 영상 자료실" },
          { title: "공지사항", path: "/community/공지사항", description: "사이트 공지사항" },
          { title: "자료실", path: "/community/자료실", description: "유용한 자료 다운로드" }
        ]
      }
    ],
    features: {
      schedule: true,
      community: true,
      notice: true
    },
    categories: [
      {
        slug: "free",
        name: "자유게시판"
      },
      {
        slug: "meditation",
        name: "명상 모임"
      }
    ]
  },
  happy: {
    slug: "happy",
    name: "해피사",
    logo: "해",
    template: "temple-community",
    blocks: [
      {
        type: "Hero",
        title: "해피사의 따뜻한 하루",
        description: "가족과 함께하는 해피사의 기도와 나눔 소식을 확인해 보세요.",
        ctaLabel: "신도마당 가기",
        ctaPath: "/community/free"
      },
      {
        type: "Community",
        title: "신도마당",
        description: "해피사 소식을 함께 나누는 공간입니다.",
        ctaLabel: "최근 글 보기",
        ctaPath: "/community/free"
      },
      {
        type: "Schedule",
        title: "기도 일정",
        items: [
          "가족 기도회 - 4월 9일",
          "주말 합동 예불 - 4월 13일"
        ]
      },
      {
        type: "Notice",
        title: "해피사 공지",
        items: [
          "어린이 법회 접수 안내",
          "주차장 이용 시간을 확인해 주세요."
        ]
      }
    ],
    pages: [
      {
        slug: "notice",
        title: "해피사 공지",
        content: "해피사의 행사 안내와 방문 공지를 확인할 수 있습니다."
      },
      {
        slug: "support",
        title: "해피사 안내",
        content: "해피사 방문 안내와 문의 방법을 소개합니다."
      }
    ],
    menus: [
      {
        title: "행복선원",
        path: "",
        description: "",
        children: [
          { title: "행복선원 소개", path: "/info/intro", description: "주제별 불경읽기 방법" },
          { title: "인사말", path: "/contents/행복선원-주지-성운-인사드립니다", description: "" },
          { title: "오시는길", path: "/contents/행복선원 오시는길", description: "" },
          { title: "법회안내", path: "/contents/수아사 법회안내", description: "" },
          { title: "이달의설법", path: "/community/이달의설법?temple=행복선원", description: "이달의설법" },
          { title: "불경이야기", path: "/scriptures/reading/반야심경", description: "불경이야기" }
        ]
      },
      {
        title: "불교이야기",
        path: "/community",
        description: "",
        children: [
          { title: "불교 이야기", path: "/community/불교이야기", description: "불교 이야기" },
          { title: "인물 이야기", path: "/community/인물이야기", description: "불교 인물들의 이야기" },
          { title: "사찰 이야기", path: "/community/사찰이야기", description: "한국의 아름다운 사찰들" },
          { title: "문화예술 이야기", path: "/community/문화예술이야기", description: "불교 문화와 예술" },
          { title: "사건 이야기", path: "/community/사건이야기", description: "불교사의 중요한 사건들" }
        ]
      },
      {
        title: "신앙생활",
        description: "",
        children: [
          {
            title: "기도생활",
            path: "/community/기도생활",
            children: [
              { title: "기도생활", path: "/community/기도생활" },
              { title: "기도에-대하여", path: "/contents/불교-기도의-의미와-실천-마음을-깨우는-수행의-길", description: "" },
              { title: "회향. 함께 기도해요", path: "/contents/불교의-함께하는-기도-회향-이야기", description: "" },
              { title: "기도일정", path: "/pray", description: "" }
            ]
          },
          { title: "불공·공양", path: "/community/공양", children: [] },
          { title: "천도재·49재", path: "/community/제사", children: [] },
          { title: "달마가 주는 위로", path: "/community/달마가주는위로", description: "마음의 위안을 주는 법문" },
          { title: "신앙상담", path: "/community/신앙상담", description: "신앙에 대한 궁금증 해결" },
          { title: "지혜로 온(ON)", path: "/community/지혜로ON", description: "지혜로운 불경 한마디" }
        ]
      },
      {
        title: "커뮤니티",
        path: "/community/전체",
        description: "",
        children: [
          { title: "뉴스", path: "/community/뉴스", description: "불교계 최신 소식" },
          { title: "이벤트", path: "/community/이벤트", description: "진행 중인 행사 안내" },
          { title: "갤러리", path: "/community/갤러리", description: "사진과 영상 자료실" },
          { title: "공지사항", path: "/community/공지사항", description: "사이트 공지사항" },
          { title: "자료실", path: "/community/자료실", description: "유용한 자료 다운로드" }
        ]
      }
    ],
    features: {
      schedule: true,
      community: true,
      notice: true
    },
    categories: [
      {
        slug: "free",
        name: "자유게시판"
      }
    ]
  }
};

const tenantCatalog = structuredClone(initialTenantCatalog);

function buildFallbackTenant(slug) {
  return {
    slug,
    name: `${slug} temple`,
    logo: slug.slice(0, 1).toUpperCase(),
    template: "portal",
    blocks: [
      {
        type: "Hero",
        title: `${slug} temple`,
        description: "사찰 홈페이지 준비 중입니다.",
        ctaLabel: "홈으로",
        ctaPath: "/"
      }
    ],
    pages: [],
    menus: [
      { title: "공지", path: "/notice", description: "공지" }
    ],
    features: {
      schedule: false,
      community: false,
      notice: true
    },
    categories: []
  };
}

export function getTenantCatalog() {
  return tenantCatalog;
}

export function getTenantBySlug(slug) {
  return tenantCatalog[slug] ?? buildFallbackTenant(slug);
}

export function updateTenantBlocks(slug, blocks) {
  const tenant = tenantCatalog[slug];

  if (!tenant) {
    return null;
  }

  tenant.blocks = blocks;
  return tenant;
}
