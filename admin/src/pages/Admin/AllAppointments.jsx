import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets_admin/assets'

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment } = useContext(AdminContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

  // --- FIX 1: Create safe wrapper functions ---
  // This function checks the 'dob' before calling calculateAge.
  // If the dob is missing or the result is NaN, it returns 'N/A'.
  const getSafeAge = (dob) => {
    if (!dob) {
      return 'N/A';
    }
    const age = calculateAge(dob);
    return isNaN(age) ? 'N/A' : age;
  };

  // This function checks the 'slotDate' before formatting it.
  const getSafeSlotDate = (date) => {
    if (!date) {
      return 'No Date';
    }
    // Assuming slotDateFormat can handle valid date strings.
    // This prevents errors if 'date' is null or undefined.
    return slotDateFormat(date);
  };

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b'>
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>

        {/* --- FIX 2: Use the safe functions in your map --- */}
        {appointments.map((item, index) => (
          <div className='flex flex-wrap justify-between max-sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-3 border-b hover:bg-gray-50' key={index}>
            <p className='max-sm:hidden'>{index + 1}</p>

            <div className='flex items-center gap-2'>
              <img className='w-8 rounded-full' src={item.userData.image} alt="" />
              <p>{item.userData.name || 'No Name'}</p> {/* Added fallback for name */}
            </div>

            <p className='max-sm:hidden'>{getSafeAge(item.userData.dob)}</p>
            <p>{getSafeSlotDate(item.slotDate)}, {item.slotTime || 'No Time'}</p>

            <div className='flex items-center gap-2'>
              <img className='w-8 rounded-full bg-gray-200' src={item.docData.image} alt="" />
              <p>{item.docData.name || 'No Name'}</p> {/* Added fallback for name */}
            </div>

            <p>{currency}{item.amount || 0}</p> {/* Added fallback for amount */}

            {
              item.cancelled
                ? <p className='text-red-400 text-xs font-medium'>Cancelled</p>
                : <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="Cancel" />
            }

          </div>
        ))}

      </div>
    </div>
  )
}

export default AllAppointments;