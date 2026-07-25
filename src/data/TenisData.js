/* import Teni1 from '../../assets/img/AF1.png';
import Teni2 from '../../assets/img/Blazer-Mid.png';
import Teni3 from '../../assets/img/Jordan-Low.png';
import Teni4 from '../../assets/img/Campus-Add.jpg';
import Teni5 from '../../assets/img/Tenis-Futbol.jpg';

export const CARD_INFO = [
    {
        id: 1,
        imgTeni: Teni1,
        nomTeni: "Nike AF1",
        infoTeni: "Teni Air Force 1 diversos Colores",
        emoticon: "♥"
    },
    {
        id: 2,
        imgTeni: Teni2,
        nomTeni: "Nike Blazer Mid",
        infoTeni: "Teni clasico Nike Bota Media",
        emoticon: "♥"
    },
    {
        id: 3,
        imgTeni: Teni3,
        nomTeni: "Air Jordan 1 low",
        infoTeni: "Diseño clasico teni corto",
        emoticon: "♥"
    },
    {
        id: 4,
        imgTeni: Teni4,
        nomTeni: "Adidas",
        infoTeni: "Teni para correr etc..z",
        emoticon: "♥"
    },
    {
        id: 5,
        imgTeni: Teni5,
        nomTeni: "Adidas",
        infoTeni: "Teni para correr etc..z",
        emoticon: "♥"
    }
]; */
import Teni1 from '../assets/img/AF1.png';
import Teni2 from '../assets/img/Blazer-Mid.png';
import Teni3 from '../assets/img/Jordan-Low.png';
import Teni4 from '../assets/img/Campus-Add.jpg';
import Teni5 from '../assets/img/Tenis-Futbol.jpg';

export const CARD_INFO = [
    {
        id: 1,
        imgTeni: Teni1,
        nomTeni: "Nike AF1",
        infoTeni: "Teni Air Force 1 diversos Colores",
        emoticon: "♥",
        galeria: [Teni1, Teni2, Teni3] // Preparado para el carrusel
    },
    {
        id: 2,
        imgTeni: Teni2,
        nomTeni: "Nike Blazer Mid",
        infoTeni: "Teni clasico Nike Bota Media",
        emoticon: "♥",
        galeria: [Teni2, Teni1]
    },
    {
        id: 3,
        imgTeni: Teni3,
        nomTeni: "Air Jordan 1 low",
        infoTeni: "Diseño clasico teni corto",
        emoticon: "♥",
        galeria: [Teni3]
    },
    {
        id: 4,
        imgTeni: Teni4,
        nomTeni: "Adidas Campus",
        infoTeni: "Teni urbano clasico",
        emoticon: "♥",
        galeria: [Teni4]
    },
    {
        id: 5,
        imgTeni: Teni5,
        nomTeni: "Adidas Futbol",
        infoTeni: "Teni para suela plana",
        emoticon: "♥",
        galeria: [Teni5]
    }
];