

function Cards({props}) {
  return (
    <div   className="w-[calc(25%-12px)] bg-gray-200 p-4 border rounded-lg" key={props.id}>
        <h1>{props.id}</h1>
        <h1>{props.title}</h1>
        <p>{props.category}</p>
       <p>  {props.rating}</p> 
        <p>{props.stock}</p>
        <p>price: {props.price}</p> 
        <p>{props.brand}</p>
         <p>{props.discountPercentage}</p>
        <img src={props.images[0]} alt={props.title} width={150} />
        <p>{props.description}</p>
    </div>
  )
}

export default Cards