import Cards from "./components/Cards";
import axios from "axios";
import { useState, useEffect } from "react";
function App() {
  const [data, setData] = useState();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState(0);
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [selectedStockStatus, setSelectedStockStatus] = useState("all");
  const [selectedDiscount, setSelectedDiscount] = useState("all");

  const brands = [...new Set(data?.products.map((p) => p.brand))];
  const category = [...new Set(data?.products.map((p) => p.category))];
  const stockStatus = [
    ...new Set(data?.products.map((p) => p.availabilityStatus)),
  ];
  const discount = [10 , 20 , 30 , 40 , 50 , 60 , 70 , 80 , 90 , 100];

  useEffect(() => {
    const getdata = async () => {
      const response = await axios.get(
        "https://dummyjson.com/products?limit=500",
      );
      setData(response.data);
      console.log(response.data);
    };
    getdata();
  }, []);

  // const filteredProducts =
  //   selectedCategory === "all"
  //     ? data?.products
  //     : data?.products.filter(
  //         (product) => product.category === selectedCategory,
  //       );
  // console.log(brands);
  console.log(discount)
  const filteredProducts = data?.products.filter((product) => {
    const categoryMatch =
      selectedCategory === "all" || product.category === selectedCategory;

    let priceMatch = true;

    if (selectedPriceRange !== "all") {
      const [min, max] = selectedPriceRange
        .split("-")
        .map((item) => Number(item.trim()));

      priceMatch = product.price >= min && product.price <= max;
    }

    const searchMatch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchingRatings = product.rating >= rating;

    const brandMatch =
      selectedBrand === "all" || product.brand === selectedBrand;

    const stockMatch =
      selectedStockStatus === "all" || product.stock === selectedStockStatus;


      const discountMatch = selectedDiscount === "all" || product.discountPercentage <= selectedDiscount
    return (
      categoryMatch &&
      priceMatch &&
      searchMatch &&
      matchingRatings &&
      brandMatch &&
      stockMatch &&
      discountMatch
    );
  });

  return (
    <div className="">
      <h1 className="flex justify-center items-center bg-amber-200 text-3xl">
        hiii
      </h1>
      <div className="flex gap-4 ">

        <div className="m-4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="all">All</option>
            {/* <option value="groceries">Groceries</option>
            <option value="home-decoration">Home Decoration</option>
            <option value="furniture">Furniture</option>
            <option value="fragrances">fragrances</option>
            <option value="kitchen-accessories">kitchen-accessories</option> */}
            {category.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="m-4">
          <select
            value={selectedPriceRange}
            onChange={(e) => setSelectedPriceRange(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="all">All</option>
            <option value="0-1000">0 - 1000</option>
            <option value="1000-2000">1000 - 2000</option>
            <option value="2000-3000">2000 - 3000</option>
            <option value="3000-4000">3000 - 4000</option>
            <option value="4000-500000000000">Rest</option>
          </select>
        </div>

        <div className="m-4">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            className="border p-2"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="m-4">
          <select
            value={rating}
            className="border p-2"
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value={0}>All Ratings</option>
            <option value={3}>3+</option>
            <option value={4}>4+</option>
            <option value={4.5}>4.5+</option>
          </select>
        </div>

        <div className="m-4">
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="border p-2 rounded"
          >
            {/* <option value="all">All</option>
            <option value="groceries">Groceries</option>
            <option value="home-decoration">Home Decoration</option>
            <option value="furniture">Furniture</option>
            <option value="fragrances">fragrances</option>
            <option value="kitchen-accessories">kitchen-accessories</option> */}

            <option value="all">All</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div className="m-4">
          <select
            value={selectedStockStatus}
            onChange={(e) => setSelectedStockStatus(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="all">All</option>
            {/* <option value="groceries">Groceries</option>
            <option value="home-decoration">Home Decoration</option>
            <option value="furniture">Furniture</option>
            <option value="fragrances">fragrances</option>
            <option value="kitchen-accessories">kitchen-accessories</option> */}
            {stockStatus.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

<div className="m-4">
           <select
            value={selectedDiscount}
            onChange={(e) => setSelectedDiscount(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="all">All</option>
            {/* <option value="groceries">Groceries</option>
            <option value="home-decoration">Home Decoration</option>
            <option value="furniture">Furniture</option>
            <option value="fragrances">fragrances</option>
            <option value="kitchen-accessories">kitchen-accessories</option> */}
            {discount.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="m-4 border p-3 ">
          <p className="flex items-center justify-center">
            {filteredProducts?.length}
          </p>
        </div>

        

      </div>

      <div className="bg-blue-200 p-4 m-4 flex flex-wrap gap-4">
        {filteredProducts?.map((product) => (
          <Cards key={product.id} props={product} />
        ))}
      </div>
    </div>
  );
}

export default App;
