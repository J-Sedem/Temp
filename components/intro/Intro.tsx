import Image from "next/image"
import IntroImage from "../introImage/IntroImage"

const Intro = () => {
    return (
        <article className='intro md:px-6'>
            <h3 className='font-semibold leading-[27px] md:leading-[40px] text-[#08283B] text-[20px] md:text-[40px] mb-1' >Gain Clear Insights Into Your Licensing Costs With AWS OLA</h3>
            <p className='font-normal leading-[21.6px] md:leading-[24.3px] text-[16px] md:text-[18px] text-[var(--grayscale-base-black)] mb-8'>AWS Optimization and Licensing Assessments (OLA) provide a clear and actionable view of your current on-premise and cloud environments. Together, we identify opportunities to cut expenses, streamline resources, and efficiently transition licenses.</p>

            <div className='grid grid-cols-1 md:grid-cols-2 md:flex-row divide-y-[8px] md:divide-x-6'>
                <IntroImage
                    title="Why Choose OLA"
                    desc="Build a reliable foundation for migration decisions and investments"
                />
                <Image
                    width={100}
                    height={185}
                    alt='The collaboration'
                    src='/collaboration_2.png'
                    className='w-full md:w-[900px] md:h-[650px]'
                />
            </div>
        </article>
    )
}

export default Intro