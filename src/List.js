import { Link } from 'react-router-dom';

function List({ items }) {
  if (!items || items.length === 0) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>Items List</h2>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <Link to={`/detail/${item.id}`}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;