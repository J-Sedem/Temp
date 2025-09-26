import IntroImage from "../introImage/IntroImage"

const Intro = () => {
    return (
        <article className='intro md:px-6'>
            <h3 className='font-semibold leading-[27px] md:leading-[40px] lg:leading-[50px] text-[#08283B] text-[20px] md:text-[40px] mb-1 md:pb-2' >Gain Clear Insights Into Your Licensing Costs With AWS OLA</h3>
            <p className='font-normal leading-[21.6px] md:leading-[24.3px] text-[16px] md:text-[18px] text-[var(--grayscale-base-black)] mb-8'>AWS Optimization and Licensing Assessments (OLA) provide a clear and actionable view of your current on-premise and cloud environments. Together, we identify opportunities to cut expenses, streamline resources, and efficiently transition licenses.</p>

            <div className='grid grid-cols-1 md:grid-cols-2 divide-y-[8px] md:divide-x-6 h-[185px] md:h-[381px]'>
                <IntroImage
                    title="Why Choose OLA"
                    imageUrl="/collaboration.png"
                    desc="Build a reliable foundation for migration decisions and investments"
                />
                <IntroImage
                    title="Why Choose OLA"
                    imageUrl="/collaboration_2.png"
                    desc="Unlock up to 50% savings compared to on-premise usage"
                />
            </div>
        </article>
    )
}

export default Intro