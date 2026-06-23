import { useEffect, useState } from "react";
import { Stack } from "@mui/material";
import VendorForm from "../../Component/Vendor/VendorForm";
import VendorList from "../../Component/Vendor/VendorList";
import customFetch from "../../utils/customFetch";
import { toast } from "react-toastify";

const emptyForm = {
  name: "",
  mobile: "",
  email: "",
  gst: "",
  state: "",
  address: "",
};

export default function VendorModule() {
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editIndex, setEditIndex] = useState(null);

  const fetchVendors = async () => {
    try {
      const { data } = await customFetch.get("/vendors");
      setVendors(data.vendors || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch vendors");
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.mobile) {
      toast.error("Vendor name and mobile are required");
      return;
    }

    try {
      if (editIndex !== null) {
        const vendorId = vendors[editIndex]._id;
        await customFetch.patch(`/vendors/${vendorId}`, form);
        toast.success("Vendor updated successfully");
        setEditIndex(null);
      } else {
        await customFetch.post("/vendors", form);
        toast.success("Vendor added successfully");
      }
      setForm(emptyForm);
      fetchVendors();
    } catch (error) {
      toast.error(error.response?.data?.msg || "Action failed");
    }
  };

  const handleEdit = (index) => {
    setForm(vendors[index]);
    setEditIndex(index);
  };

  const handleDelete = async (index) => {
    if (window.confirm("Delete this vendor?")) {
      try {
        const vendorId = vendors[index]._id;
        await customFetch.delete(`/vendors/${vendorId}`);
        toast.success("Vendor deleted successfully");
        fetchVendors();
      } catch (error) {
        toast.error(error.response?.data?.msg || "Delete failed");
      }
    }
  };

  return (
    <Stack spacing={3}>
      <VendorForm
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isEdit={editIndex !== null}
      />

      <VendorList
        vendors={vendors}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </Stack>
  );
}
