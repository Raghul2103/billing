import { useEffect, useState } from "react";
import { Stack } from "@mui/material";
import CustomerForm from "../../Component/Customer/CustomerForm";
import CustomerList from "../../Component/Customer/CustomerList";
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

export default function CustomerModule() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editIndex, setEditIndex] = useState(null);

  const fetchCustomers = async () => {
    try {
      const { data } = await customFetch.get("/customers");
      setCustomers(data.customers || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch customers");
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.mobile) {
      toast.error("Customer name and mobile are required");
      return;
    }

    try {
      if (editIndex !== null) {
        const customerId = customers[editIndex]._id;
        await customFetch.patch(`/customers/${customerId}`, form);
        toast.success("Customer updated successfully");
        setEditIndex(null);
      } else {
        await customFetch.post("/customers", form);
        toast.success("Customer added successfully");
      }
      setForm(emptyForm);
      fetchCustomers();
    } catch (error) {
      toast.error(error.response?.data?.msg || "Action failed");
    }
  };

  const handleEdit = (index) => {
    setForm(customers[index]);
    setEditIndex(index);
  };

  const handleDelete = async (index) => {
    if (window.confirm("Delete this customer?")) {
      try {
        const customerId = customers[index]._id;
        await customFetch.delete(`/customers/${customerId}`);
        toast.success("Customer deleted successfully");
        fetchCustomers();
      } catch (error) {
        toast.error(error.response?.data?.msg || "Delete failed");
      }
    }
  };

  return (
    <Stack spacing={3}>
      <CustomerForm
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isEdit={editIndex !== null}
      />

      <CustomerList
        customers={customers}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </Stack>
  );
}
