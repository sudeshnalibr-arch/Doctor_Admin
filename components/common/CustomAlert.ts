import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import toast from 'react-hot-toast';

const MySwal = withReactContent(Swal);

/**
 * Premium Delete Confirmation Alert
 * @param title - The main heading
 * @param text - The warning description
 * @param onConfirm - The function to execute if the user confirms
 */
export const confirmDelete = async (
  title: string,
  text: string,
  onConfirm: () => Promise<void> | void
) => {
  return MySwal.fire({
    title: `<span style="color: white; font-weight: 900; font-family: inherit;">${title}</span>`,
    html: `<p style="color: #94A3B8; font-weight: 500;">${text}</p>`,
    icon: 'warning',
    iconColor: '#EF4444',
    showCancelButton: true,
    confirmButtonText: 'Confirm Delete',
    cancelButtonText: 'Cancel',
    background: '#0F172A',
    confirmButtonColor: '#EF4444',
    cancelButtonColor: '#1E293B',
    reverseButtons: true, // Puts "Cancel" on the left, "Delete" on the right
    customClass: {
      popup: 'rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden',
      confirmButton: 'rounded-xl px-6 py-3 font-black uppercase text-[10px] tracking-widest m-2',
      cancelButton: 'rounded-xl px-6 py-3 font-black uppercase text-[10px] tracking-widest m-2'
    }
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await onConfirm();
        toast.success('Registry updated successfully', {
          style: {
            background: '#0F172A',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)'
          }
        });
      } catch (error) {
        toast.error('Operation failed');
      }
    }
  });
};