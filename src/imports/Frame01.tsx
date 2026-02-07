function Frame1() {
  return (
    <div className="absolute content-stretch flex gap-[24px] items-center left-0 top-[713px]">
      <div className="bg-[#d9d9d9] shrink-0 size-[88px]" />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[32px] text-black">ISO 27001</p>
      <div className="bg-[#d9d9d9] shrink-0 size-[88px]" />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[32px] text-black">ISO 9001</p>
      <div className="bg-[#d9d9d9] shrink-0 size-[88px]" />
      <p className="font-['Inter:Regular','Noto_Sans_KR:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[32px] text-black">상위권 대학 출신</p>
      <div className="bg-[#d9d9d9] shrink-0 size-[88px]" />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[32px] text-black">AWS Certification</p>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-white relative size-full" data-name="Frame_01">
      <Frame1 />
    </div>
  );
}