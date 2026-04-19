import { useParams, Link } from 'react-router-dom';

function Detail({ items }) {
  const { id } = useParams();

  const item = items.find(item => item.id.toString() === id);

  if (!item) {
    return <p>Item not found</p>;
  }

  return (
    <div>
      <Link to="/">← Back</Link>

      <h2>Item Details</h2>
      <p><strong>ID:</strong> {item.id}</p>
      <p><strong>Name:</strong> {item.name}</p>

      {item.data && (
        <ul>
          {Object.entries(item.data).map(([key, value]) => (
            <li key={key}>
              {key}: {value}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Detail;