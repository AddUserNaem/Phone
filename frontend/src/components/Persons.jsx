const Persons = ({ list = [], onDelete }) => {
	if (!Array.isArray(list)) {
		console.warn('Persons got non-array list:', list)
		return null
	}
	return (
		<ul>
			{list.map(p => (
				<li key={p.id}>
					{p.name} {p.number}{' '}
					<button onClick={() => onDelete(p.id)}>delete</button>
				</li>
			))}
		</ul>
	)
}
export default Persons
