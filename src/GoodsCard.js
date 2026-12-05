export default function GoodsCard({ image, name, price }) {
	return (
		<div className="goods-card">
			<img src={process.env.PUBLIC_URL + image} alt={name} />
			<h3 className="goods-name">{name}</h3>
			<p>Ціна: {price.toLocaleString('uk-UA')} грн</p>
		</div>
	);
}
