// Los vehículos que salen en las tarjetas de Inicio y Vehículos. Las páginas se
// arman solas con lo que haya aquí, así que para agregar, quitar o cambiar un auto
// se toca solo este archivo.

// Las fotos se importan aquí, igual que en una página, para que Astro las optimice.
import sedanRojo from '../assets/sedan-rojo.png';
import showroom from '../assets/showroom.png';

// Un arreglo, entre [ ], con un objeto, entre { }, por vehículo. Todos los objetos
// tienen los mismos datos con los mismos nombres, porque cada uno se vuelve una
// <TarjetaAuto />.
export const autos = [
	{
		modelo: 'Sedán familiar',
		tipo: 'Sedán',
		anio: 2020,
		descripcion: 'Cómodo para la ciudad y para los viajes en familia, con buen espacio interior.',
		precio: 0,
		foto: sedanRojo,
		alt: 'Sedán rojo familiar en exhibición dentro del concesionario',
		foco: '',
	},
	{
		modelo: 'Camioneta 4x4',
		tipo: 'Camioneta',
		anio: 2018,
		descripcion: 'Cabina doble y tracción 4x4, pensada para el trabajo y los caminos de la región.',
		precio: 0,
		foto: showroom,
		alt: 'Camioneta y otros vehículos en exhibición en el showroom de Trinidad',
		foco: '',
	},
	{
		modelo: 'Auto compacto',
		tipo: 'Compacto',
		anio: 2021,
		descripcion: 'Económico y fácil de estacionar, ideal para moverte todos los días por la ciudad.',
		precio: 0,
		foto: sedanRojo,
		alt: 'Auto compacto rojo estacionado en el showroom del concesionario',
		foco: 'object-right',
	},
	{
		modelo: 'Minivan familiar',
		tipo: 'Minivan',
		anio: 2019,
		descripcion: 'Amplia y cómoda para familias grandes, con asientos para todos y buen espacio de carga.',
		precio: 0,
		foto: showroom,
		alt: 'Minivan familiar junto a otros vehículos en el showroom de Trinidad',
		foco: 'object-left',
	},
];

// Una función recibe un dato y devuelve otro. Esta recibe el precio, que por ahora
// es 0 en todos los vehículos, y devuelve el marcador «Bs 00.000» que ya mostraba
// el sitio. Cuando haya precios reales, el formato se cambia solo aquí.
export function precioBs(precio) {
	return 'Bs ' + String(precio).padStart(2, '0') + '.000';
}
