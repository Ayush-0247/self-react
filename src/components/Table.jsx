const Table = ({ data , columns}) => {
  return (
    <div>
      <p>total : {data.length}</p>
       <div className="overflow-x-auto">
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-800 text-white">
          {/* <tr>
            <th className="border p-3">ID</th>
            <th className="border p-3">Title</th>
            <th className="border p-3">Category</th>
            <th className="border p-3">Price</th>
            <th className="border p-3">Rating</th>
            <th className="border p-3">Count</th>
          </tr> */}
          <tr>
            {
              columns.map((col)=>{
                return(
                  <th className="border p-3" key={col}>{col}</th>
                )
              })
            }
          </tr>
        </thead>

        {/* <tbody>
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
        </tbody> */}
         <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            {columns.map(col => (
              <td key={col}>{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
      </table>
    </div>
    </div>
   
  );
};
export default Table;