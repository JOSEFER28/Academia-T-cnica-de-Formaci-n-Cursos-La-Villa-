import Swal from 'sweetalert2'


export const showAlert = (type, title, text) => {
  return Swal.fire({
    icon: type,
    title: title,
    text: text,
    confirmButtonText: 'Aceptar',
    cancelButtonText: 'Cancelar',
    customClass: {
      confirmButton: 'btn btn-primary'
    }
  });
}