export async function GetProductById(productId) {
  const api_url = `https://fakestoreapi.com/products/${productId}`;
  try {
    const response = await fetch(api_url);
    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }
    const product = await response.json();
    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}
