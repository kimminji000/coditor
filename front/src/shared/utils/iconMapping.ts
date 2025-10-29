import { 
  // 기술 스택 아이콘들
  SiReact, SiVuedotjs, SiAngular, SiNodedotjs, SiExpress, SiSpring, SiDjango, SiFlask,
  SiPython, SiJavascript, SiTypescript, SiSharp, SiGo, SiRust, SiKotlin,
  SiMongodb, SiPostgresql, SiMysql, SiRedis, SiDocker, SiKubernetes, SiAmazon, SiGooglecloud
} from 'react-icons/si'
import { 
  MdSchool, MdLocalHospital, MdAccountBalance, MdShoppingCart, MdRestaurant, MdDirectionsCar,
  MdSportsEsports, MdMusicNote, MdMovie, MdTravelExplore, MdWork, MdHome, MdFitnessCenter,
  MdSecurity, MdCloudQueue, MdAnalytics, MdTrendingUp, MdPeople, MdBusiness,
  MdSmartToy, MdGroupWork, MdPerson, MdNotifications, MdSearch, MdVerifiedUser,
  MdSettings, MdDashboard, MdChat, MdEmail, MdPhone, MdLocationOn, MdSchedule,
  MdFavorite, MdStar, MdThumbUp, MdShare, MdDownload, MdUpload, MdEdit, MdDelete,
  MdAdd, MdRemove, MdRefresh, MdPlayArrow, MdPause, MdStop, MdVolumeUp, MdVolumeOff
} from 'react-icons/md'

// 아이콘 매핑 객체
export const iconMapping: Record<string, any> = {
  // 기술 스택 (Tech Stack)
  'React': SiReact,
  'Vue.js': SiVuedotjs,
  'Angular': SiAngular,
  'Node.js': SiNodedotjs,
  'Express': SiExpress,
  'Spring Boot': SiSpring,
  'Django': SiDjango,
  'Flask': SiFlask,
  'Python': SiPython,
  'JavaScript': SiJavascript,
  'TypeScript': SiTypescript,
  'C#': SiSharp,
  'Go': SiGo,
  'Rust': SiRust,
  'Kotlin': SiKotlin,
  'MongoDB': SiMongodb,
  'PostgreSQL': SiPostgresql,
  'MySQL': SiMysql,
  'Redis': SiRedis,
  'Docker': SiDocker,
  'Kubernetes': SiKubernetes,
  'AWS': SiAmazon,
  'Azure': SiGooglecloud,

  // 도메인 (Domain)
  '교육': MdSchool,
  '헬스케어': MdLocalHospital,
  '금융': MdAccountBalance,
  '이커머스': MdShoppingCart,
  '푸드': MdRestaurant,
  '모빌리티': MdDirectionsCar,
  '게임': MdSportsEsports,
  '엔터테인먼트': MdMusicNote,
  '미디어': MdMovie,
  '여행': MdTravelExplore,
  '비즈니스': MdWork,
  '부동산': MdHome,
  '피트니스': MdFitnessCenter,
  '보안': MdSecurity,
  '클라우드': MdCloudQueue,
  '데이터분석': MdAnalytics,
  '마케팅': MdTrendingUp,
  '소셜': MdPeople,
  '기업서비스': MdBusiness,

  // 기능 (Feature)
  'AI': MdSmartToy,
  '협업': MdGroupWork,
  '개인화': MdPerson,
  '알림': MdNotifications,
  '검색': MdSearch,
  '인증': MdVerifiedUser,
  '설정': MdSettings,
  '대시보드': MdDashboard,
  '채팅': MdChat,
  '이메일': MdEmail,
  '통화': MdPhone,
  '위치': MdLocationOn,
  '스케줄링': MdSchedule,
  '즐겨찾기': MdFavorite,
  '평점': MdStar,
  '좋아요': MdThumbUp,
  '공유': MdShare,
  '다운로드': MdDownload,
  '업로드': MdUpload,
  '편집': MdEdit,
  '삭제': MdDelete,
  '추가': MdAdd,
  '제거': MdRemove,
  '새로고침': MdRefresh,
  '재생': MdPlayArrow,
  '일시정지': MdPause,
  '정지': MdStop,
  '음성': MdVolumeUp,
  '음소거': MdVolumeOff
}

// 카테고리별 기본 아이콘
export const categoryDefaultIcons = {
  tech: SiReact,
  domain: MdBusiness,
  feature: MdSettings
}

// 태그 이름으로 아이콘 가져오기
export const getTagIcon = (tagName: string, category: string) => {
  return iconMapping[tagName] || categoryDefaultIcons[category as keyof typeof categoryDefaultIcons] || SiReact
}

// 카테고리별 태그 목록 가져오기 (간단한 매핑 방식으로 변경)
export const getTagsByCategory = (category: string) => {
  const techTags = ['React', 'Vue.js', 'Angular', 'Node.js', 'Express', 'Spring Boot', 'Django', 'Flask', 'Python', 'JavaScript', 'TypeScript', 'C#', 'Go', 'Rust', 'Kotlin', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'Azure']
  const domainTags = ['교육', '헬스케어', '금융', '이커머스', '푸드', '모빌리티', '게임', '엔터테인먼트', '미디어', '여행', '비즈니스', '부동산', '피트니스', '보안', '클라우드', '데이터분석', '마케팅', '소셜', '기업서비스']
  const featureTags = ['AI', '협업', '개인화', '알림', '검색', '인증', '설정', '대시보드', '채팅', '이메일', '통화', '위치', '스케줄링', '즐겨찾기', '평점', '좋아요', '공유', '다운로드', '업로드', '편집', '삭제', '추가', '제거', '새로고침', '재생', '일시정지', '정지', '음성', '음소거']
  
  if (category === 'tech') return techTags
  if (category === 'domain') return domainTags
  if (category === 'feature') return featureTags
  return []
}
