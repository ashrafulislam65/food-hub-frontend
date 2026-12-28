import Swal from "sweetalert2";

const color = "#f97316";

export const toast = (title: string) =>
  Swal.fire({ toast: true, position: "top-end", icon: "success", title, showConfirmButton: false, timer: 2000 });

export const showError = (text: string) =>
  Swal.fire({ icon: "error", title: "সমস্যা হয়েছে", text, confirmButtonColor: color });

export const successBox = (title: string, text: string) =>
  Swal.fire({ icon: "success", title, text, confirmButtonColor: color });

export const confirmAction = async (title: string, confirmButtonText = "হ্যাঁ, ডিলিট করুন") =>
  (
    await Swal.fire({
      icon: "warning",
      title,
      showCancelButton: true,
      confirmButtonText,
      cancelButtonText: "না",
      confirmButtonColor: color,
    })
  ).isConfirmed;