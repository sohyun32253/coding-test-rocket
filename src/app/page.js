import Image from "next/image";
import { Zen_Antique } from "next/font/google";
import './globals.css'


const zenAntique = Zen_Antique({
  subsets: ["latin"],
  weight: "400", 
});

export default function Home() {

const datas = [
    { 
      id:1,
       label: "十星",
       text: "(십성)",
       items: [
        {char:'傷官', meaning:'상관'},
        {char:'比肩', meaning:'비견'},
        {char:'傷官', meaning:'상관'},
        {char:'傷官', meaning:'상관'},
       ]
    },
    {
      id: 2,
      label: "天干",
      text: "(천간)",
      items: [
        { char: "壬", meaning: "임수", element: "陽水" },
        { char: "丁", meaning: "정화", element: "陰火"  },
        { char: "癸", meaning: "계수", element: "陰水"  },
        { char: "癸", meaning: "계수", element: "陰水"  },
      ],
      },
     {
    id: 3,
    label: "地支",
    text: "(지지)",
    items: [
      { char: "寅", meaning: "인목", element: "陽木"  },
      { char: "巳", meaning: "사화", element: "陰火"  },
      { char: "亥", meaning: "해수", element: "陰水"  },
      { char: "酉", meaning: "유금", element: "陰金"  },
    ],
  },
  {
    id: 4,
    label: "十星",
    text: "(십성)",
    items: [
      { char: "比肩", meaning: "비견" },
      { char: "劫財", meaning: "겁재" },
      { char: "食神", meaning: "식신" },
      { char: "偏財", meaning: "편재" },
    ],
  },
  {
    id: 5,
    label: "十二運星",
     text: "(십이운성)",
    items: [
      { char: "死", meaning: "사" },
      { char: "帝旺", meaning: "제왕" },
      { char: "胎", meaning: "태" },
      { char: "長生", meaning: "장생" },
    ],
  },
  {
    id: 6,
    label: "十二神殺",
     text: "(십이신살)",
    items: [
      { char: "劫殺", meaning: "겁살" },
      { char: "地殺", meaning: "지살" },
      { char: "驛馬殺", meaning: "역마살" },
      { char: "將星殺", meaning: "장성살" },
    ],
  },
  {
    id: 7,
    label: "貴人",
    text: "(귀인)",
    items: [
      { char: " ", meaning: "없음" },
      { char: " ", meaning: "없음" },
      { char: "天乙", meaning: "천을귀인" },
      { char: "天乙", meaning: "천을귀인" },
    ],
  },  
  ] 

const getColor = (element) => {
  if (element.includes("水")) return "bg-[#2F2F2F] text-white";
  if (element.includes("火")) return "bg-[#C23030] text-white";
  if (element.includes("木")) return "bg-[#18868C] text-white";
  if (element.includes("金")) return "bg-none border border-black box-border";
  return "bg-amber-500"; 
};

  return (
   <div className="w-full max-w-[448px]  mx-auto relative bg-[#F5F3EC] h-[2081px]">
      <div className="w-full max-w-[448px] aspect-[389/667] mx-auto relative ">
        {/* 첫번째 장면 */}
        <Image 
          src='/bg_01.png' alt="기본배경" 
          fill  
          className="object-cover"
        />
        <Image 
          src='/bg_02.png' alt="사다리꼴1"
          width={448} height={100}  
          className="absolute top-[50%] left-[7.1%] w-[93%] h-auto"
        />
        <Image 
          src='/bg_03.png' alt="사다리꼴2" 
          width={448} height={100} 
          className="absolute top-[47%] left-[0] w-[70%] h-[auto]"
        />
        <Image 
          src='/blur_01.png' alt="한자배경1" 
          width={448} height={100}  
          className="w-full h-auto absolute top-[-2%] "
        />
        <Image 
          src='/blur_02.png' alt="한자배경2" 
          width={448} height={100}  
          className="w-full h-auto absolute top-[54%] "
        />
        <Image 
          src='/girl_01.png' alt="주인공" 
          width={448} height={100}  
          className="absolute top-[29.8%] left-[23%] w-[77%] h-auto"
        />
        <Image 
          src='/bg_04.png' alt="검은그라데이션배경" 
          width={448} height={100}  
          className="w-full h-auto absolute top-0"
        />
        <Image 
          src='/bg_05.png' alt="맨하단그라데이션" 
          width={448} height={100}  
          className="w-full h-auto absolute top-[70%]"
        />

        <h1
          className="text-[20px] text-white text-center
          w-[157px] top-[10%] left-[31%] absolute 
          flex flex-col gap-[12px]"
        >
          <span>제 1장</span>
          <Image 
            src='/layer_01.png' alt="문양" 
            width={448} height={100}  
            className="w-[157px] h-auto"
          />
          <span>나의 사주 팔자</span>
        </h1>

        <div className="absolute left-[-40%] bottom-[-120px] w-[150%]">
          <svg
            viewBox="0 0 448 139"
            className="w-full h-auto"
          >
            {/* 말풍선 PNG 이미지 */}
            <image href="/bubble_01.png" x="0" y="0" width="448" height="139" />

            {/* 텍스트 영역 */}
            <foreignObject x="42" y="38" width="368" height="80">
              <div
                className="flex items-center justify-center h-full text-center text-[14px] leading-snug"
              >
                이제 본격적으로 <br />
                로켓님의 사주팔자를 <br />
                분석해볼 차례네요.
              </div>
            </foreignObject>
          </svg>
        </div>
      </div>

      {/* 두번째 장면 */}
      <div className="w-full max-w-[448px] aspect-[351/285] mx-auto relative my-[20px]">
        <Image 
          src='/layer_02.png' alt="레이어" 
          width={448} height={100}  
          className="w-[30%] h-auto absolute top-[61%]"
        />
        <Image 
          src='/hand.png' alt="붓그리는손" 
          width={448} height={100}  
          className="w-[27%] h-auto absolute top-[25%] right-[6%]"
        />
        <Image 
          src='/ssg.png' alt="슥슥" 
          width={448} height={100}  
          className="w-[20%] h-auto absolute top-[28%] right-[24%]"
        /> 
      </div>

      <div className="relative w-full max-w-[448px] mx-auto aspect-[375/306] mt-[10%]">
        <Image 
          src="/girl_02.png"
          alt="메인"
          width={448} height={100}
          className="w-full h-auto"
        />

      {/* 세번째 장면 */}
        <div className="absolute top-[-35%] left-[-35%] w-[150%] h-auto">
          <svg
            viewBox="0 0 448 139"
            className="w-full h-auto"
          >
            {/* 말풍선 PNG 이미지 */}
            <image href="/bubble_02.png" x="0" y="0" width="448" height="139" />

            {/* 텍스트 영역 */}
            <foreignObject x="40" y="19" width="368" height="80">
              <div
                className="flex items-center justify-center h-full text-center text-[14px] leading-snug"
              >
              제가 로켓님의 사주를 <br/>
              보기 쉽게 표로 정리했어요.
              </div>
            </foreignObject>
          </svg>
        </div>
        <Image 
          src="/blur_03.png"
          alt="블러"
          width={448} height={100}
          className="absolute bottom-[-2px] left-0 w-full h-auto"
        />

      <div className="p-4 absolute top-[88%]">
        <div className="px-4 py-[33px] w-full h-auto bg-background border-[3px] border-black shadow-[inset_0_0_0_1px_#2B557E] relative">
          <div className="w-full border border-[#2B557E] absolute top-1.5 left-0"></div>
          <div className="w-full border border-[#2B557E] absolute bottom-1.5 left-0"></div>
          <div className="h-[100%] border border-[#2B557E] absolute left-1.5 top-0"></div>
          <div className="h-[100%] border border-[#2B557E] absolute right-1.5 top-0"></div>
          <Image src='/left.png' alt="왼쪽문양" width={56} height={38} className="absolute top-[45px] left-[9px]"></Image>
          <Image src='/right.png' alt="왼쪽문양" width={56} height={38} className="absolute top-[25px] right-[9px]"></Image>
            <div>
              <div className=" text-center mx-auto flex  flex-col mb-[26px]">
                <h2 className="text-base">김로켓님의 사주</h2>
                <p className="text-xl font-bold">1980년 8월27일 08:10</p>
            </div>
            <div>
              <table className={`w-full table-fixed border-collapse ${zenAntique.className}`}>
                <colgroup>
                  <col className="w-[20%]" /> 
                  <col className="w-[20%]" />
                  <col className="w-[20%]" />
                  <col className="w-[20%]" />
                  <col className="w-[20%]" />
                </colgroup>
                <thead className="text-[21px] font-normal">
                  <tr>
                    <th className="border-none"></th>
                    <th>時</th>
                    <th>日</th>
                    <th>月</th>
                    <th>年</th>
                  </tr>
                </thead>
                <tbody>
                  {datas.map((data) => (
                    <tr key={data.id} className="text-center">
                    <th className="text-center text-[12px]">
                      {data.label} 
                      <small className="block text-[8px]">{data.text}</small>
                    </th>
                    
                    {data.items.map((item, idx) => (
                      <td key={idx} className="p-1.5 aspect-square">
                        {data.id === 2 || data.id === 3 ? (
                          // 카드 UI
                        <div className={` rounded-[12px] p-1  ${getColor(item.element)}`}>
                          <span className="text-[7px] leading-none">{item.meaning}</span>
                          <div className="flex items-center justify-center h-full">
                            <span className="text-[25px] leading-none">{item.char}</span>
                          </div>
                            <span className="text-[8px]">{item.element}</span>
                          </div>
                        ) : (
                          // 기본 UI
                          <div>
                            <span className="text-[14px]">{item.char}</span>
                            <span className="text-[9px] font-bold leading-none">({item.meaning})</span>
                          </div>
                        )}
                      </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
     </div>
   </div>
  );
}
