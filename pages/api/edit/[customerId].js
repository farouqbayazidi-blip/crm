import Customer from "../../../models/Customer";
import connectDB from "../../../utils/connectDB";

export default async function handler(req, res) {
  try {
    await connectDB();
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ status: "failed", message: "Error in Connecting to DB" });
    return;
  }

  if (req.method === "PATCH") {
    const { customerId } = req.query;

    const data = req.body.data; //{name:"mousa"}

    const allowedFields = [
      "name",
      "lastName",
      "email",
      "phone",
      "address",
      "postalCode",
      "date",
      "products",
      "updatedAt",
    ];

    const updateData = {};

    allowedFields.forEach((item) => {
      if (data[item] !== "" || data[item] === undefined) {
        updateData[item] = data[item];
      }
    });


    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: "No data to update" });
    }

    try {
      const customer = await Customer.findByIdAndUpdate(
        customerId,
        { $set: {...updateData,updatedAt:Date.now()} },
        { new: true }
      );

      res.status(200).json({
        status: "success",
        message: "Successfully Updating Data",
        data: customer,
      });
    } catch (error) {
      res
        .status(500)
        .json({ status: "failed", message: "Error in Updating Data" });
    }
  } 
  
}
