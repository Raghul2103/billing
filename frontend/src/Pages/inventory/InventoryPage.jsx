import { useState, useEffect } from "react";
import { Container, Typography, Paper } from "@mui/material";
import InventorySummary from "../../Component/inventory/InventorySummary";
import InventoryTable from "../../Component/inventory/InvnentoryTable";
import customFetch from "../../utils/customFetch";
import { toast } from "react-toastify";

export default function InventoryPage() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const { data } = await customFetch.get("/products");
      setProducts(data.products || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch inventory products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Inventory</Typography>

      <InventorySummary products={products} />

      <Paper sx={{ p: 3, mt: 3 }}>
        <InventoryTable products={products} />
      </Paper>
    </Container>
  );
}
