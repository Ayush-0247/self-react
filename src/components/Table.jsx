const Table = ({ data }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="border p-3">ID</th>
            <th className="border p-3">Title</th>
            <th className="border p-3">Category</th>
            <th className="border p-3">Price</th>
            <th className="border p-3">Rating</th>
            <th className="border p-3">Count</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-gray-100">
              <td className="border p-3">{item.id}</td>
              <td className="border p-3">{item.title}</td>
              <td className="border p-3">{item.category}</td>
              <td className="border p-3">${item.price}</td>
              <td className="border p-3">{item.rating.rate}</td>
               <td className="border p-3">{item.rating.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Table;