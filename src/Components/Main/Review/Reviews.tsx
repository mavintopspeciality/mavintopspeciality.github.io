import { FeedbackData } from '@/Components/Shared/Consts';
import { Helmet } from 'react-helmet-async';
import SectionWrapper from '../SectionWrapper';
import Review from './Review';

const Reviews = () => {
  return (
    <>
      <Helmet>
        <title>Mavintop Hospital Davanagere | Mother, Child &amp; Infertility Care</title>
        <meta name="description" content="Mavintop Hospital in Davanagere provides maternity, gynecology, infertility, IVF, neonatal, pediatric, emergency, and intensive care. Book an appointment or call 08192-222266." />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <SectionWrapper id="reviews">
        <h3 className="text-3xl font-bold text-center mb-10 md:mb-20">
          {FeedbackData.heading}
        </h3>
        <div className="items-center flex flex-col md:flex-row justify-center gap-5">
          {FeedbackData.feedbacks.map((user, index) => (
            <Review key={index} index={index} user={user} />
          ))}
        </div>
      </SectionWrapper>
    </>
  );
};

export default Reviews;
