import React, { useState, useEffect, useRef } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
} from 'recharts';
import {
  Quote,
  Users,
  TrendingUp,
  AlertCircle,
  School,
  HeartHandshake,
  BookOpen,
  Clock,
  Activity,
  ArrowRight,
  Sun,
  Moon,
  Info,
  MapPin,
  FileText,
  Layout,
  Cpu,
  GraduationCap,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  HelpCircle,
  XCircle,
  Zap,
  User,
  MessageSquare,
  Scale,
} from 'lucide-react';

// --- Hooks & Components for Interactivity ---

const useOnScreen = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [ref, options]);

  return [ref, isVisible];
};

const CountUp = ({ end, duration = 2000, suffix = '', decimals = 0 }) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useOnScreen({ threshold: 0.5 });

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const FadeIn = ({ children, delay = 0 }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const ScrollProgress = () => {
  const [width, setWidth] = useState(0);
  const handleScroll = () => {
    const totalHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPosition = window.scrollY;
    const percentage = (scrollPosition / totalHeight) * 100;
    setWidth(percentage);
  };
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 h-2 bg-gray-200 z-50 w-full">
      <div
        className="h-full bg-[#FF5A00] transition-all duration-150"
        style={{ width: `${width}%` }}
      />
    </div>
  );
};

const ProgressBar = ({ label, value, max, standard, unit }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.5 });
  const percentage = Math.min((value / max) * 100, 100);
  const standardPercent = (standard / max) * 100;

  return (
    <div ref={ref} className="mb-12 last:mb-0">
      <div className="flex justify-between items-end mb-4">
        <span className="font-bold text-[#1a1a1a] text-xl">{label}</span>
        <span className="font-black text-[#FF5A00] text-3xl">
          {isVisible ? (
            <CountUp end={value} decimals={1} suffix={unit} />
          ) : (
            `0${unit}`
          )}
        </span>
      </div>
      <div className="relative h-10 bg-gray-100 rounded-full overflow-hidden mb-3">
        <div
          className="absolute top-0 bottom-0 z-10 border-r-2 border-dashed border-gray-400"
          style={{ left: `${standardPercent}%` }}
        ></div>
        <div
          className="h-full bg-[#FF5A00] rounded-full transition-all duration-[1500ms] ease-out shadow-sm"
          style={{ width: isVisible ? `${percentage}%` : '0%' }}
        />
      </div>
      <div className="flex justify-between text-sm items-start relative">
        <div
          className="absolute top-0 transform -translate-x-1/2 text-gray-500 font-medium"
          style={{ left: `${standardPercent}%` }}
        >
          ▲ 권장 {standard}
          {unit}
        </div>
        <div className="w-full text-right mt-2">
          {value > standard && (
            <span className="inline-block bg-red-50 text-red-600 px-3 py-1.5 rounded font-bold text-xs">
              법정 기준 {((value / standard) * 100 - 100).toFixed(0)}% 초과
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const AnalysisBox = ({ title, children }) => (
  <div className="bg-gray-50 border-l-4 border-[#1a1a1a] p-10 my-12 rounded-r-2xl">
    <h4 className="font-bold text-xl mb-4 flex items-center text-[#1a1a1a]">
      <Info className="w-6 h-6 mr-3" /> {title}
    </h4>
    <div className="text-gray-700 leading-loose space-y-4 text-lg">
      {children}
    </div>
  </div>
);

const KoreaTileMapExpanded = () => {
  const [hoveredRegion, setHoveredRegion] = useState(null);

  const regions = [
    { id: 'GW', name: '강원', x: 3, y: 0, value: 3.2, count: '3,380' },
    {
      id: 'GG',
      name: '경기',
      x: 2,
      y: 1,
      value: 24.5,
      count: '25,800',
      isCapital: true,
    },
    {
      id: 'SO',
      name: '서울',
      x: 1,
      y: 1,
      value: 16.5,
      count: '17,400',
      isCapital: true,
    },
    {
      id: 'IC',
      name: '인천',
      x: 0,
      y: 1,
      value: 6.2,
      count: '6,500',
      isCapital: true,
    },
    { id: 'CB', name: '충북', x: 2, y: 2, value: 3.5, count: '3,700' },
    { id: 'GB', name: '경북', x: 3, y: 2, value: 5.1, count: '5,400' },
    { id: 'CN', name: '충남', x: 0, y: 3, value: 4.8, count: '5,100' },
    { id: 'SJ', name: '세종', x: 1, y: 3, value: 1.1, count: '1,150' },
    { id: 'DJ', name: '대전', x: 2, y: 3, value: 3.0, count: '3,100' },
    { id: 'DG', name: '대구', x: 3, y: 3, value: 4.5, count: '4,700' },
    { id: 'JB', name: '전북', x: 1, y: 4, value: 3.8, count: '4,000' },
    { id: 'US', name: '울산', x: 4, y: 4, value: 2.5, count: '2,600' },
    { id: 'GJ', name: '광주', x: 1, y: 5, value: 3.1, count: '3,250' },
    { id: 'GN', name: '경남', x: 2, y: 5, value: 6.5, count: '6,800' },
    { id: 'BS', name: '부산', x: 3, y: 5, value: 6.2, count: '6,550' },
    { id: 'JN', name: '전남', x: 0, y: 6, value: 4.2, count: '4,400' },
    { id: 'JJ', name: '제주', x: 1, y: 7, value: 1.8, count: '1,900' },
  ];

  return (
    <div className="bg-[#1a1a1a] text-white p-12 md:p-20 rounded-[40px] shadow-2xl relative flex flex-col md:flex-row items-center justify-between min-h-[700px]">
      <div className="z-10 mb-16 md:mb-0 md:mr-20 md:w-5/12 h-full flex flex-col justify-center">
        <div className="flex items-center mb-10">
          <div className="p-4 bg-highlight rounded-2xl mr-6">
            <MapPin className="text-white w-10 h-10" />
          </div>
          <h3
            className="text-2xl md:text-4xl font-black"
            style={{ wordBreak: 'keep-all' }}
          >
            지역 불균형 심화
          </h3>
        </div>
        <p
          className="text-gray-300 text-lg md:text-xl leading-relaxed mb-12"
          style={{ wordBreak: 'keep-all' }}
        >
          전체 특수교육 대상자의{' '}
          <strong className="text-highlight text-2xl">47.2%</strong>가
          수도권(서울·경기·인천)에 집중되어 있습니다.
        </p>
        <div className="bg-gray-800/50 backdrop-blur-sm p-10 rounded-3xl border border-gray-700 min-h-[180px] flex flex-col justify-center">
          <h4 className="text-gray-400 text-sm font-bold mb-4 uppercase tracking-wider">
            Region Info
          </h4>
          {hoveredRegion ? (
            <div className="animate-fade-in-up">
              <div className="text-2xl font-bold text-white mb-2">
                {hoveredRegion.name}
              </div>
              <div className="flex items-end gap-4 mb-2">
                <span className="text-4xl font-black text-highlight">
                  {hoveredRegion.value}%
                </span>
                <span className="text-gray-400 mb-2 text-base">점유율</span>
              </div>
              <div className="text-base text-gray-300">
                약 {hoveredRegion.count}명
              </div>
            </div>
          ) : (
            <div
              className="text-gray-500 text-center text-base"
              style={{ wordBreak: 'keep-all' }}
            >
              우측 지도에서 지역을 선택하여
              <br />
              상세 정보를 확인하세요
            </div>
          )}
        </div>
        <div className="mt-12 flex gap-8 text-sm text-gray-400">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-highlight rounded-full mr-3"></div>수도권
            (집중)
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-600 rounded-full mr-3"></div>
            비수도권
          </div>
        </div>
        <p className="mt-10 text-xs text-gray-500 text-right">
          출처: 교육부, 2023 특수교육통계
        </p>
      </div>

      <div className="relative w-full md:w-6/12 max-w-[500px] mx-auto">
        <div className="aspect-[5/8] w-full">
          <div
            className="grid grid-cols-5 grid-rows-8 gap-3 h-full"
            onMouseLeave={() => setHoveredRegion(null)}
          >
            {Array.from({ length: 8 }).map((_, row) =>
              Array.from({ length: 5 }).map((_, col) => {
                const region = regions.find((r) => r.x === col && r.y === row);

                if (!region)
                  return (
                    <div
                      key={`${row}-${col}`}
                      className="w-full h-full pointer-events-none"
                    />
                  );

                const isHovered = hoveredRegion?.id === region.id;

                return (
                  <div
                    key={region.id}
                    onMouseEnter={() => setHoveredRegion(region)}
                    className={`
                                                    w-full h-full rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border-2 select-none
                                                    ${
                                                      region.isCapital
                                                        ? 'bg-highlight border-highlight text-white'
                                                        : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                                                    }
                                                    ${
                                                      isHovered
                                                        ? 'scale-110 z-20 shadow-[0_0_30px_rgba(255,90,0,0.6)] border-white translate-y-[-6px]'
                                                        : 'opacity-90'
                                                    }
                                                  `}
                  >
                    <span className="font-bold text-lg md:text-2xl mb-1 pointer-events-none">
                      {region.name}
                    </span>
                    <span
                      className={`text-xs md:text-sm font-medium pointer-events-none ${
                        region.isCapital ? 'text-white/90' : 'text-gray-500'
                      }`}
                    >
                      {region.value}%
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Interview Section Component ---
const InterviewSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const interviews = [
    {
      role: '24년차 베테랑',
      title: '특수학교 교사',
      school: '경기 수원 특수학교',
      theme: '돌봄과 교육의 경계',
      quote: "법정 정원 7명을 채우면 교육이 아닌 '버티기'가 됩니다.",
      details: [
        {
          subtitle: '전쟁 같은 등교 시간',
          text: '오전 9시, 등교하자마자 전쟁입니다. 고3 남학생의 기저귀를 갈고, 휠체어 학생의 자세를 잡아줍니다. 수업 준비는 엄두도 못 냅니다.',
        },
        {
          subtitle: '점심시간은 노동 시간',
          text: '점심시간은 휴식 시간이 아닙니다. 연하곤란(삼킴 장애)이 있는 학생에게 밥을 먹이려면 1시간 내내 긴장 상태여야 합니다. 제 밥은 국에 말아 5분 만에 마십니다.',
        },
        {
          subtitle: '안전이라는 이름의 감옥',
          text: "가장 안타까운 건 '안전'이라는 이름으로 아이들의 경험이 제한되는 것입니다. 현장 학습 한 번 나가려면 수십 장의 서류와 만약의 사태에 대한 책임을 져야 하니, 결국 교실 안에 갇히게 됩니다.",
        },
      ],
    },
    {
      role: '2년차 신규',
      title: '일반학급 담임교사',
      school: '전남 농어촌 초등학교',
      theme: '통합교육의 현실',
      quote: "아이를 위해 할 수 있는 게 '사고 막기' 뿐이라는 무력감이 듭니다.",
      details: [
        {
          subtitle: '수업 중단은 일상',
          text: '수업 중에 갑자기 교실 밖으로 뛰쳐나가는 아이를 잡으러 가면, 나머지 20명의 아이들은 방치됩니다.',
        },
        {
          subtitle: '지원 인력의 부재',
          text: '통합교육을 지향한다고 하지만, 실질적인 지원 인력은 턱없이 부족합니다. 교육청에 인력 보충을 신청해도 지원받기가 어렵습니다.',
        },
        {
          subtitle: '부모님의 희생',
          text: '학교가 끝나면 아이 어머니는 읍내에 있는 치료 센터로 향합니다. 농어촌에는 인프라가 전무하니까요. 그 뒷모습을 볼 때마다 가슴이 먹먹해집니다.',
        },
      ],
    },
    {
      role: '경력직',
      title: '일반학교 특수교사',
      school: '광주광역시 초등학교',
      theme: '시스템의 부재',
      quote: '학생 한 명 한 명에게 맞춘 교육, 현실적으로 불가능에 가깝습니다.',
      details: [
        {
          subtitle: '과밀 학급의 고통',
          text: '특수학교에 가고 싶어도 못 가는 아이들이 일반학교 특수학급으로 몰립니다. 공간은 좁은데 아이들은 계속 늘어나니, 교육적 지원보다는 안전 사고 예방에 급급하게 됩니다.',
        },
        {
          subtitle: '개별화 교육의 한계',
          text: '학생마다 발달 수준이 천차만별이라 적절한 활동지를 만드는 것조차 어렵습니다. 위기 행동이 발생하면 학교 차원에서 취할 수 있는 조치가 많지 않아 무력감을 느낍니다.',
        },
        {
          subtitle: '지원 부족의 아쉬움',
          text: '내년 예산이 줄어들 거란 소식에 걱정이 큽니다. 필요한 교구 하나 사기도 빠듯한데, 아이들을 위한 프로그램은 더 줄어들겠죠. 지원이 절실합니다.',
        },
      ],
    },
    {
      role: '심리학과 교수 · 학부모',
      title: '발달장애인 부모이자 전문가',
      school: '심리학과 교수',
      theme: '편견과 무지, 그리고 희망',
      quote:
        "가장 큰 어려움은 제도의 부재가 아닌, 장애를 '다른 집단'으로 선 긋는 사회의 무지입니다.",
      details: [
        {
          subtitle: '여전한 사회적 시선',
          text: "20년 전보다 정보는 많아졌지만, 장애인을 '능력 없는 무임승차자'로 바라보는 부정적 시선과 고립감은 여전합니다.",
        },
        {
          subtitle: '통합교육의 딜레마',
          text: '일반 학교에서 또래들과 어울리는 것이 가장 좋지만, 차별적인 시선과 갈등을 피하기 위해 어쩔 수 없이 특수학교를 택하는 부모들이 많습니다.',
        },
        {
          subtitle: '부모님들께',
          text: '죄책감을 갖거나 혼자 책임지려 하지 마세요. 아이가 있어도 우리는 충분히 행복할 수 있습니다. 당당해지세요.',
        },
      ],
    },
  ];

  return (
    <div className="bg-[#111111] text-white py-24 px-6 rounded-[40px] mb-40 shadow-2xl overflow-hidden relative">
      {/* Subtle Background Element */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-[#111] bg-[#FF5A00] rounded-full uppercase">
            Voices form the Field
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 text-white tracking-tight">
            교실의 민낯
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-3xl mx-auto">
            <span className="text-white font-medium">
              "시스템은 우리를 지켜주지 않습니다."
            </span>
            <br />
            통계 밖 교사들의 생생한 육성입니다.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {interviews.map((interview, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`group w-full text-left p-8 rounded-[32px] transition-all duration-300 border relative overflow-hidden flex flex-col gap-2 ${
                  activeTab === idx
                    ? 'bg-white border-white shadow-[0_0_40px_rgba(255,255,255,0.1)] translate-x-2 scale-105 z-10'
                    : 'bg-[#1a1a1a] border-[#333] text-gray-500 hover:bg-[#222] hover:border-[#444]'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div
                    className={`text-sm font-bold uppercase tracking-wider ${
                      activeTab === idx
                        ? 'text-[#FF5A00]'
                        : 'text-gray-600 group-hover:text-gray-400'
                    }`}
                  >
                    {interview.role}
                  </div>
                  {activeTab === idx && (
                    <MessageSquare className="w-6 h-6 text-[#111]" />
                  )}
                </div>
                <div>
                  <div
                    className={`text-xl font-bold mb-2 ${
                      activeTab === idx
                        ? 'text-[#111]'
                        : 'text-gray-300 group-hover:text-white'
                    }`}
                    style={{ wordBreak: 'keep-all' }}
                  >
                    {interview.title}
                  </div>
                  <div
                    className={`text-sm truncate ${
                      activeTab === idx
                        ? 'text-gray-600'
                        : 'text-gray-600 group-hover:text-gray-500'
                    }`}
                  >
                    {interview.school}
                  </div>
                </div>
                {/* THEME BADGE */}
                <div
                  className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold ${
                    activeTab === idx
                      ? 'bg-[#111] border-[#111] text-[#FF5A00]'
                      : 'bg-[#222] border-[#333] text-gray-500 group-hover:text-gray-400'
                  }`}
                >
                  <AlertCircle className="w-4 h-4" />
                  THEME: {interview.theme}
                </div>
              </button>
            ))}
          </div>

          {/* Right: Content Display */}
          <div className="lg:col-span-8">
            <div className="bg-[#1a1a1a] border border-[#333] rounded-[40px] p-10 md:p-16 h-full shadow-2xl relative overflow-hidden flex flex-col justify-center">
              <div className="absolute top-10 right-10 text-[#222]">
                <Quote size={160} />
              </div>

              <div key={activeTab} className="relative z-10 animate-fade-in-up">
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#FF5A00] text-[#111] text-sm font-bold mb-10 shadow-lg">
                  <AlertCircle className="w-5 h-5" />
                  THEME: {interviews[activeTab].theme}
                </div>

                <h3
                  className="text-lg md:text-2xl font-bold leading-snug mb-16 text-white"
                  style={{
                    wordBreak: 'keep-all',
                    fontFamily: 'Pretendard, sans-serif',
                  }}
                >
                  "{interviews[activeTab].quote}"
                </h3>

                <div className="space-y-12">
                  {interviews[activeTab].details.map((detail, idx) => (
                    <div key={idx} className="group">
                      <h4
                        className="text-[#FF5A00] font-bold text-lg mb-4 flex items-center"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        <span className="w-2 h-2 bg-[#FF5A00] rounded-full mr-4"></span>
                        {detail.subtitle}
                      </h4>
                      <p
                        className="text-gray-400 font-light leading-loose pl-6 border-l-2 border-[#333] group-hover:border-[#555] transition-colors text-lg font-serif"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        {detail.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 text-right text-gray-600 text-sm">
          * 교사 인터뷰는 실제 인터뷰 내용으로 작성되었습니다.
        </div>
      </div>
    </div>
  );
};

// --- Legal Standard Section ---
const TeacherDemandSection = () => {
  return (
    <section className="mb-40">
      <div className="report-card p-12 md:p-20 border border-gray-100 bg-white">
        <div className="flex flex-col md:flex-row items-center gap-20">
          {/* Left: Problem Statement */}
          <div className="flex-1">
            <div className="flex items-center mb-8">
              <div className="bg-blue-50 p-4 rounded-full mr-6">
                <Scale className="text-blue-600 w-10 h-10" />
              </div>
              <h2
                className="text-2xl md:text-3xl font-bold text-[#1a1a1a]"
                style={{ wordBreak: 'keep-all' }}
              >
                특수교사 수급: 예측과 원칙 사이
              </h2>
            </div>

            <div
              className="space-y-10 text-xl text-gray-600 leading-relaxed"
              style={{ wordBreak: 'keep-all' }}
            >
              <p>
                <span className="font-bold text-[#1a1a1a] bg-gray-100 px-3 py-1 rounded">
                  예측의 어려움
                </span>
                <br />
                "변수가 많아 특수교사 수요 예측은 매우 어렵습니다."
              </p>
              <p>
                <span className="font-bold text-[#1a1a1a] bg-blue-50 text-blue-700 px-3 py-1 rounded">
                  명확한 법적 근거
                </span>
                <br />
                "그러나 <strong>「장애인 등에 대한 특수교육법」</strong>은
                명확합니다.
                <br />
                <span className="underline decoration-blue-300 decoration-4">
                  학생 4명당 교사 1명
                </span>
                이 배치되어야 합니다."
              </p>
              <p className="text-sm text-gray-400 pt-8 border-t border-gray-100">
                * 관련 연구: 최상배 외(2025), 특수교육대상자와 특수교육 교원
                중장기 수요 분석
              </p>
            </div>
          </div>

          {/* Right: The Standard Visual */}
          <div className="flex-1 w-full bg-[#1a1a1a] text-white rounded-[40px] p-14 shadow-xl relative overflow-hidden group">
            {/* Background Effect */}
            <div className="absolute -right-10 -bottom-10 bg-blue-600 rounded-full w-40 h-40 blur-3xl opacity-30 group-hover:scale-150 transition-transform duration-700"></div>

            <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
              <h3 className="text-2xl font-bold mb-12 text-blue-400 uppercase tracking-widest">
                Legal Standard
              </h3>

              <div className="flex items-center justify-center gap-12 mb-12">
                <div className="flex flex-col items-center">
                  <div className="flex gap-4 mb-4">
                    <Users className="w-10 h-10 text-gray-400" />
                    <Users className="w-10 h-10 text-gray-400" />
                  </div>
                  <div className="flex gap-4">
                    <Users className="w-10 h-10 text-gray-400" />
                    <Users className="w-10 h-10 text-gray-400" />
                  </div>
                  <span className="mt-4 font-bold text-gray-400 text-lg">
                    학생 4명
                  </span>
                </div>

                <div className="text-4xl font-black text-gray-600">=</div>

                <div className="flex flex-col items-center">
                  <div className="w-28 h-28 bg-blue-600 rounded-3xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(37,99,235,0.5)]">
                    <User className="w-14 h-14 text-white" />
                  </div>
                  <span className="font-bold text-blue-400 text-lg">
                    교사 1명
                  </span>
                </div>
              </div>

              <div className="w-full bg-gray-800/50 rounded-3xl p-8 backdrop-blur-sm border border-gray-700">
                <p className="mb-2 text-gray-400 text-base">
                  이 기준을 준수하기 위한 필요 증원
                </p>
                <p
                  className="text-4xl font-black text-white"
                  style={{ wordBreak: 'keep-all' }}
                >
                  매년 <span className="text-blue-400">626~704명</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const App = () => {
  // --- Data ---
  const populationData = [
    { year: '2015', total: 100, special: 88 },
    { year: '2017', total: 94, special: 89 },
    { year: '2019', total: 88, special: 92 },
    { year: '2021', total: 82, special: 98 },
    { year: '2023', total: 77, special: 109 },
    { year: '2024', total: 75, special: 115 },
  ];

  const disabilityTypeData = [
    { year: '2015', intellectual: 47716, autism: 10045, physical: 11134 },
    { year: '2018', intellectual: 48747, autism: 12156, physical: 10439 },
    { year: '2021', intellectual: 51788, autism: 15215, physical: 9695 },
    { year: '2024', intellectual: 57883, autism: 22194, physical: 9263 },
  ];

  const placementData = [
    { name: '일반학교 특수학급', value: 58.7, color: '#FF5A00' },
    { name: '특수학교', value: 24.4, color: '#1a1a1a' },
    { name: '일반학교 일반학급', value: 16.9, color: '#cbd5e0' },
  ];

  const budgetData = [
    { year: '2020', value: 305 },
    { year: '2021', value: 320 },
    { year: '2022', value: 345 },
    { year: '2023', value: 360 },
    { year: '2024', value: 385 },
    { year: '2025(예)', value: 410 },
  ];

  const [personaMode, setPersonaMode] = useState('morning');

  // 6차 계획 데이터
  const plans = [
    {
      title: '학생 중심 전달체계 내실화',
      icon: <FileText className="w-8 h-8 text-white" />,
      desc: '장애 영유아 조기 발견 및 교육 지원 확대',
      details: [
        '장애영유아 교육 지원 확대',
        '특수교육지원센터 허브 기능 강화',
        '특수학교(급) 다양화로 선택권 확대',
      ],
    },
    {
      title: '모두를 위한 통합교육 지원 강화',
      icon: <Layout className="w-8 h-8 text-white" />,
      desc: '협력 기반의 통합교육 여건 조성',
      details: [
        '일반-특수교사 협력 수업 모델(Co-teaching) 확산',
        '학교 구성원 통합교육 역량 강화',
        '장애공감문화 정착',
      ],
    },
    {
      title: '개별 맞춤형 특수교육 확대',
      icon: <Cpu className="w-8 h-8 text-white" />,
      desc: '에듀테크·AI 활용 및 중도중복장애 지원',
      details: [
        'AI 활용 맞춤형 교육과정 운영',
        '장애유형·정도에 따른 개별 지원 강화',
        '지역사회 연계 진로·직업교육 다양화',
      ],
    },
    {
      title: '고등·평생교육 기회 확대',
      icon: <GraduationCap className="w-8 h-8 text-white" />,
      desc: '장애인 고등교육 및 평생학습 기반 조성',
      details: [
        '장애인 고등교육 지원체계 강화',
        '장애인 평생학습도시 확대',
        '평생교육 이용권 지원',
      ],
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#f4f5f7] text-[#242424]"
      style={{ fontFamily: 'Pretendard, sans-serif' }}
    >
      <ScrollProgress />
      <style>
        {`
                    @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
                    @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;500;600;700&display=swap');
                    @import url('https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&display=swap');
                    
                    .report-card {
                        background: white;
                        border-radius: 32px;
                        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.04);
                        transition: transform 0.3s ease-in-out, box-shadow 0.3s ease;
                    }
                    .text-highlight { color: #FF5A00; }
                    .bg-highlight { background-color: #FF5A00; }
                    .bg-highlight-light { background-color: #FFF0E6; }
                    .font-serif { font-family: 'Noto Serif KR', serif; }
                    .font-handwriting { font-family: 'Nanum Pen Script', cursive; }

                    @keyframes fadeInUp {
                        from { opacity: 0; transform: translate3d(0, 20px, 0); }
                        to { opacity: 1; transform: translate3d(0, 0, 0); }
                    }
                    .animate-fade-in-up {
                        animation: fadeInUp 0.5s ease-out forwards;
                    }
                `}
      </style>

      {/* COVER SECTION */}
      <header className="relative min-h-screen flex flex-col justify-center items-center text-center bg-[#1a1a1a] text-white px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1a1a]/80 to-[#1a1a1a]"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <FadeIn delay={100}>
            <div className="mb-10 inline-block">
              <span className="text-[#FF5A00] text-9xl md:text-[14rem] font-black tracking-tighter block mb-4 drop-shadow-2xl">
                <CountUp end={102.934} decimals={3} />
              </span>
            </div>
          </FadeIn>
        </div>

        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
          <ArrowRight className="rotate-90 w-12 h-12" />
        </div>
      </header>

      {/* pt-20 -> pt-32, pb-24 -> pb-40 로 전체 상하 여백 증가 */}
      <div className="max-w-5xl mx-auto px-6 pb-40 pt-32">
        {/* NEW: Interview Section - Placed right after cover */}
        <FadeIn>
          <InterviewSection />
        </FadeIn>

        {/* NEW: Reveal the Number Meaning - Connecting interviews to the data */}
        <FadeIn delay={200}>
          {/* mb-24 -> mb-40 로 변경 */}
          <div className="max-w-4xl mx-auto text-center mb-40 px-6">
            <p
              className="text-2xl md:text-4xl font-light text-gray-600 leading-relaxed"
              style={{ wordBreak: 'keep-all' }}
            >
              방금 보신 교실의 풍경은 소수의 이야기가 아닙니다.
              <br />
              <br />
              표지에서 보았던 그 숫자,{' '}
              <span className="font-black text-[#FF5A00] text-4xl md:text-5xl">
                102.934
              </span>
              .<br />
              바로 10년 뒤, 우리 학교가 품어야 할
              <br className="hidden md:block" />{' '}
              <span className="font-bold text-[#1a1a1a]">
                특수교육 대상 학생의 예측 규모입니다.
              </span>
              <br />
              <br />
              <span className="text-lg md:text-xl text-gray-500">
                학령인구는 줄어들지만, 지원이 필요한 아이들은 오히려 늘어나는
                역설.
                <br />이 숫자가 가리키는 미래를 우리는 어떻게 준비해야 할까요?
              </span>
            </p>
          </div>
        </FadeIn>

        {/* Section 1: Intro */}
        <FadeIn>
          {/* mb-20 -> mb-40 로 변경 */}
          <section className="mb-40 report-card p-12 md:p-16">
            <div className="flex items-center mb-12 pb-6 border-b border-gray-100">
              <div className="bg-highlight-light p-4 rounded-2xl mr-6">
                <BookOpen className="text-highlight w-10 h-10" />
              </div>
              <h2 className="text-4xl font-bold text-[#1a1a1a]">
                우리가 이야기할 '발달장애'란?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div className="flex flex-col justify-center">
                <p
                  className="text-xl leading-relaxed text-gray-600 mb-10"
                  style={{ wordBreak: 'keep-all' }}
                >
                  발달장애는 해당 연령에 이루어져야 할 발달이 성취되지 않은
                  상태를 말합니다. 주로{' '}
                  <span className="font-bold text-[#1a1a1a] bg-yellow-100 px-1">
                    지적장애
                  </span>
                  와{' '}
                  <span className="font-bold text-[#1a1a1a] bg-yellow-100 px-1">
                    자폐성장애
                  </span>
                  를 포함하며, 단순한 학습 부진이 아닌 인지 능력, 의사소통,
                  사회적 상호작용 전반에 어려움을 겪습니다.
                </p>
                <p
                  className="text-gray-500 font-medium text-xl"
                  style={{ wordBreak: 'keep-all' }}
                >
                  2024년 기준, 전체 특수교육 대상 학생 중 약 70% 이상이 발달장애
                  영역에 속합니다. 이는 과거 지체장애 위주였던 특수교육의
                  패러다임이 완전히 바뀌었음을 의미합니다.
                </p>
              </div>
              <div className="bg-[#f8f9fa] p-10 rounded-[32px] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                  <Activity size={120} />
                </div>
                <h3
                  className="text-xl font-bold text-gray-800 mb-8"
                  style={{ wordBreak: 'keep-all' }}
                >
                  2024 특수교육 대상자 분포
                </h3>
                <ul className="space-y-6">
                  <li className="flex justify-between items-center p-6 bg-white rounded-2xl shadow-sm hover:scale-105 transition-transform cursor-default">
                    <span className="text-gray-600 font-medium text-lg">
                      지적장애
                    </span>
                    <span className="text-3xl font-black text-[#1a1a1a]">
                      <CountUp end={50.9} suffix="%" />
                    </span>
                  </li>
                  <li className="flex justify-between items-center p-6 bg-white rounded-2xl shadow-sm hover:scale-105 transition-transform cursor-default border-l-8 border-highlight">
                    <span className="text-gray-600 font-medium text-lg">
                      자폐성장애
                    </span>
                    <span className="text-3xl font-black text-[#1a1a1a]">
                      <CountUp end={17.6} suffix="%" />
                    </span>
                  </li>
                  <li className="flex justify-between items-center p-6 bg-white rounded-2xl shadow-sm hover:scale-105 transition-transform cursor-default">
                    <span className="text-gray-600 font-medium text-lg">
                      발달지체
                    </span>
                    <span className="text-3xl font-black text-[#1a1a1a]">
                      <CountUp end={11.8} suffix="%" />
                    </span>
                  </li>
                </ul>
                <p className="text-sm text-gray-400 text-right mt-6">
                  출처: 교육부, 2024 특수교육통계
                </p>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Section 2: Persona */}
        <FadeIn>
          {/* mb-20 -> mb-40 로 변경 */}
          <section className="mb-40">
            <h2
              className="text-4xl font-bold mb-12 text-center"
              style={{ wordBreak: 'keep-all' }}
            >
              현장의 하루: 어느 교사의 시선
            </h2>

            <div className="bg-white rounded-[40px] overflow-hidden shadow-xl border border-gray-100">
              {/* Toggle Header */}
              <div className="flex border-b border-gray-100">
                <button
                  onClick={() => setPersonaMode('morning')}
                  className={`flex-1 py-8 flex items-center justify-center transition-colors duration-300 ${
                    personaMode === 'morning'
                      ? 'bg-[#FFF0E6] text-highlight'
                      : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                  }`}
                >
                  <Sun className="mr-3 w-6 h-6" />
                  <span className="font-bold text-xl">09:00 AM 교실</span>
                </button>
                <button
                  onClick={() => setPersonaMode('afternoon')}
                  className={`flex-1 py-8 flex items-center justify-center transition-colors duration-300 ${
                    personaMode === 'afternoon'
                      ? 'bg-[#2d3748] text-white'
                      : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                  }`}
                >
                  <Moon className="mr-3 w-6 h-6" />
                  <span className="font-bold text-xl">01:00 PM 교문</span>
                </button>
              </div>

              {/* Content Area */}
              <div className="p-12 md:p-20 min-h-[400px] flex items-center relative transition-all duration-500">
                {personaMode === 'morning' ? (
                  <div className="animate-fade-in-up w-full pr-24">
                    <div className="absolute top-10 right-10 text-orange-100">
                      <Quote size={120} />
                    </div>
                    <h3 className="text-3xl font-bold mb-8 text-[#1a1a1a] flex items-center">
                      <span className="w-3 h-10 bg-highlight rounded-full mr-4"></span>
                      전쟁 같은 아침
                    </h3>
                    <p
                      className="text-2xl leading-relaxed text-gray-700 relative z-10 font-serif"
                      style={{ wordBreak: 'keep-all' }}
                    >
                      "수업이 시작되자마자 우리 반 민준(가명)이가 교실 밖으로
                      뛰쳐나갑니다. 저는 수업을 멈추고 복도로 달려갑니다. <br />
                      <span className="font-bold text-highlight">
                        나머지 20명의 아이들은 교실에 남겨집니다.
                      </span>
                      아이들의 불만이 터져 나오지만, 저는 안전사고를 막느라
                      진땀을 뺄 뿐입니다."
                    </p>
                  </div>
                ) : (
                  <div className="animate-fade-in-up w-full pr-24">
                    <div className="absolute top-10 right-10 text-gray-100">
                      <Quote size={120} />
                    </div>
                    <h3 className="text-3xl font-bold mb-8 text-[#2d3748] flex items-center">
                      <span className="w-3 h-10 bg-[#2d3748] rounded-full mr-4"></span>
                      죄인이 되는 오후
                    </h3>
                    <p
                      className="text-2xl leading-relaxed text-gray-700 relative z-10 font-serif"
                      style={{ wordBreak: 'keep-all' }}
                    >
                      "민준이 어머님은 매일 죄인이 됩니다.
                      <span className="font-bold bg-gray-100 px-1">
                        왕복 1시간 거리의 읍내 치료실
                      </span>
                      로 가야 하기 때문입니다. 시골 학교 근처에는 센터가
                      전무합니다. 아이 치료 스케줄에 맞춰야 하니 직업은 꿈도 꿀
                      수 없습니다."
                    </p>
                  </div>
                )}
              </div>
              <div className="bg-gray-50 px-12 py-6 text-right text-base text-gray-400">
                * 교사 인터뷰 재구성
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Section 3: Population Trends */}
        <FadeIn>
          {/* mb-24 -> mb-40 로 변경 */}
          <section className="mb-40">
            <div className="mb-12 px-6">
              <h2
                className="text-4xl font-bold text-[#1a1a1a] mb-4"
                style={{ wordBreak: 'keep-all' }}
              >
                엇갈린 운명
              </h2>
              <p className="text-2xl text-gray-500">
                줄어드는 아이들, 늘어나는 장애학생
              </p>
            </div>

            <div className="report-card p-12 md:p-16">
              {/* Chart: Population Data */}
              <div className="h-[500px] w-full mb-16 bg-[#fafafa] rounded-[32px] p-8 border border-gray-100">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={populationData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#e5e7eb"
                    />
                    <XAxis
                      dataKey="year"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6b7280', fontSize: 16 }}
                      dy={15}
                    />
                    <YAxis yAxisId="left" hide />
                    <YAxis yAxisId="right" orientation="right" hide />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '20px',
                        border: 'none',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        padding: '24px',
                      }}
                      itemStyle={{ fontSize: '16px', fontWeight: 'bold' }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '30px' }} />
                    <Line
                      animationDuration={2000}
                      yAxisId="left"
                      type="monotone"
                      dataKey="total"
                      name="전체 학생 수 (감소)"
                      stroke="#cbd5e0"
                      strokeWidth={6}
                      dot={{ r: 0 }}
                      activeDot={{ r: 10 }}
                    />
                    <Line
                      animationDuration={2000}
                      yAxisId="right"
                      type="monotone"
                      dataKey="special"
                      name="특수교육 대상자 (증가)"
                      stroke="#FF5A00"
                      strokeWidth={8}
                      dot={{ r: 6, strokeWidth: 3, fill: 'white' }}
                      activeDot={{ r: 12 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-sm text-gray-500 text-right mt-4">
                  출처: 교육부(2015~2024), 통계청 장래인구추계
                </p>
              </div>

              {/* Deep Dive Section */}
              <div className="bg-[#1a1a1a] text-white rounded-[32px] p-12 md:p-16 shadow-lg relative overflow-hidden">
                <div className="absolute -right-16 -top-16 opacity-10">
                  <HelpCircle className="w-80 h-80 text-white" />
                </div>
                <div className="relative z-10">
                  <h3
                    className="text-3xl font-bold mb-10 flex items-center"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    <span className="bg-highlight px-4 py-1.5 rounded-lg text-lg mr-4">
                      Deep Dive
                    </span>
                    왜 발달장애 학생만 늘어날까요?
                  </h3>
                  <div className="grid md:grid-cols-2 gap-12 text-gray-300">
                    <div>
                      <h4 className="text-white font-bold text-xl mb-4 flex items-center">
                        <CheckCircle2 className="w-6 h-6 mr-3 text-highlight" />
                        진단 기준의 확대와 조기 발견
                      </h4>
                      <p
                        className="text-lg leading-relaxed mb-6"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        과거에는 단순히 '조금 느린 아이'로 여겨졌던 경계선
                        지능이나 경증 자폐 성향 아동들이 의학 발달과 조기 진단
                        시스템의 정착으로 제도권 내 '특수교육 대상자'로 포섭되고
                        있습니다.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-xl mb-4 flex items-center">
                        <CheckCircle2 className="w-6 h-6 mr-3 text-highlight" />
                        사회적 인식의 변화
                      </h4>
                      <p
                        className="text-lg leading-relaxed mb-6"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        장애를 숨기기보다 적극적으로 등록하여 교육적 지원과
                        치료를 받으려는 부모님들의 인식이 변화했습니다. 이는
                        숨겨진 수치가 양지로 드러나는 '양성화' 과정이기도
                        합니다.
                      </p>
                    </div>
                  </div>
                  <div className="mt-10 pt-10 border-t border-gray-700 text-center">
                    <p
                      className="text-xl font-medium"
                      style={{ wordBreak: 'keep-all' }}
                    >
                      결국 2034년까지 전체 학생은 30% 줄지만, 발달장애 학생은{' '}
                      <span className="text-highlight font-bold">
                        34% 더 늘어나는
                      </span>{' '}
                      '역설적 상황'이 예고되어 있습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Section 4: Infrastructure Gap */}
        <FadeIn>
          {/* mb-24 -> mb-40 로 변경 */}
          <section className="mb-40">
            <h2
              className="text-4xl font-bold mb-16 text-center"
              style={{ wordBreak: 'keep-all' }}
            >
              인프라와 현실의 괴리
            </h2>

            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              {/* Left Column: Placement Status */}
              <div className="report-card p-12 bg-white h-full flex flex-col">
                <div className="flex items-center mb-8">
                  <div className="bg-orange-100 p-4 rounded-full mr-6">
                    <Users className="w-8 h-8 text-[#FF5A00]" />
                  </div>
                  <h3
                    className="text-3xl font-bold text-[#1a1a1a]"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    어디서 배우고 있나?
                  </h3>
                </div>
                <div className="flex-grow flex flex-col justify-center items-center">
                  <div className="h-[350px] w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={placementData}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={120}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {placementData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={entry.color}
                              stroke="none"
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            borderRadius: '16px',
                            border: 'none',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                          }}
                          itemStyle={{ fontWeight: 'bold' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-5xl font-black text-[#FF5A00]">
                        58.7%
                      </span>
                      <span className="text-lg text-gray-500 font-bold mt-2">
                        일반학교 특수학급
                      </span>
                    </div>
                  </div>

                  {/* Custom Legend */}
                  <div className="flex flex-col gap-4 mt-6 w-full px-12">
                    {placementData.map((entry, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between text-base text-gray-600 font-medium"
                      >
                        <div className="flex items-center">
                          <div
                            className="w-4 h-4 rounded-full mr-3"
                            style={{ backgroundColor: entry.color }}
                          ></div>
                          {entry.name}
                        </div>
                        <span>{entry.value}%</span>
                      </div>
                    ))}
                  </div>
                  <div className="w-full text-right mt-4 text-sm text-gray-400">
                    출처: 교육부, 2023 특수교육통계
                  </div>

                  <p
                    className="text-center text-gray-600 mt-10 font-medium px-6 text-lg"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    대다수의 학생들이 일반학교 내 특수학급에 배치되지만,
                    <br />
                    <strong>
                      학급 신설 속도는 학생 증가를 따라가지 못하고 있습니다.
                    </strong>
                  </p>
                </div>
              </div>

              {/* Right Column: Overcrowding */}
              <div className="report-card p-12 bg-white h-full">
                <div className="flex items-center mb-12">
                  <div className="bg-red-100 p-4 rounded-full mr-6">
                    <AlertCircle className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-[#1a1a1a]">
                    콩나물 시루 교실
                  </h3>
                </div>
                <div className="h-full flex flex-col justify-center gap-10">
                  <ProgressBar
                    label="특수학급 평균 학생"
                    value={8.5}
                    max={10}
                    standard={6}
                    unit="명"
                  />
                  <ProgressBar
                    label="교사 1인당 학생 (경기)"
                    value={5.46}
                    max={10}
                    standard={4}
                    unit="명"
                  />
                  <div className="text-right text-sm text-gray-400 mt-6">
                    출처: 교육부, 2023 특수교육통계
                  </div>
                </div>
              </div>
            </div>

            {/* Expanded Map Section */}
            <KoreaTileMapExpanded />

            {/* Quote Card */}
            <div className="report-card p-16 bg-white flex flex-col justify-center items-center text-center mt-16 transform hover:scale-[1.01] transition-transform duration-300 border-2 border-gray-100">
              <Quote className="text-[#FF5A00] mb-8 w-16 h-16" />
              <p
                className="text-xl md:text-2xl font-bold leading-relaxed mb-10 max-w-4xl text-[#1a1a1a] font-serif"
                style={{ wordBreak: 'keep-all' }}
              >
                "특수학교에 가고 싶어도 자리가 없어 대기를 걸어놓는 경우가
                허다합니다. 결국 인프라 부족으로 준비되지 않은 일반학교에 오게
                되고, 교사와 아이 모두가 힘든 상황이 반복됩니다."
              </p>
              <div className="text-gray-400 font-bold tracking-wide text-lg">
                - 광주 일반초등학교 특수교사 인터뷰 中
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Section 5: Disability Types Trend */}
        <FadeIn delay={200}>
          {/* mb-24 -> mb-40 로 변경 */}
          <section className="mb-40 report-card p-12 md:p-16 text-[#1a1a1a]">
            <div className="mb-12">
              <h3
                className="text-3xl font-bold text-[#1a1a1a]"
                style={{ wordBreak: 'keep-all' }}
              >
                양적 팽창보다 무서운 '질적 변화'
              </h3>
              <p className="text-[#1a1a1a] mt-3 text-lg">
                장애 유형별 학생 수 추이 (명)
              </p>
            </div>

            <AnalysisBox title="데이터 분석: 교실의 풍경이 바뀌다">
              <p className="text-[#1a1a1a]" style={{ wordBreak: 'keep-all' }}>
                아래 그래프를 자세히 봐주세요. 회색 영역인{' '}
                <strong>지체장애 학생 수는 감소</strong>하고 있습니다. 반면,
                검정색 영역인{' '}
                <strong>
                  자폐성장애와 지적장애(발달장애) 학생 수는 폭발적으로 증가
                </strong>
                하고 있습니다.
              </p>
              <p
                className="mt-4 text-[#1a1a1a]"
                style={{ wordBreak: 'keep-all' }}
              >
                이것이 왜 중요할까요? 지체장애 학생에게는 엘리베이터나 경사로
                같은 <strong>'시설'</strong>이 필요하지만, 발달장애 학생에게는{' '}
                <strong>'사람(지원 인력)'</strong>이 절대적으로 필요하기
                때문입니다.
                <strong>
                  하지만 우리의 예산과 정책은 여전히 '시설 확충' 시대에 머물러
                  있습니다.
                </strong>
              </p>
            </AnalysisBox>

            <div className="h-[400px] w-full mb-12">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={disabilityTypeData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="colorIntellectual"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#1a1a1a" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#1a1a1a"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                    <linearGradient
                      id="colorAutism"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#1a1a1a" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#1a1a1a"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#eee"
                  />
                  <XAxis
                    dataKey="year"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#1a1a1a', fontSize: 14 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#1a1a1a', fontSize: 14 }}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '16px',
                      border: 'none',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    }}
                    itemStyle={{ color: '#1a1a1a', fontSize: '14px' }}
                    labelStyle={{ color: '#1a1a1a' }}
                  />
                  <Legend
                    wrapperStyle={{ color: '#1a1a1a', fontSize: '14px' }}
                  />
                  <Area
                    animationDuration={2000}
                    type="monotone"
                    dataKey="intellectual"
                    name="지적장애 (급증)"
                    stackId="1"
                    stroke="#1a1a1a"
                    fill="url(#colorIntellectual)"
                  />
                  <Area
                    animationDuration={2000}
                    type="monotone"
                    dataKey="autism"
                    name="자폐성장애 (급증)"
                    stackId="1"
                    stroke="#1a1a1a"
                    fill="url(#colorAutism)"
                  />
                  <Area
                    animationDuration={2000}
                    type="monotone"
                    dataKey="physical"
                    name="지체장애 (감소)"
                    stackId="1"
                    stroke="#cbd5e0"
                    fill="#cbd5e0"
                  />
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-sm text-[#1a1a1a] text-right mt-4">
                출처: 교육부, 특수교육통계연보 (2015~2024)
              </p>
            </div>
          </section>
        </FadeIn>

        {/* Section 6: Teacher's Environment */}
        <FadeIn>
          {/* mb-24 -> mb-40 로 변경 */}
          <section className="mb-40">
            <div className="bg-[#e9ecef] rounded-[40px] p-12 md:p-20">
              <h2
                className="text-4xl md:text-5xl font-black mb-6 text-[#1a1a1a]"
                style={{ wordBreak: 'keep-all' }}
              >
                특수교사 환경 개선,
                <br />
                <span className="text-highlight">학생 교육권 보장</span>의 시작
              </h2>
              <p
                className="text-2xl text-gray-600 mb-16 font-medium"
                style={{ wordBreak: 'keep-all' }}
              >
                "교사가 건강해야 학생도 건강하게 배울 수 있습니다." <br />
                통계로 보는 특수교사의 현실은 처참합니다.
              </p>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bg-white p-10 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex justify-between items-start mb-8">
                    <h4 className="text-xl font-bold text-[#1a1a1a] whitespace-nowrap">
                      과중한 업무량
                    </h4>
                    <div className="bg-gray-100 p-3 rounded-xl">
                      <Clock className="text-gray-600 w-8 h-8" />
                    </div>
                  </div>
                  <div className="mb-6">
                    <span className="block text-base text-gray-500 mb-2">
                      주당 평균 근무
                    </span>
                    <span className="text-5xl font-black text-highlight">
                      <CountUp end={52} />
                      <span className="text-2xl text-gray-400 font-bold ml-2">
                        시간
                      </span>
                    </span>
                  </div>
                  <p
                    className="text-gray-500 text-base leading-relaxed"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    법정 정원 초과 학급 담당, IEP 작성 및 쏟아지는 행정 업무
                  </p>
                </div>

                {/* Card 2 */}
                <div className="bg-white p-10 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex justify-between items-start mb-8">
                    <h4 className="text-xl font-bold text-[#1a1a1a] whitespace-nowrap">
                      부족한 시간
                    </h4>
                    <div className="bg-gray-100 p-3 rounded-xl">
                      <Users className="text-gray-600 w-8 h-8" />
                    </div>
                  </div>
                  <div className="mb-6">
                    <span className="block text-base text-gray-500 mb-2">
                      학생 1명당 일평균
                    </span>
                    <span className="text-5xl font-black text-highlight">
                      <CountUp end={34} />
                      <span className="text-2xl text-gray-400 font-bold ml-2">
                        분
                      </span>
                    </span>
                  </div>
                  <p
                    className="text-gray-500 text-base leading-relaxed"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    학생별 맞춤 교육이 절실하지만, 물리적 시간이 절대적으로
                    부족합니다.
                  </p>
                </div>

                {/* Card 3 */}
                <div className="bg-white p-10 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex justify-between items-start mb-8">
                    <h4 className="text-xl font-bold text-[#1a1a1a] whitespace-nowrap">
                      정서적 소진
                    </h4>
                    <div className="bg-gray-100 p-3 rounded-xl">
                      <Activity className="text-gray-600 w-8 h-8" />
                    </div>
                  </div>
                  <div className="mb-6">
                    <span className="block text-base text-gray-500 mb-2">
                      교사 번아웃 경험
                    </span>
                    <span className="text-5xl font-black text-highlight">
                      <CountUp end={67.3} />
                      <span className="text-2xl text-gray-400 font-bold ml-2">
                        %
                      </span>
                    </span>
                  </div>
                  <p
                    className="text-gray-500 text-base leading-relaxed"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    학부모 민원, 돌발 행동 대응, 동료 갈등으로 인해 교사들이
                    떠나고 있습니다.
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-500 text-right mt-8">
                출처: 교육부 통계 및 교원단체 실태조사 재구성
              </p>

              {/* Cycle Visualization */}
              <div className="mt-12 bg-white p-12 rounded-[32px] shadow-sm">
                <h4 className="text-xl font-bold mb-10 text-center text-gray-400 uppercase tracking-widest">
                  악순환의 고리 (Vicious Cycle)
                </h4>
                <div className="flex flex-col md:flex-row justify-between items-center text-center space-y-6 md:space-y-0 text-base md:text-lg">
                  <div className="font-bold text-[#1a1a1a] bg-gray-50 px-8 py-4 rounded-full shadow-sm">
                    인프라 부족
                  </div>
                  <ArrowRight className="text-gray-300 w-8 h-8 rotate-90 md:rotate-0 animate-pulse" />
                  <div className="font-bold text-[#1a1a1a] bg-gray-50 px-8 py-4 rounded-full shadow-sm">
                    교사 1인당 과다 학생
                  </div>
                  <ArrowRight className="text-gray-300 w-8 h-8 rotate-90 md:rotate-0 animate-pulse" />
                  <div className="font-bold text-[#1a1a1a] bg-gray-50 px-8 py-4 rounded-full shadow-sm">
                    교육 질 저하 & 소진
                  </div>
                  <ArrowRight className="text-gray-300 w-8 h-8 rotate-90 md:rotate-0 animate-pulse" />
                  <div className="font-bold text-white bg-highlight px-8 py-4 rounded-full shadow-md transform hover:scale-110 transition-transform">
                    학생 교육권 침해
                  </div>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Section 6.5: Education Curriculum Gap */}
        <FadeIn>
          {/* mb-24 -> mb-40 로 변경 */}
          <section className="mb-40">
            <div className="report-card p-12 md:p-16 border border-gray-100">
              {/* Header */}
              <div className="flex items-start mb-12">
                <div className="bg-red-50 p-4 rounded-full mr-6">
                  <AlertTriangle className="text-red-500 w-10 h-10" />
                </div>
                <div>
                  <h2 className="text-4xl font-bold text-[#1a1a1a] mb-3">
                    10년째 멈춘 교육
                  </h2>
                  <p
                    className="text-xl text-gray-500 font-medium"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    발달장애 학생은{' '}
                    <span className="text-highlight font-bold">34%</span>{' '}
                    늘어나는데,
                    <br />
                    특수교사 양성 교육은 여전히{' '}
                    <span className="text-[#1a1a1a] font-bold decoration-4 underline decoration-red-200">
                      10년 전
                    </span>
                    에 머물러 있습니다.
                  </p>
                </div>
              </div>

              {/* Doctor Analogy Box */}
              <div className="bg-gray-50 rounded-[32px] p-10 mb-16 border-l-8 border-highlight">
                <div className="flex items-center mb-6">
                  <Stethoscope className="text-highlight w-8 h-8 mr-4" />
                  <h3 className="text-2xl font-bold text-[#1a1a1a]">
                    이게 얼마나 심각한 문제인가요?
                  </h3>
                </div>
                <p
                  className="text-xl text-gray-700 leading-loose font-medium"
                  style={{ wordBreak: 'keep-all' }}
                >
                  "의사가 되려는 학생이{' '}
                  <span className="bg-white px-3 py-1.5 rounded-lg font-bold border border-gray-200 mx-1">
                    내과 3학점
                  </span>
                  ,{' '}
                  <span className="bg-white px-3 py-1.5 rounded-lg font-bold border border-gray-200 mx-1">
                    외과 3학점
                  </span>
                  ,{' '}
                  <span className="bg-white px-3 py-1.5 rounded-lg font-bold border border-gray-200 mx-1">
                    소아과 3학점
                  </span>
                  만 듣고 졸업하는 것과 같습니다.{' '}
                  <br className="hidden md:block" />
                  그런데 그 의사가 실제 병원에서는{' '}
                  <span className="text-highlight font-bold underline decoration-4 decoration-orange-200">
                    특정 질환(발달장애) 환자를 가장 많이 봐야 하는 상황
                  </span>
                  입니다."
                </p>
              </div>

              <div className="flex flex-col gap-20">
                {/* Credit Chart */}
                <div>
                  <h4 className="text-2xl font-bold mb-8 text-[#1a1a1a] flex items-center">
                    <BookOpen className="w-8 h-8 mr-3 text-gray-400" />
                    특수교사 양성 학점: 현재 vs 권장
                  </h4>
                  <div className="space-y-10">
                    {/* Current */}
                    <div>
                      <div className="flex justify-between text-base text-gray-500 mb-3">
                        <span>현재 (모든 장애 유형 균등 배분)</span>
                        <span>각 3학점 (총 21학점)</span>
                      </div>
                      <div className="flex gap-2 h-12">
                        {[...Array(7)].map((_, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors relative group"
                          >
                            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-sm px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              3학점
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recommended */}
                    <div>
                      <div className="flex justify-between text-base text-highlight font-bold mb-3">
                        <span>권장 (현실 반영)</span>
                        <span>발달장애 영역 대폭 강화</span>
                      </div>
                      <div className="flex gap-2 h-12">
                        <div className="flex-[5] bg-highlight rounded-lg relative group">
                          <span className="absolute top-1/2 left-6 -translate-y-1/2 text-white font-bold text-lg">
                            발달장애 (30학점+)
                          </span>
                        </div>
                        <div className="flex-[1] bg-gray-200 rounded-lg"></div>
                        <div className="flex-[1] bg-gray-200 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                  <p
                    className="mt-6 text-base text-gray-500 leading-relaxed"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    * 현재 전국 36개 대학은 모든 장애 유형을 균등하게
                    가르치지만, 현장에서는 발달장애 전문성이 절대적으로
                    요구됩니다.
                  </p>
                  <p className="mt-2 text-sm text-gray-400">
                    출처: 정은솔·류재연(2025), 향후 10년간 장애 학생 수 추이
                    예측에 따른 특수교사 양성과정의 발달장애 관련 학점 개선 방안
                  </p>
                </div>

                {/* Budget Chart */}
                <div>
                  <h4 className="text-2xl font-bold mb-8 text-[#1a1a1a] flex items-center">
                    <TrendingUp className="w-8 h-8 mr-3 text-gray-400" />
                    특수교육 예산 추이 (단위: 억원)
                  </h4>
                  <div className="h-[350px] w-full bg-gray-50 rounded-2xl p-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={budgetData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="year" tick={{ fontSize: 14 }} />
                        <Tooltip
                          cursor={{ fill: 'transparent' }}
                          contentStyle={{
                            borderRadius: '12px',
                            border: 'none',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                          }}
                        />
                        <Bar
                          dataKey="value"
                          fill="#3b82f6"
                          radius={[6, 6, 0, 0]}
                          barSize={50}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <p
                    className="mt-6 text-xl text-gray-500 leading-relaxed"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    예산은 매년 증가하고 있지만, <br />
                    <span className="font-bold text-[#1a1a1a]">
                      단순 예산 투입만으로는 '교육의 질' 문제를 해결할 수 없음
                    </span>
                    을 보여줍니다.
                  </p>
                  <p className="mt-2 text-sm text-gray-400">
                    출처: 교육부, 제6차 특수교육발전 5개년 계획 (2023~2027)
                  </p>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* NEW: Legal Standard Section */}
        <FadeIn>
          <TeacherDemandSection />
        </FadeIn>

        {/* Section 7: 6th Plan - Revamped Storytelling Version */}
        <FadeIn delay={100}>
          {/* mb-24 -> mb-40 로 변경 */}
          <section className="mb-40">
            {/* Section Header */}
            <div className="mb-24 text-center">
              <div className="inline-block px-5 py-2 mb-6 text-sm font-bold tracking-widest text-[#FF5A00] bg-[#FFF0E6] rounded-full uppercase">
                Reality Check
              </div>
              <h2
                className="text-5xl md:text-6xl font-black text-[#1a1a1a] mb-8"
                style={{ wordBreak: 'keep-all' }}
              >
                반복되는 약속, 변하지 않는 현실
              </h2>
              <p
                className="text-2xl text-gray-700 font-medium max-w-3xl mx-auto leading-relaxed"
                style={{ wordBreak: 'keep-all' }}
              >
                "5년마다 새로운 계획이 발표되지만,
                <br />
                현장의 교사와 학생들은 여전히 '기본권'을 위해 싸우고 있습니다."
              </p>
            </div>

            {/* 1. Status Diagnosis: Light and Shadow (Storytelling Card) */}
            <div className="grid md:grid-cols-2 gap-12 mb-32">
              {/* Positive Card */}
              <div className="bg-white p-12 rounded-[40px] border border-green-100 shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-24 bg-green-50 rounded-full blur-3xl opacity-50 transform translate-x-12 -translate-y-12 group-hover:scale-110 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold text-green-800 mb-8 flex items-center">
                    <CheckCircle2 className="w-10 h-10 mr-4 text-green-600" />{' '}
                    긍정적 변화
                  </h3>
                  <ul className="space-y-6 text-gray-700 text-lg">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-3 mr-4 shrink-0"></span>
                      <span
                        className="font-medium"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        특수교육 예산 5년간 56.8% 대폭 증액
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-3 mr-4 shrink-0"></span>
                      <span
                        className="font-medium"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        특수학급 신설 및 교사 채용 확대
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-3 mr-4 shrink-0"></span>
                      <span
                        className="font-medium"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        장애 유형별 맞춤형 프로그램 개발 착수
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Negative Card */}
              <div className="bg-white p-12 rounded-[40px] border border-red-100 shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-24 bg-red-50 rounded-full blur-3xl opacity-50 transform translate-x-12 -translate-y-12 group-hover:scale-110 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold text-red-800 mb-8 flex items-center">
                    <XCircle className="w-10 h-10 mr-4 text-red-600" /> 여전한
                    한계
                  </h3>
                  <ul className="space-y-6 text-gray-700 text-lg">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-3 mr-4 shrink-0"></span>
                      <span
                        className="font-medium"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        학생 수 증가 속도 &gt; 인프라 확충 속도
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-3 mr-4 shrink-0"></span>
                      <span
                        className="font-medium"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        학급당 학생 수 권장 기준 미달성 지속
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-3 mr-4 shrink-0"></span>
                      <span
                        className="font-medium"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        특수학교 신설, 주민 반대로 지연
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Expert Quote Block */}
            <div className="max-w-5xl mx-auto mb-32 bg-gray-50 border-l-8 border-highlight p-12 rounded-r-3xl shadow-sm">
              <div className="flex items-start">
                <Quote className="text-highlight w-12 h-12 mr-6 shrink-0 transform rotate-180" />
                <div>
                  <p
                    className="text-lg md:text-xl text-gray-800 font-bold leading-relaxed mb-6"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    "정부의 예산 증액과 5개년 계획은 긍정적이지만, 목표치가 실제
                    수요에 비해 여전히 부족합니다. 특히 학급당 학생 수를 권장
                    기준인 6명 이하로 낮추려면 현재 계획보다 최소 30% 이상의
                    추가 학급과 교사가 필요합니다."
                  </p>
                  <p className="text-gray-500 font-medium text-right text-lg">
                    - 한국특수교육학회 정책연구팀
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Timeline Roadmap */}
            <div className="mb-32">
              <h3
                className="text-3xl font-bold text-[#1a1a1a] mb-16 flex items-center justify-center"
                style={{ wordBreak: 'keep-all' }}
              >
                <span className="bg-[#1a1a1a] text-white px-5 py-2 rounded-full text-base mr-4">
                  Timeline
                </span>
                미래를 향한 3단계 로드맵
              </h3>

              <div className="relative max-w-6xl mx-auto">
                {/* Connecting Line (Desktop) */}
                <div className="absolute top-14 left-0 w-full h-1.5 bg-gray-200 hidden md:block rounded-full"></div>

                <div className="grid md:grid-cols-3 gap-12 relative z-10">
                  {/* Phase 1 */}
                  <div className="bg-white p-10 rounded-[32px] shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-[#FF5A00] font-black text-3xl mb-2">
                      2024-2025
                    </div>
                    <h4 className="text-2xl font-bold text-gray-800 mb-8 pb-4 border-b border-gray-100">
                      기반 조성기
                    </h4>
                    <ul className="space-y-4 text-base text-gray-600 font-medium">
                      <li
                        className="flex items-center"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        <CheckCircle2 className="w-5 h-5 mr-3 text-green-500" />{' '}
                        특수학교 3개교 신설 (경기, 충남 등)
                      </li>
                      <li
                        className="flex items-center"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        <CheckCircle2 className="w-5 h-5 mr-3 text-green-500" />{' '}
                        AI 기반 교육 선도학교 5개교 시범 운영
                      </li>
                      <li
                        className="flex items-center"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        <CheckCircle2 className="w-5 h-5 mr-3 text-green-500" />{' '}
                        중도중복장애 학급 감축 법적 근거 마련
                      </li>
                    </ul>
                  </div>

                  {/* Phase 2 */}
                  <div className="bg-white p-10 rounded-[32px] shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300 relative">
                    <div className="absolute -top-4 -right-4 bg-blue-500 text-white text-sm font-bold px-4 py-1.5 rounded-full">
                      Focus
                    </div>
                    <div className="text-blue-600 font-black text-3xl mb-2">
                      2026
                    </div>
                    <h4 className="text-2xl font-bold text-gray-800 mb-8 pb-4 border-b border-gray-100">
                      확산 및 고도화
                    </h4>
                    <p
                      className="text-gray-600 text-base leading-relaxed mb-6"
                      style={{ wordBreak: 'keep-all' }}
                    >
                      조성된 기반을 바탕으로 맞춤형 교육 모델을 전국적으로
                      확산하고 지원 체계를 고도화합니다.
                    </p>
                    <ul className="space-y-4 text-base text-gray-600 font-medium">
                      <li
                        className="flex items-center"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        <ArrowRight className="w-5 h-5 mr-3 text-blue-500" /> AI
                        선도학교 확대 운영
                      </li>
                      <li
                        className="flex items-center"
                        style={{ wordBreak: 'keep-all' }}
                      >
                        <ArrowRight className="w-5 h-5 mr-3 text-blue-500" />{' '}
                        대학 연계 전공과 모델 도입
                      </li>
                    </ul>
                  </div>

                  {/* Phase 3 */}
                  <div className="bg-white p-10 rounded-[32px] shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-gray-400 font-black text-3xl mb-2">
                      2027
                    </div>
                    <h4 className="text-2xl font-bold text-gray-800 mb-8 pb-4 border-b border-gray-100">
                      미래형 정착기
                    </h4>
                    <p
                      className="text-gray-600 text-base leading-relaxed"
                      style={{ wordBreak: 'keep-all' }}
                    >
                      에듀테크 기반의 미래형 특수교육 시스템이 현장에 안정적으로
                      정착되어 모든 학생이 혜택을 누립니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Core Tasks (Detailed Cards) */}
            <div className="max-w-6xl mx-auto">
              <h3 className="text-3xl font-bold text-[#1a1a1a] mb-12 text-center">
                핵심 실행 과제
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-md hover:shadow-xl transition-shadow group">
                  <div className="bg-orange-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <Zap className="text-orange-500 w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4 text-gray-900">
                    에듀테크 도입
                  </h4>
                  <p
                    className="text-gray-600 text-base leading-relaxed mb-6"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    AI 로봇을 활용한 사회성 훈련 및 VR/AR 직업 체험관 143개소
                    구축
                  </p>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-orange-500 w-1/3 h-full"></div>
                  </div>
                  <p className="text-sm text-gray-400 mt-3 text-right">
                    진행률 33%
                  </p>
                </div>

                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-md hover:shadow-xl transition-shadow group">
                  <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <School className="text-blue-500 w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4 text-gray-900">
                    학교 다양화
                  </h4>
                  <p
                    className="text-gray-600 text-base leading-relaxed mb-6"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    대학 연계형 예술·체육 중점 특수학교 및 소규모 학교 모델 도입
                  </p>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-500 w-1/4 h-full"></div>
                  </div>
                  <p className="text-sm text-gray-400 mt-3 text-right">
                    진행률 25%
                  </p>
                </div>

                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-md hover:shadow-xl transition-shadow group">
                  <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <HeartHandshake className="text-green-500 w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4 text-gray-900">
                    통합교육 내실화
                  </h4>
                  <p
                    className="text-gray-600 text-base leading-relaxed mb-6"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    일반-특수교사 협력 수업 모델 '정다운학교' 200교까지 확대
                    운영
                  </p>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-green-500 w-1/2 h-full"></div>
                  </div>
                  <p className="text-sm text-gray-400 mt-3 text-right">
                    진행률 50%
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-400 mt-12 text-right">
                출처: 교육부, 제6차 특수교육발전 5개년 계획 (2023~2027)
              </p>
            </div>
          </section>
        </FadeIn>

        {/* Closing & Credits */}
        <FadeIn delay={200}>
          <footer className="bg-[#fff] border-t-8 border-[#1a1a1a] rounded-[40px] p-16 md:p-24 text-center relative overflow-hidden group shadow-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-16 leading-tight text-[#1a1a1a]">
              모두의 교육권을 위하여
            </h2>
            <div className="max-w-4xl mx-auto space-y-12 text-gray-600 leading-relaxed text-xl md:text-2xl font-light mb-20">
              <p
                className="font-handwriting text-6xl md:text-7xl leading-snug text-[#1a1a1a] mb-6"
                style={{ wordBreak: 'keep-all' }}
              >
                결국 교육은 '사람'입니다.
              </p>
              <p
                className="text-lg text-gray-500"
                style={{ wordBreak: 'keep-all' }}
              >
                특수교사가 안정적인 환경에서 헌신할 수 있을 때,
                <br />
                발달장애 학생들도 비로소 진정한 교육을 받을 수 있습니다.
              </p>
              <p
                className="text-xl md:text-2xl text-gray-600 font-serif"
                style={{ wordBreak: 'keep-all' }}
              >
                발달장애 학생의 교육권은 단순히 '특수한' 누군가의 문제가
                아닙니다.
                <br />
                이는 우리 사회가 얼마나 포용적이고 평등한지를 보여주는
                척도입니다.
              </p>
              <p
                className="text-xl md:text-2xl text-gray-600 font-serif"
                style={{ wordBreak: 'keep-all' }}
              >
                현재 전국 10만 6천여 명의 특수교육 대상 학생과 그 가족들은 교육
                인프라의 부족으로 매일 전쟁 같은 하루를 보냅니다.
                <strong className="text-highlight font-bold block mt-6">
                  2034년까지 발달장애 학생은 34% 더 늘어날 것으로 예측됩니다.
                </strong>
              </p>
            </div>

            {/* Team Credits Section */}
            <div className="max-w-5xl mx-auto border-t border-gray-100 pt-16">
              <h4 className="text-base font-bold text-gray-400 mb-10 uppercase tracking-widest">
                만든 사람들
              </h4>
              <div className="grid md:grid-cols-2 gap-8 text-left text-base text-gray-600 bg-gray-50 p-12 rounded-[32px]">
                <div>
                  <span
                    className="block font-bold text-[#1a1a1a] mb-2 text-lg"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    조선대학교 미디어커뮤니케이션학과
                  </span>
                  <ul className="space-y-2">
                    <li>
                      20212999 박의준{' '}
                      <span className="text-sm text-gray-500">(기획)</span>
                    </li>
                    <li>
                      20221282 신지원{' '}
                      <span className="text-sm text-gray-500">(기획)</span>
                    </li>
                    <li>
                      20234728 김예린{' '}
                      <span className="text-sm text-gray-500">
                        (기획, 제작)
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <span
                    className="block font-bold text-[#1a1a1a] mb-2 text-lg"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    조선대학교 유럽언어문화학부
                    <span className="text-gray-500 font-normal ml-2 text-sm">
                      (스페인중남미전공)
                    </span>
                  </span>
                  <ul className="space-y-2">
                    <li>
                      20230447 김채린{' '}
                      <span className="text-sm text-gray-500">(기획)</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="text-center mt-12 text-gray-400 text-sm">
                2025년 12월 7일
              </div>
            </div>
          </footer>
        </FadeIn>
      </div>
    </div>
  );
};

export default App;
