import mouseImage from '../assets/mouse.svg';
import keyboardImage from '../assets/keyboard.svg';
import headsetImage from '../assets/headset.svg';
import standImage from '../assets/stand.svg';

export const products = [
  {
    id: 'mouse-wireless',
    name: 'Mouse inalámbrico',
    category: 'Accesorios',
    price: 12990,
    stock: 18,
    image: mouseImage,
    description: 'Mouse óptico inalámbrico con conexión USB, diseño ergonómico y uso cómodo para estudio o trabajo.'
  },
  {
    id: 'keyboard-mechanical',
    name: 'Teclado mecánico',
    category: 'Periféricos',
    price: 45990,
    stock: 9,
    image: keyboardImage,
    description: 'Teclado mecánico compacto con distribución en español y teclas de respuesta precisa.'
  },
  {
    id: 'headset-stereo',
    name: 'Audífonos estéreo',
    category: 'Audio',
    price: 24990,
    stock: 14,
    image: headsetImage,
    description: 'Audífonos acolchados con micrófono integrado para reuniones, clases y entretenimiento.'
  },
  {
    id: 'laptop-stand',
    name: 'Soporte para notebook',
    category: 'Oficina',
    price: 18990,
    stock: 12,
    image: standImage,
    description: 'Soporte ajustable para notebook que ayuda a elevar la pantalla y ordenar el espacio de trabajo.'
  }
];