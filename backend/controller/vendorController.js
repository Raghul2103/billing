import Vendor from "../model/Vendor.js";

/* ================= CREATE VENDOR ================= */
export const createVendor = async (req, res) => {
  try {
    const { name, mobile, email, gst, state, address } = req.body;

    if (!name || !mobile) {
      return res.status(400).json({
        success: false,
        msg: "Vendor name and mobile number are required",
      });
    }

    const vendor = await Vendor.create({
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
      vendor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= GET ALL VENDORS ================= */
export const getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().sort("-createdAt");
    res.status(200).json({
      success: true,
      count: vendors.length,
      vendors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= GET SINGLE VENDOR ================= */
export const getVendor = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = await Vendor.findById(id);

    if (!vendor) {
      return res.status(404).json({
        success: false,
        msg: "Vendor not found",
      });
    }

    res.status(200).json({
      success: true,
      vendor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= UPDATE VENDOR ================= */
export const updateVendor = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = await Vendor.findById(id);

    if (!vendor) {
      return res.status(404).json({
        success: false,
        msg: "Vendor not found",
      });
    }

    const updatedVendor = await Vendor.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      vendor: updatedVendor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= DELETE VENDOR ================= */
export const deleteVendor = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = await Vendor.findById(id);

    if (!vendor) {
      return res.status(404).json({
        success: false,
        msg: "Vendor not found",
      });
    }

    await vendor.deleteOne();

    res.status(200).json({
      success: true,
      msg: "Vendor deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};
