interface IntroImageProps {
    title: string;
    desc: string
}

const IntroImage: React.FC<IntroImageProps> = ({ title, desc }) => {
    return (
        <div
            className='flex flex-col-reverse w-full bg-[url("/collaboration.png")] bg-cover bg-center h-[185px] min-[720px]:h-[300px]'
        >
            <p className='ml-3 text-[var(--base-white)] font-semibold leading-[14.3px] mb-4 text-[13px] min-[720px]:text-[20px]'>{desc}</p>
            <p className='mb-1 ml-3 text-(--grayscale-neutral-100) text-[12px] leading-[18.5px] font-bold pt-3 min-[720px]:mb-4'>{title}</p>
        </div>
    )
}

export default IntroImage