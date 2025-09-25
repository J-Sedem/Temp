interface IntroImageProps {
    title: string;
    desc: string
}

const IntroImage: React.FC<IntroImageProps> = ({ title, desc }) => {
    return (
        <div
            className='flex flex-col w-full bg-[url("/collaboration.png")] bg-cover bg-center h-[185px]'
        >
            <p className='mt-20 ml-4 text-(--grayscale-neutral-100) leading-[18.5px] font-bold pt-3 mb-1'>{title}</p>
            <p className='ml-4 text-[var(--base-white)] font-semibold leading-[24.3px] mb-3'>{desc}</p>
        </div>
    )
}

export default IntroImage