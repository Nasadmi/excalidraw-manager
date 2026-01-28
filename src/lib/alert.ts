import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

export const alerts = withReactContent(Swal);

export const toast = alerts.mixin({
  toast: true,
  position: 'bottom-end',
  showConfirmButton: false,
  timer: 3000,
})