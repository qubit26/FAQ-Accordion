import { useRef } from 'react';
import titleSpark from './../assets/icon-star.svg';
import iconMinus from './../assets/icon-minus.svg';
import iconPlus from './../assets/icon-plus.svg';

const AccordionCard = () => {

    const faqRef = useRef(null);

    
    const toggleFaq = (e) => {
        const faqElements = [...faqRef.current.children];

        faqElements.forEach((child) => {
            if (child.id === e.currentTarget.parentElement.parentElement.id) {
                const answer = child.children[1];
                const icon = e.currentTarget.children[0];

                answer.classList.toggle('hidden');

                if (answer.classList.contains('hidden')) {
                    icon.src = iconPlus;
                } else {
                    icon.src = iconMinus;
                }
            } else {
                const answer = child.children[1];
                const icon = child.children[0].children[1].children[0];

                answer.classList.add('hidden');
                icon.src = iconPlus;
            }
        });
    }

    return (
        <div className="absolute top-32 lg:top-40 left-4.5 lg:left-3/10 w-9/10 lg:w-4/10 mx-auto bg-white rounded-lg p-6 lg:p-8 shadow-lg">
            {/* Title Section */}
            <section className="w-full flex flex-row items-center gap-4 lg:gap-6 mb-5 lg:mb-9">
                <img src={titleSpark} alt="Star" className='w-7 lg:w-auto aspect-square' />
                <h1 className='w-auto text-3xl lg:text-5xl font-bold text-dark-pink'>FAQs</h1>
            </section>

            {/* FAQ Section */}
            <section className='w-full' ref={faqRef}>
                <div className='w-full border-gray-200 border-b py-4 lg:py-8' id='1'>
                    <div className='w-full flex justify-between items-center'>
                        <h2 className='w-8/10 lg:w-9/10 lg:text-2xl font-medium text-dark-pink'>How many team members can I invite?</h2>

                        <button className='text-accent-pink cursor-pointer' onClick={toggleFaq}>
                            <img src={iconPlus} alt="Minus Icon" className='w-auto aspect-square' />
                        </button>
                    </div>

                    <p className='hidden w-full py-2.5 text-answer-text'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. A quidem libero facilis voluptatem accusamus odio quod obcaecati, repudiandae error, saepe adipisci excepturi earum esse deleniti officiis nisi! Dolor, minima hic!
                    </p>
                </div>

                <div className='w-full border-gray-200 border-b py-4 lg:py-8' id='2'>
                    <div className='w-full flex justify-between items-center'>
                        <h2 className='w-8/10 lg:w-9/10 lg:text-2xl font-medium text-dark-pink'>How many team members can I invite?</h2>

                        <button className='text-accent-pink cursor-pointer' onClick={toggleFaq}>
                            <img src={iconPlus} alt="Minus Icon" className='w-auto aspect-square' />
                        </button>

                    </div>
                    <p className='hidden w-full py-2.5 text-answer-text'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. A quidem libero facilis voluptatem accusamus odio quod obcaecati, repudiandae error, saepe adipisci excepturi earum esse deleniti officiis nisi! Dolor, minima hic!
                    </p>
                </div>

                <div className='w-full border-gray-200 border-b py-4 lg:py-8' id='3'>
                    <div className='w-full flex justify-between items-center'>
                        <h2 className='w-8/10 lg:w-9/10 lg:text-2xl font-medium text-dark-pink'>How many team members can I invite?</h2>

                        <button className='text-accent-pink cursor-pointer' onClick={toggleFaq}>
                            <img src={iconPlus} alt="Minus Icon" className='w-auto aspect-square' />
                        </button>
                    </div>
                    <p className='hidden w-full py-2.5 text-answer-text'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. A quidem libero facilis voluptatem accusamus odio quod obcaecati, repudiandae error, saepe adipisci excepturi earum esse deleniti officiis nisi! Dolor, minima hic!
                    </p>
                </div>

                <div className='w-full py-4 lg:py-8' id='4'>
                    <div className='w-full flex justify-between items-center'>
                        <h2 className='w-8/10 lg:w-9/10 lg:text-2xl font-medium text-dark-pink'>How many team members can I invite?</h2>

                        <button className='text-accent-pink cursor-pointer' onClick={toggleFaq}>
                            <img src={iconPlus} alt="Minus Icon" className='w-auto aspect-square' />
                        </button>
                    </div>
                    <p className='hidden w-full py-2.5 text-answer-text'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. A quidem libero facilis voluptatem accusamus odio quod obcaecati, repudiandae error, saepe adipisci excepturi earum esse deleniti officiis nisi! Dolor, minima hic!
                    </p>
                </div>
            </section>
        </div>
    );
}

export default AccordionCard;