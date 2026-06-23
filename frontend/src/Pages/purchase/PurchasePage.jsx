import { useState, useEffect } from "react";
import { Container, Typography, Paper } from "@mui/material";
import PurchaseList from "../../Component/purhcase/PurhcaseList";
import PurchaseForm from "../../Component/purhcase/purchaseForm";
import customFetch from "../../utils/customFetch";
import { toast } from "react-toastify";

export default function PurchasePage() {
  const [products, setProducts] = useState([]);
  const [purchases, setPurchases] = useState([]);

  const fetchProducts = async () => {
    try {
      const { data } = await customFetch.get("/products");
      setProducts(data.products || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch products");
    }
  };

  const fetchPurchases = async () => {
    try {
      const { data } = await customFetch.get("/purchases");
      const mappedPurchases = (data.purchases || []).map((p) => ({
        ...p,
        id: p._id,
        date: new Date(p.date).toLocaleDateString(),
        items: (p.items || []).map((item) => ({
          ...item,
          productId: item.productId,
        })),
      }));
      setPurchases(mappedPurchases);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch purchases history");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchPurchases();
  }, []);

  // 🔥 MAIN HANDLER
  const handlePurchase = async (rows) => {
    try {
      const formattedItems = rows.map((r) => ({
        productId: r.productId,
        qty: Number(r.qty),
        price: Number(r.price),
      }));

      await customFetch.post("/purchases", {
        supplierId: rows[0].supplierId,
        supplierName: rows[0].supplierName,
        items: formattedItems,
      });

      toast.success("Purchase recorded successfully");
      fetchProducts();
      fetchPurchases();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.msg || "Failed to record purchase");
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Purchase Module</Typography>

      <Paper sx={{ p: 3, mt: 3 }}>
        <PurchaseForm products={products} onPurchase={handlePurchase} />
      </Paper>

      <Paper sx={{ p: 3, mt: 3 }}>
        <PurchaseList purchases={purchases} products={products} />
      </Paper>
    </Container>
  );
}
