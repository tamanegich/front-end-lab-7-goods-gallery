import GoodsCard from './GoodsCard';
import './App.css';

const goods = [
	{ id: 1, name: 'Apple',  price: 23, image: '/apple.png' },
	{ id: 2, name: 'elppA',   price: 32, image: '/elppa.png' },
	{ id: 3, name: 'Gold Apple',  price: 986358, image: '/gold-apple.png' },
	{ id: 4, name: 'Radioactive Apple',  price: 9151200000000, image: '/radioactive-apple.png' },
	{ id: 5, name: 'Ice Apple', price: 6.324, image: '/ice-apple.png' },
	{ id: 6, name: 'Bad Apple',  price: 1998, image: '/bad-apple.png' },
	{ id: 7, name: 'Low Res Apple', price: 2.3, image: '/low-res-apple.png' },
	{ id: 8, name: 'No... Apple', price: 0, image: '/no-apple.png'},
	{ id: 9, name: 'Apple???', price: 24, image: '/not-apple.png'},
];

export default function App() {
	return (
		<div className="gallery">
			{goods.map((item) => (
				<GoodsCard
					key={item.id}
					image={item.image}
					name={item.name}
					price={item.price}
				/>
			))}
		</div>
	);
}
