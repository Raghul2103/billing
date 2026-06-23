import { useEffect, useState } from "react";
import { Container, Typography, Stack } from "@mui/material";
import SalesForm from "../../Component/Sales/SalesForm";
import SalesList from "../../Component/Sales/SalesList";
import customFetch from "../../utils/customFetch";
import { toast } from "react-toastify";

export default function SalesModule() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);

  const fetchProducts = async () => {
    try {
      const { data } = await customFetch.get("/products");
      setProducts(data.products || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch products");
    }
  };

  const fetchSales = async () => {
    try {
      const { data } = await customFetch.get("/sales");
      const mappedSales = (data.sales || []).map((s) => ({
        ...s,
        id: s._id,
        date: new Date(s.date).toLocaleString(),
        items: (s.items || []).map((item) => ({
          ...item,
          productId: item.productId,
          productName: item.productName || item.name,
        })),
      }));
      setSales(mappedSales);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch sales history");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchSales();
  }, []);

  const handleSale = async ({ customer, gstMode, items, grandTotal }) => {
    try {
      // Map items to match DB schemas exactly
      const formattedItems = items.map((i) => ({
        productId: i.productId,
        productName: i.productName,
        name: i.productName,
        qty: Number(i.qty),
        price: Number(i.price),
        cgstPercent: Number(i.cgstPercent || 0),
        sgstPercent: Number(i.sgstPercent || 0),
        igstPercent: Number(i.igstPercent || 0),
        cgstAmount: Number(i.cgstAmount || 0),
        sgstAmount: Number(i.sgstAmount || 0),
        igstAmount: Number(i.igstAmount || 0),
        gstPercent: Number(i.gstPercent || 0),
        total: Number(i.total),
      }));

      await customFetch.post("/sales", {
        customer,
        gstMode,
        items: formattedItems,
        grandTotal,
        total: grandTotal,
      });

      toast.success("Sale completed successfully");
      fetchProducts();
      fetchSales();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.msg || "Failed to complete sale");
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" mb={3}>
        Sales
      </Typography>

      <Stack spacing={3}>
        <SalesForm products={products} onSale={handleSale} />
        <SalesList sales={sales} />
      </Stack>
    </Container>
  );
}
