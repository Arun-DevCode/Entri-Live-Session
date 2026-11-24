export async function getAllProducts() {
  try {
    // Fetch : Get all products
    const res = await fetch("https://fakestoreapi.com/products");

    // Conversion : JSON -> OBject
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}
