interface IntroImageProps {
    title: string;
    desc: string
}

const IntroImage: React.FC<IntroImageProps> = ({ title, desc }) => {
    return (
        <div
            className='flex flex-col-reverse w-full bg-[url("/collaboration.png")] bg-cover bg-center h-[185px] md:h-[650px]'
        >
            <p className='ml-3 text-[var(--base-white)] font-semibold leading-[14.3px] md:leading-[32.4px] mb-4 text-[13px] md:text-[24px]'>{desc}</p>
            <p className='mb-1 ml-3 text-(--grayscale-neutral-100) text-[12px] md:text[16px] leading-[18.5px] md:leading-[21.6px] font-bold pt-3 md:mb-5'>{title}</p>
        </div>
    )
}

export default IntroImage