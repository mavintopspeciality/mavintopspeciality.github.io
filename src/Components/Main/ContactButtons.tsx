import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { contactDetails } from '@/Components/Shared/Consts';

const ContactButtons: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <a
        href={`tel:${contactDetails.phoneNumbers[0]}`}
        aria-label="Call Mavintop Hospital"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#128ef3] text-white shadow-[0_14px_32px_rgba(18,142,243,0.32)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0d78cd] focus:outline-none focus:ring-4 focus:ring-[#75c6fc]/30 sm:h-16 sm:w-16"
      >
        <FontAwesomeIcon icon={faPhone} className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
    </div>
  );
};

export default ContactButtons;