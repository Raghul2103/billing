import Customer from "../model/Customer.js";

/* ================= CREATE CUSTOMER ================= */
export const createCustomer = async (req, res) => {
  try {
    const { name, mobile, email, gst, state, address } = req.body;

    if (!name || !mobile) {
      return res.status(400).json({
        success: false,
        msg: "Customer name and mobile number are required",
      });
    }

    const customer = await Customer.create({
      name,
      mobile,
      email,
      gst,
      state,
      address,
      createdBy: req.user?.userId,
    });

    res.status(201).json({
      success: true,
      customer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= GET ALL CUSTOMERS ================= */
export const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort("-createdAt");
    res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= GET SINGLE CUSTOMER ================= */
export const getCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        msg: "Customer not found",
      });
    }

    res.status(200).json({
      success: true,
      customer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= UPDATE CUSTOMER ================= */
export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        msg: "Customer not found",
      });
    }

    const updatedCustomer = await Customer.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      customer: updatedCustomer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= DELETE CUSTOMER ================= */
export const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        msg: "Customer not found",
      });
    }

    await customer.deleteOne();

    res.status(200).json({
      success: true,
      msg: "Customer deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};
